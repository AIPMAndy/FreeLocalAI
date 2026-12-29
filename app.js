'use strict';

const { PLATFORMS, RUNTIMES, filter, runtimeSupports } = globalThis.FreeLocalAI;
const byId = (id) => document.getElementById(id);
const categoryLabels = {
  chat: '通用对话', code: '编程', reason: '推理', vision: '视觉', embed: '向量检索'
};
const modeLabels = { unified: 'Apple 统一内存', gpu: '独立显卡', cpu: 'CPU / 共享显存' };
const statuses = { yes: '估算有余量', maybe: '需要实测', no: '估算不满足' };
const commercialLabels = { permissive: '按宽松许可条款商用', conditional: '商用有附加条款' };
const sizeFormatter = new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 2 });
let current = [];

function escapeHtml(text) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(text).replace(/[&<>"']/g, (char) => entities[char]);
}

function externalLink(url, label) {
  return `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`;
}

function renderModel(model, index) {
  const { artifact } = model;
  const downloadLabel = model.runtime === 'ollama' ? 'Ollama 分发'
    : model.runtime === 'mlx' ? '固定版本快照' : '下载 GGUF';
  const licenseNote = model.licenseNote ? `<p>${escapeHtml(model.licenseNote)}</p>` : '';
  const version = artifact.minVersion ? ` · Ollama ≥ ${escapeHtml(artifact.minVersion)}` : '';
  const parameterNote = artifact.registryParameters ? ` · 分发参数 ${escapeHtml(artifact.registryParameters)}` : '';
  const assetLicense = artifact.licenseSource ? ' · ' + externalLink(artifact.licenseSource, '转换包许可') : '';

  return `<article class="model">
    <div class="topline">
      <span class="fine">${escapeHtml(model.publisher)} · ${categoryLabels[model.category]}</span>
      <span class="status ${model.status}">${statuses[model.status]}</span>
    </div>
    <h3>${escapeHtml(model.name)}</h3>
    <p class="description fine">${escapeHtml(model.description)} · ${escapeHtml(model.parameters)} 参数</p>
    <div class="memory-bar ${model.status}" aria-hidden="true"><i style="width:${model.budget ? Math.min(100, model.required / model.budget * 100) : 100}%"></i></div>
    <dl>
      <div><dt>权重下载</dt><dd>${sizeFormatter.format(model.sizeGB)} GB</dd></div>
      <div><dt>估算内存</dt><dd>${model.required} GiB</dd></div>
      <div><dt>可用预算</dt><dd>${model.budget} GiB</dd></div>
    </dl>
    <p class="meta fine">${escapeHtml(model.format)}${version} · 硬盘 ≥ ${model.diskRequired} GB</p>
    <p class="meta fine">${escapeHtml(model.license)} · ${commercialLabels[model.commercial]}</p>
    <p class="route fine">${escapeHtml(model.route)}</p>
    <div class="command">
      <code>${escapeHtml(model.installCommand)}</code>
      <button type="button" data-copy="${index}">复制</button>
    </div>
    <div class="sources fine">
      ${externalLink(model.download, downloadLabel)}
      ${externalLink(model.publisherCard, '发布者模型卡')}
      ${externalLink(model.licenseSource, '权重许可')}
    </div>
    <details class="evidence fine">
      <summary>版本证据</summary>
      <p>核对 ${model.checked}${parameterNote} · ${externalLink(artifact.href, '清单或文件')}${assetLicense}</p>
      <p>SHA-256 <code>${escapeHtml(artifact.sha256)}</code></p>
      ${licenseNote}
    </details>
  </article>`;
}

function updateModes(platform) {
  const mode = byId('mode');
  const modes = PLATFORMS[platform].modes;
  const previous = mode.value;
  mode.replaceChildren(...modes.map((value) => new Option(modeLabels[value], value)));
  mode.value = modes.includes(previous) ? previous : modes[0];
}

function emptyMessage(hidden) {
  if (!hidden.length) return '没有符合条件的模型。可以更改运行器、用途或容量筛选。';
  // Reuse the catalog's verdict. Mixed causes are explained on each card.
  const reasons = new Set(hidden.map(model => model.route));
  if (reasons.size === 1) {
    if (reasons.has('硬盘空间不足')) return '匹配的包都超出可用硬盘空间。请核对剩余 GB 或查看各包的硬盘需求。';
    if (reasons.has('当前内存预算不足')) return '匹配的包都超出当前内存预算。可尝试缩短上下文或减少独立实例。';
    if (reasons.has('超过这个分发版本的上下文上限')) return '所选上下文超出匹配包的已知上限。请改用短上下文。';
  }
  return '容量筛选隐藏了全部匹配项。展开后可逐项核对上下文、硬盘和内存限制。';
}

function render() {
  const platform = byId('platform').value;
  const runtime = byId('runtime').value;
  const runtimeInfo = RUNTIMES[runtime];
  const mode = byId('mode').value;
  byId('vramField').hidden = mode !== 'gpu';
  byId('runtimeHelp').innerHTML = escapeHtml(runtimeInfo.note) + ' ' + externalLink(runtimeInfo.source, '官方说明');

  let error = '';
  let hiddenMatches = [];
  current = [];
  if (!runtimeSupports(runtime, platform)) {
    error = runtimeInfo.label + ' 在 ' + PLATFORMS[platform].label + ' 暂无本目录核实的安装路线。请选另一运行器。';
  } else {
    const hardware = { platform, mode };
    for (const key of ['ram', 'vram', 'disk', 'context', 'replicas']) {
      hardware[key] = byId(key).value;
    }
    try {
      const query = byId('query').value.trim().toLowerCase();
      function matches(onlyFit) {
        const list = filter(globalThis.MODELS, hardware, {
          runtime,
          category: byId('category').value,
          commercial: byId('commercial').value,
          onlyFit
        });
        if (!query) return list;
        return list.filter(model => {
          const task = categoryLabels[model.category];
          return [model.name, model.tag, model.repo, model.publisher, model.description,
            model.license, model.format, task, englishModelText(task), englishModelText(model.description)]
            .join(' ').toLowerCase().includes(query);
        });
      }
      const onlyFit = byId('onlyFit').checked;
      current = matches(onlyFit);
      if (onlyFit && current.length === 0) hiddenMatches = matches(false);
    } catch (exception) {
      if (!(exception instanceof RangeError)) throw exception;
      error = '请输入有效的内存和硬盘容量。';
    }
  }

  for (const key of ['ram', 'vram', 'disk']) {
    const field = byId(key);
    const active = key !== 'vram' || mode === 'gpu';
    const invalid = active && (field.value === '' || !field.validity.valid);
    const hint = byId(key + '-hint');
    hint.hidden = !invalid;
    if (invalid) {
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', hint.id);
    } else {
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
    }
  }
  byId('error').textContent = error;
  byId('error').hidden = !error;
  if (error) byId('setup').open = true;
  byId('export').disabled = current.length === 0;
  const roomy = current.filter((model) => model.status === 'yes').length;
  const check = current.filter((model) => model.status === 'maybe').length;
  byId('stats').textContent = error ? '' : current.length + ' 个型号 · ' + roomy + ' 个有余量 · ' + check + ' 个需实测';
  document.querySelectorAll('[data-ram]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.ram === byId(mode === 'gpu' ? 'vram' : 'ram').value));
  });
  const blocks = document.querySelector('.blocks');
  blocks.replaceChildren(...current.map(model => {
    const segment = document.createElement('i');
    segment.className = model.status;
    return segment;
  }));
  const en = document.documentElement.lang === 'en';
  byId('meter-total').textContent = error ? '—' : roomy + ' / ' + current.length + (en ? ' fit comfortably' : ' 个有余量');
  const counts = [roomy,check,current.length-roomy-check];
  [...byId('legend').children].forEach((item,i) => item.dataset.count = counts[i]);
  const device = PLATFORMS[platform].label.split(' · ')[0];
  const capacity = byId(mode === 'gpu' ? 'vram' : 'ram');
  const mem = capacity.getAttribute('aria-invalid') === 'true'
    ? (en ? 'Check capacity' : '请检查容量')
    : capacity.value + (mode === 'gpu' ? ' GiB VRAM' : ' GiB RAM');
  document.querySelector('.presets').setAttribute('aria-label',mode === 'gpu' ? (en ? 'VRAM presets' : '显存预设') : (en ? 'RAM presets' : '内存预设'));
  document.querySelector('.presets').dataset.mode = mode === 'gpu' ? 'VRAM' : 'RAM';
  byId('hardware-title').dataset.spec = device + ' · ' + mem;
  const setup = new URL(document.querySelector('[rel=canonical]').href);
  for (const name of shareFields) setup.searchParams.set(name, byId(name).value);
  setup.hash = 'catalog';
  if (byId('onlyFit').checked) setup.searchParams.set('fit','1');
  const share = document.querySelector('[data-share]');
  share.disabled = Boolean(error);
  share.dataset.share = error ? '' : setup.href;
  byId('models').innerHTML = current.map(renderModel).join('');
  // The catalog is sorted by download size. Avoid suggesting an embedding
  // model for an unspecified task when a language model is available.
  const fits = current.filter(m => m.status === 'yes');
  const pick = fits.find(m => m.category !== 'embed') || fits[0];
  byId('starter').hidden = !pick;
  if (pick) {
    const kind = pick.category === 'embed' ?
      (en ? 'Smallest fitting embedding model' : '试跑首选 · 小体积向量模型') :
      (en ? 'Try first · smaller language model' : '试跑首选 · 优先小体积语言模型');
    byId('starter-kind').textContent = kind;
    byId('starter-model').textContent = pick.name;
    byId('starter-details').textContent = sizeFormatter.format(pick.sizeGB) + ' GB ' + (en ? 'download' : '下载') +
      ' · ' + pick.required + ' GiB ' + (en ? 'estimated memory' : '预估内存');
    byId('show-command').dataset.index = current.indexOf(pick);
  }
  byId('empty').textContent = emptyMessage(hiddenMatches);
  byId('reveal-models').hidden = hiddenMatches.length === 0;
  byId('empty').hidden = Boolean(error) || current.length > 0;
}

async function copyText(source, button, label) {
  const status = byId('live');
  try {
    await navigator.clipboard.writeText(source.textContent.trim());
    button.textContent = '已复制';
    status.textContent = label + '已复制。';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(source);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      // Keep the selected value available for manual copying.
    }
    if (copied) {
      selection.removeAllRanges();
      button.textContent = '已复制';
      status.textContent = label + '已复制。';
    } else {
      button.textContent = '已选中';
      status.textContent = label + '已选中，请使用浏览器的复制功能。';
    }
  }
}

byId('wechat-copy').addEventListener('click', (event) => {
  copyText(byId('wechat-id'), event.currentTarget, '微信号');
});

byId('models').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-copy]');
  if (button) copyText(button.parentElement.querySelector('code'), button, '部署命令');
});

byId('export').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(current, null, 2) + '\n'], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'freelocalai-selection.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

byId('platform').replaceChildren(...Object.entries(PLATFORMS).map(([key, platform]) => new Option(platform.label, key)));
byId('runtime').replaceChildren(...Object.entries(RUNTIMES).map(([key, runtime]) => new Option(runtime.label, key)));
updateModes(byId('platform').value);
byId('platform').addEventListener('change', () => {
  updateModes(byId('platform').value);
  render();
});
for (const key of ['runtime', 'mode', 'ram', 'vram', 'disk', 'context', 'replicas', 'query', 'category', 'commercial', 'onlyFit']) {
  byId(key).addEventListener('input', render);
}

// Share only explicit hardware settings. Search text and local information stay private.
const shareFields = ['platform','runtime','mode','ram','vram','disk','context','replicas','category','commercial'];
const params = new URLSearchParams(location.search);
for (const key of shareFields) {
  const field = byId(key);
  const value = params.get(key);
  if (!value) continue;
  if (field.options ? [...field.options].some(o => o.value === value) :
      Number.isFinite(Number(value)) && Number(value) >= +field.min && Number(value) <= +field.max) {
    field.value = value;
    if (key === 'platform') updateModes(value);
  }
}
byId('onlyFit').checked = params.get('fit') === '1';
byId('show-command').addEventListener('click', () => {
  const button = byId('models').querySelector('[data-copy="' + byId('show-command').dataset.index + '"]');
  if (button) {
    button.scrollIntoView({block:'center'});
    button.focus({preventScroll:true});
  }
});
document.addEventListener('languagechange',render);
if (matchMedia('(max-width: 850px)').matches) byId('setup').open = false;
document.querySelectorAll('[data-ram]').forEach(button => {
  button.addEventListener('click', () => {
    byId(byId('mode').value === 'gpu' ? 'vram' : 'ram').value = button.dataset.ram;
    render();
  });
});
byId('reveal-models').addEventListener('click', () => {
  byId('onlyFit').checked = false;
  render();
  byId('onlyFit').focus();
});
byId('reset').addEventListener('click', () => {
  byId('query').value = '';
  byId('category').value = byId('commercial').value = 'all';
  byId('onlyFit').checked = false;
  render();
  byId('query').focus();
});
render();
