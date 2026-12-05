const { test } = require('node:test');
const assert = require('node:assert/strict');
const { PLATFORMS, RUNTIMES, estimate, filter, command, runtimeSupports } = require('../fit.js');
const models = require('../models.json');

const mac = { platform: 'mac-arm', mode: 'unified', ram: 16, disk: 50, context: 'short' };
const windows = { platform: 'win-x64', mode: 'gpu', ram: 32, vram: 8, disk: 50, context: 'short' };
const small = models.find((model) => model.tag === 'qwen3:0.6b');
const large = models.find((model) => model.tag === 'qwen3.8:27b');
const embedding = models.find((model) => model.tag === 'nomic-embed-text:v1.5');
const reasoning = models.find((model) => model.tag === 'gpt-oss:20b');
const sha256 = /^[0-9a-f]{64}$/;

test('every catalog entry carries publisher, license and matching distribution evidence', () => {
  assert.equal(models.length, 12);
  assert.equal(new Set(models.map((model) => model.tag)).size, models.length);
  for (const model of models) {
    const release = model.runTag ?? model.tag;
    assert.equal(model.source, 'https://ollama.com/library/' + model.tag);
    assert.equal(model.download, 'https://ollama.com/library/' + release);
    assert.equal(model.artifact.href, 'https://registry.ollama.ai/v2/library/' + release.replace(':', '/manifests/'));
    assert.match(model.artifact.sha256, sha256);
    assert.equal(model.downloadBytes, model.artifact.layers.reduce((sum, layer) => sum + layer.bytes, 0));
    assert.equal(model.sizeGB, model.downloadBytes / 1e9);
    assert.ok(model.parameters && model.checked && model.publisherRevision);
    assert.ok([model.publisherCard, model.licenseSource].every((url) => new URL(url).protocol === 'https:'));
    assert.ok(['permissive', 'conditional'].includes(model.commercial));
  }
});

test('alternate packages pin a real file and checksum', () => {
  let variants = 0;
  for (const model of models) {
    for (const [type, variant] of Object.entries(model.variants)) {
      variants += 1;
      assert.ok(['gguf', 'mlx'].includes(type));
      assert.match(variant.revision, /^[0-9a-f]{40}$/);
      assert.match(variant.artifact.sha256, sha256);
      assert.ok(variant.artifact.href.endsWith(variant.revision + '/' + variant.file));
      assert.equal(variant.sizeGB, variant.downloadBytes / 1e9);
      assert.ok(variant.download.startsWith('https://huggingface.co/' + variant.repo));
    }
  }
  assert.equal(variants, 5);
});

test('generated browser data exactly matches canonical JSON', () => {
  require('../models.js');
  assert.deepEqual(globalThis.MODELS, models);
});

test('every published platform has an Ollama path and a llama.cpp path', () => {
  for (const platform of Object.keys(PLATFORMS)) {
    assert.ok(runtimeSupports('ollama', platform));
    assert.ok(runtimeSupports('llama', platform));
  }
  for (const runtime of Object.values(RUNTIMES)) {
    assert.ok(runtime.platforms.every((platform) => Object.hasOwn(PLATFORMS, platform)));
  }
});

test('MLX uses Apple Silicon and LM Studio excludes Intel Macs', () => {
  const linux = { ...mac, platform: 'linux-x64', mode: 'cpu' };
  const intel = { ...mac, platform: 'mac-x64', mode: 'cpu' };
  assert.equal(filter(models, mac, { runtime: 'mlx' }).length, 2);
  assert.deepEqual(filter(models, windows, { runtime: 'mlx' }), []);
  assert.deepEqual(filter(models, linux, { runtime: 'mlx' }), []);
  assert.deepEqual(filter(models, intel, { runtime: 'mlx' }), []);
  assert.deepEqual(filter(models, intel, { runtime: 'lmstudio' }), []);
  assert.equal(filter(models, linux, { runtime: 'lmstudio' }).length, 3);
  assert.equal(filter(models, intel, { runtime: 'llama' }).length, 3);
});

test('a smaller model can fit while the 27B class is excluded', () => {
  assert.equal(estimate(small, mac).status, 'yes');
  assert.equal(estimate(large, mac).status, 'no');
});

test('disk shortage blocks and command copying preserves capacity context', () => {
  assert.equal(estimate(small, { ...mac, disk: 0 }).status, 'no');
  const [result] = filter([small], { ...windows, mode: 'cpu', context: 'long' }, { runtime: 'llama' });
  assert.equal(result.requestedContext, 16384);
  assert.equal(result.installCommand, 'llama-cli -m "Qwen3-0.6B-Q8_0.gguf" -c 16384 -ngl 0');
});

test('LM Studio reserves two copies for its import command', () => {
  const hardware = { ...mac, disk: 1 };
  const [lmstudio] = filter([small], hardware, { runtime: 'lmstudio' });
  const [llama] = filter([small], hardware, { runtime: 'llama' });
  assert.equal(lmstudio.downloadBytes, llama.downloadBytes);
  assert.equal(lmstudio.status, 'no');
  assert.equal(llama.status, 'yes');
  assert.equal(lmstudio.installCommand, 'lms import --copy --user-repo Qwen/Qwen3-0.6B-GGUF "Qwen3-0.6B-Q8_0.gguf"');
});

test('MLX selects its own size, file, license and revision', () => {
  const [mlx] = filter([small], mac, { runtime: 'mlx' });
  assert.equal(mlx.format, 'MLX · 4-bit');
  assert.equal(mlx.downloadBytes, 316825742);
  assert.notEqual(mlx.artifact.sha256, small.artifact.sha256);
  assert.ok(mlx.installCommand.includes('hf download ' + mlx.repo + ' --revision ' + mlx.revision));
  assert.ok(mlx.installCommand.includes('mlx_lm.generate --model "$model_path"'));
});

test('published quantization aliases override platform-selecting Ollama aliases', () => {
  const gemma = models.find((model) => model.tag === 'gemma4:e4b');
  const [selected] = filter([gemma], mac);
  assert.equal(selected.installCommand, 'ollama run gemma4:e4b-it-q4_K_M');
  assert.ok(selected.format.includes('Q4_K_M'));
  assert.equal(selected.downloadBytes, 6583644832);
});

test('context and additional model loads increase memory', () => {
  const one = estimate(small, mac);
  assert.ok(estimate(small, { ...mac, context: 'long' }).required > one.required);
  const two = estimate(small, { ...mac, replicas: 2 });
  assert.ok(two.required >= one.required * 2 - 0.1);
  assert.equal(two.diskRequired, one.diskRequired);
});

test('requested context above an explicit limit blocks the model', () => {
  assert.equal(estimate(embedding, { ...mac, context: 'long' }).status, 'no');
  assert.match(estimate(embedding, { ...mac, context: 'long' }).route, /上下文/);
});

test('GPU memory is evaluated independently and RAM offload is conditional', () => {
  const result = estimate(reasoning, windows);
  assert.equal(result.budget, 7);
  assert.equal(result.status, 'maybe');
  assert.equal(estimate(reasoning, { ...windows, ram: 8 }).status, 'no');
});

test('embeddings use pull and do not inherit chat-only variants', () => {
  assert.equal(command(embedding), 'ollama pull nomic-embed-text:v1.5');
  assert.equal(filter(models, mac, { runtime: 'llama', category: 'embed' }).length, 0);
});

test('search, category, commercial use and capacity filters compose', () => {
  assert.equal(filter(models, mac, { query: 'deepseek', category: 'reason' }).length, 1);
  const [llama] = filter(models, mac, { commercial: 'conditional' });
  assert.equal(llama.tag, 'llama3.2:3b');
  const matching = filter(models, mac, { onlyFit: true });
  assert.ok(matching.every((model) => model.status !== 'no'));
  assert.ok(matching.every((model, i) => i === 0 || matching[i - 1].sizeGB <= model.sizeGB));
});

test('invalid visible capacity is rejected and a stale hidden VRAM field is ignored', () => {
  for (const hardware of [{ ...mac, ram: '' }, { ...mac, ram: -1 }, { ...mac, disk: Infinity },
    { ...mac, replicas: 3 }, { ...windows, vram: '' }, { ...windows, mode: 'unified' }]) {
    assert.throws(() => estimate(small, hardware), RangeError);
  }
  assert.equal(estimate(small, { ...mac, vram: 'ignored' }).status, 'yes');
  assert.equal(estimate(small, { ...mac, platform: undefined, vram: 0 }).status, 'yes');
});
