'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { filter, estimate } = require('../fit.js');
const models = require('../models.json');
const sample = require('../task.json');
const { input, expected } = sample;
const file = name => fs.readFileSync(require.resolve('../' + name), 'utf8');
const options = { runtime: input.runtime, category: input.category, onlyFit: input.fit === 1 };
const [example] = filter(models, input, options);

test('the shared task restores the exact configuration and first model', () => {
  const query = new URL(sample.exampleUrl).searchParams;
  for (const [key, value] of Object.entries(input)) assert.equal(query.get(key), String(value));
  assert.equal(example.tag, expected.tag);
  assert.equal(example.budget, expected.budgetGiB);
  assert.equal(example.required, expected.requiredGiB);
  assert.equal(example.status, expected.status);
  assert.equal(example.diskRequired, expected.diskRequiredGB);
  assert.equal(estimate(example, { ...input, context: 'long' }).required, expected.at16384GiB);
});

test('visible package table matches the catalog, including the copy overhead', () => {
  const page = file('index.html');
  const guide = file('index.md');
  assert.ok(page.includes(sample.answer['zh-CN']));
  assert.ok(guide.includes(sample.answer['zh-CN']));
  for (const item of expected.packages) {
    const m = filter(models, input, { runtime: item.runtime }).find(m => m.tag === example.tag);
    assert.equal(m.checked, sample.estimate.catalogChecked);
    assert.equal(m.format, item.format);
    assert.equal(m.downloadBytes, item.downloadBytes);
    assert.equal(m.required, item.shortGiB);
    assert.equal(estimate(m, { ...input, context: 'long' }).required, item.longGiB);
    assert.equal(m.diskRequired, item.diskGB);
    assert.equal(m.runtime === 'ollama' ? m.source : m.artifact.href, item.source);
    assert.ok(page.includes(m.format + '</small></th><td>' + item.shortGiB + ' / ' + item.longGiB + '</td><td>' + item.diskGB));
    assert.ok(guide.includes('| ' + item.shortGiB + ' / ' + item.longGiB + ' | ' + item.diskGB + ' |'));
  }
});

test('tight fits remain, a disk shortfall or long-context overflow does not', () => {
  const [tight] = filter(models, { ...input, ram: 7 }, options);
  assert.equal(tight.status, 'maybe');
  assert.equal(tight.budget, 3);
  assert.equal(tight.tag, example.tag);
  assert.deepEqual(filter(models, { ...input, ram: 8, context: 'long' }, options), []);
  assert.deepEqual(filter(models, { ...input, disk: 0.6 }, options), []);
  assert.equal(filter(models, { ...input, disk: 0.7 }, options)[0].tag, example.tag);
  assert.equal(filter(models, { ...input, disk: 0 }, { ...options, onlyFit: false })[0].status, 'no');
});

test('an unsupported pairing, missing variant, and missing capacity are distinct', () => {
  const intel = { ...input, platform: 'mac-x64', mode: 'cpu' };
  for (const runtime of ['mlx', 'lmstudio']) assert.deepEqual(filter(models, intel, { runtime }), []);
  assert.deepEqual(filter(models, input, { runtime: 'mlx', category: 'embed' }), []);
  assert.throws(() => filter(models, { ...input, ram: '' }, options), RangeError);
  assert.equal(filter(models, intel, options)[0].tag, example.tag);
});

test('dedicated VRAM does not combine with RAM to produce a roomy estimate', () => {
  const gpu = { ...input, platform: 'linux-x64', mode: 'gpu', vram: 2 };
  const result = estimate(example, gpu);
  assert.equal(result.status, 'maybe');
  assert.equal(result.budget, 1);
  assert.equal(estimate(example, { ...gpu, ram: 6 }).status, 'no');
});
