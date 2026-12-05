(function (root) {
  const PLATFORMS = {
    'mac-arm': { label: 'macOS · Apple 芯片', modes: ['unified', 'cpu'] },
    'mac-x64': { label: 'macOS · Intel', modes: ['cpu'] },
    'win-x64': { label: 'Windows · x64', modes: ['gpu', 'cpu'] },
    'win-arm': { label: 'Windows · ARM64', modes: ['cpu'] },
    'linux-x64': { label: 'Linux · x64', modes: ['gpu', 'cpu'] },
    'linux-arm': { label: 'Linux · ARM64', modes: ['gpu', 'cpu'] }
  };
  const RUNTIMES = {
    ollama: {
      label: 'Ollama',
      platforms: ['mac-arm', 'mac-x64', 'win-x64', 'win-arm', 'linux-x64', 'linux-arm'],
      note: '下载并打开 Ollama 后运行标签命令。用设置或 OLLAMA_CONTEXT_LENGTH 调整上下文。模型标签会更新，卡片可核对当日清单。',
      source: 'https://ollama.com/download'
    },
    lmstudio: {
      label: 'LM Studio',
      platforms: ['mac-arm', 'win-x64', 'win-arm', 'linux-x64', 'linux-arm'],
      variant: 'gguf',
      note: '安装并打开 LM Studio。从卡片下载 GGUF，在文件所在目录执行导入命令，再到 Chat 加载。x64 默认需要 AVX2。',
      source: 'https://lmstudio.ai/docs/app/system-requirements'
    },
    mlx: {
      label: 'MLX-LM',
      platforms: ['mac-arm'],
      variant: 'mlx',
      note: '在 Apple 芯片 Mac 上安装 mlx-lm 与 Hugging Face CLI，再运行卡片命令。首次运行会从 Hugging Face 下载；示例使用单条文本提示。',
      source: 'https://github.com/ml-explore/mlx-lm'
    },
    llama: {
      label: 'llama.cpp',
      platforms: ['mac-arm', 'mac-x64', 'win-x64', 'win-arm', 'linux-x64', 'linux-arm'],
      variant: 'gguf',
      note: '安装对应平台的 llama-cli 后，从卡片下载 GGUF，并在下载目录运行命令。Intel Mac 选择 x64 CPU 发行包。',
      source: 'https://github.com/ggml-org/llama.cpp/blob/master/docs/install.md'
    }
  };
  const CONTEXT_TOKENS = { short: 4096, long: 16384 };

  function runtimeSupports(runtime, platform) {
    return RUNTIMES[runtime]?.platforms.includes(platform) ?? false;
  }

  function capacity(value, min, max) {
    if (!['number', 'string'].includes(typeof value) || String(value).trim() === '') {
      throw new RangeError('Invalid hardware capacity');
    }
    const amount = Number(value);
    if (!Number.isFinite(amount) || amount < min || amount > max) {
      throw new RangeError('Invalid hardware capacity');
    }
    return amount;
  }

  function readHardware(hardware) {
    const { mode, platform, context } = hardware;
    const modes = platform ? PLATFORMS[platform]?.modes : ['unified', 'gpu', 'cpu'];
    const tokens = CONTEXT_TOKENS[context];
    const replicas = Number(hardware.replicas ?? 1);
    if (!modes?.includes(mode) || !Number.isInteger(tokens) || ![1, 2, 4].includes(replicas)) {
      throw new RangeError('Invalid hardware configuration');
    }
    return {
      mode, platform, tokens, context, replicas,
      ram: capacity(hardware.ram, 1, 2048),
      vram: mode === 'gpu' ? capacity(hardware.vram, 0, 1024) : 0,
      disk: capacity(hardware.disk, 0, 100000)
    };
  }

  function roundUpTenth(value) {
    return Math.ceil(value * 10) / 10;
  }

  function assess(model, hardware, runtime) {
    const { mode, ram, vram, disk, context, tokens, replicas } = hardware;
    const { downloadBytes, sizeGB, category, contextTokens } = model;
    const bytes = downloadBytes ?? sizeGB * 1e9;
    const weightGiB = bytes / 2 ** 30;
    const overhead = category === 'embed' ? (context === 'long' ? 3 : 1) : (context === 'long' ? 5 : 2);
    const visionOverhead = category === 'vision' ? 1 : 0;
    // Estimate independent loads. Workers sharing one instance have a different KV-cache budget.
    const required = roundUpTenth((weightGiB * 1.15 + overhead + visionOverhead) * replicas);
    const ramBudget = Math.max(0, ram - Math.max(4, ram * 0.2));
    const vramBudget = Math.max(0, vram - 1);
    const budget = Math.floor((mode === 'gpu' ? vramBudget : ramBudget) * 10) / 10;
    const diskRequired = roundUpTenth(bytes / 1e9 * (runtime === 'lmstudio' ? 2.2 : 1.2));
    const values = { required, budget, diskRequired, requestedContext: tokens, replicas };

    if (contextTokens && tokens > contextTokens) {
      return { ...values, status: 'no', route: '超过这个分发版本的上下文上限' };
    }
    if (disk < diskRequired) {
      return { ...values, status: 'no', route: '硬盘空间不足' };
    }
    if (required <= budget * 0.85) {
      const routes = {
        cpu: 'CPU 内存估算有余量，速度待实测',
        gpu: '显存估算有余量，核对驱动与后端',
        unified: '统一内存估算有余量'
      };
      return { ...values, status: 'yes', route: routes[mode] };
    }
    if (required <= budget) {
      return { ...values, status: 'maybe', route: '余量较少，可降低上下文后实测' };
    }
    if (mode === 'gpu' && required <= ramBudget) {
      return { ...values, status: 'maybe', route: '显存不足，可在后端支持时试 CPU 或混合卸载' };
    }
    return { ...values, status: 'no', route: '当前内存预算不足' };
  }

  function estimate(model, hardware) {
    return assess(model, readHardware(hardware), model.runtime ?? 'ollama');
  }

  function command(model) {
    if (model.runtime === 'lmstudio') {
      return 'lms import --copy --user-repo ' + model.repo + ' "' + model.file + '"';
    }
    if (model.runtime === 'llama') {
      const context = model.requestedContext ?? CONTEXT_TOKENS.short;
      const cpu = model.mode === 'cpu' ? ' -ngl 0' : '';
      return 'llama-cli -m "' + model.file + '" -c ' + context + cpu;
    }
    if (model.runtime === 'mlx') {
      return 'model_path=$(hf download ' + model.repo + ' --revision ' + model.revision + ') &&\n'
        + 'mlx_lm.generate --model "$model_path" --prompt "用一句话介绍本地模型。" --max-tokens 64';
    }
    return 'ollama ' + (model.category === 'embed' ? 'pull' : 'run') + ' ' + (model.runTag ?? model.tag);
  }

  function filter(models, hardware, options = {}) {
    const configuration = readHardware(hardware);
    const runtime = options.runtime ?? 'ollama';
    const runtimeInfo = RUNTIMES[runtime];
    if (!runtimeInfo || !Array.isArray(runtimeInfo.platforms)) {
      throw new RangeError('Invalid runtime');
    }
    if (configuration.platform && !runtimeSupports(runtime, configuration.platform)) {
      return [];
    }

    const query = String(options.query ?? '').trim().toLowerCase();
    const matches = [];
    for (const { variants, ...model } of models) {
      if (options.category && options.category !== 'all' && model.category !== options.category) continue;
      if (options.commercial && options.commercial !== 'all' && model.commercial !== options.commercial) continue;
      const variant = runtimeInfo.variant ? variants?.[runtimeInfo.variant] : null;
      if (runtimeInfo.variant && !variant) continue;
      const selected = { ...model, ...variant, runtime, mode: configuration.mode };
      if (query && ![selected.name, selected.tag, selected.repo, selected.publisher, selected.description, selected.license, selected.format]
        .join(' ').toLowerCase().includes(query)) continue;
      Object.assign(selected, assess(selected, configuration, runtime));
      if (options.onlyFit && selected.status === 'no') continue;
      selected.installCommand = command(selected);
      matches.push(selected);
    }
    return matches.sort((a, b) => a.sizeGB - b.sizeGB);
  }

  const api = { PLATFORMS, RUNTIMES, command, estimate, filter, runtimeSupports };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.FreeLocalAI = api;
})(globalThis);
