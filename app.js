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

function render() {
  const platform = byId('platform').value;
  const runtime = byId('runtime').value;
  const runtimeInfo = RUNTIMES[runtime];
  const mode = byId('mode').value;
  byId('vramField').hidden = mode !== 'gpu';
  byId('runtimeHelp').innerHTML = escapeHtml(runtimeInfo.note) + ' ' + externalLink(runtimeInfo.source, '官方说明');

  let error = '';
  current = [];
  if (!runtimeSupports(runtime, platform)) {
    error = runtimeInfo.label + ' 在 ' + PLATFORMS[platform].label + ' 暂无本目录核实的安装路线。请选另一运行器。';
  } else {
    const hardware = { platform, mode };
    for (const key of ['ram', 'vram', 'disk', 'context', 'replicas']) {
      hardware[key] = byId(key).value;
    }
    try {
      current = filter(globalThis.MODELS, hardware, {
        runtime,
        category: byId('category').value,
        commercial: byId('commercial').value,
        query: byId('query').value,
        onlyFit: byId('onlyFit').checked
      });
    } catch (exception) {
      if (!(exception instanceof RangeError)) throw exception;
      error = '请输入有效的内存和硬盘容量。';
    }
  }

  byId('error').textContent = error;
  byId('error').hidden = !error;
  byId('export').disabled = current.length === 0;
  const roomy = current.filter((model) => model.status === 'yes').length;
  const check = current.filter((model) => model.status === 'maybe').length;
  byId('stats').textContent = error ? '' : current.length + ' 个型号 · ' + roomy + ' 个有余量 · ' + check + ' 个需实测';
  byId('models').innerHTML = current.map(renderModel).join('');
  byId('empty').textContent = '没有符合条件的模型。可以更改运行器、用途或容量筛选。';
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
render();
