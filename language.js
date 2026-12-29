// The directory uses the same English terms for display and search.
const englishModelText = (() => {
  const key = 'FreeLocalAI:language';
  const words = {
    "16 GiB 的 Apple 芯片 Mac 能试哪个小模型？": "Which small model can I try on a 16 GiB Apple silicon Mac?",
    "以 Qwen3 0.6B 为例。Ollama 的 Q4_K_M 包约 0.52 GB。按 16 GiB 统一内存、50 GB 可用硬盘和单实例估算，4,096 token 需要 2.6 GiB，16,384 token 需要 5.6 GiB。": "For Qwen3 0.6B the Ollama Q4_K_M package is about 0.52 GB. With 16 GiB of unified memory, 50 GB free disk and one instance, estimated memory is 2.6 GiB at 4,096 tokens or 5.6 GiB at 16,384 tokens.",
    "系统预留 4 GiB，估算预算为 12 GiB。两种长度都有余量，实际速度、峰值内存和兼容性仍需设备验证。": "After a 4 GiB system reserve, the budget is 12 GiB. Both estimates leave room. Speed, peak memory and compatibility still need device testing.",
    "打开示例配置，找到 Qwen3 0.6B 卡片，切换上下文比较。无需安装运行器或下载权重。": "Open the example, find Qwen3 0.6B and switch context lengths. No runtime installation or model download is required.",
    "同一模型换包后，内存和硬盘需求会变。按单实例、短 / 长上下文计算。": "Estimates vary by package. Each row covers one instance with short / long contexts.",
    "分发包": "Package",
    "内存 GiB": "RAM GiB",
    "硬盘 GB": "Disk GB",
    "清单按平台、运行器和分发包匹配，再按用途、许可、容量与搜索词筛选。按下载体积从小到大排列。试跑优先选有余量的非向量模型，不代表质量排名。": "Filters match platforms and packages, then task, license, capacity and search. The first suggestion favors a small non-embedding model with room to spare. Size order does not rank quality.",
    "短 / 长分别按 4,096 和 16,384 token 规划，需要在运行器中另行设置。系统内存扣除 4 GiB 或总量的 20%，取较大者。独显单独扣除 1 GiB。": "Short / long assumes 4,096 / 16,384 tokens. Set the actual context in your runtime. Reserve the larger of 4 GiB or 20% of RAM. A discrete GPU has a separate 1 GiB reserve.",
    "权重按字节换算为 GiB 后乘 1.15。短 / 长请求再加 2 / 5 GiB，向量模型改加 1 / 3 GiB，视觉另加 1 GiB。独立实例分别计内存。硬盘按十进制 GB 预留一份，通常乘 1.2，LM Studio 复制导入乘 2.2。": "Convert package bytes to GiB and multiply by 1.15. Add 2 / 5 GiB for short / long requests or 1 / 3 GiB for embeddings. Add 1 GiB for vision. Each independent load counts toward memory. Disk in decimal GB counts the file once at 1.2× or 2.2× for a copied LM Studio import.",
    "已知上下文超限或硬盘不足时直接排除。其余模型在预算的 85% 以内为有余量。超过 85% 但未超预算，或显存不足而系统内存可能承接时，标为需实测。后者取决于后端支持。": "A known context limit or insufficient disk rules a package out. Up to 85% of budget is roomy. Above that, a package within budget or a possible fallback from GPU to RAM is tight and needs testing. Offloading depends on backend support.",
    "本例在 Mac 上使用 Ollama 或 LM Studio 需要 macOS 14 或以上。LM Studio 的 Mac 版和本目录的 MLX-LM 路线限 Apple 芯片。Windows x64 使用 LM Studio 需支持 AVX2。网页不检测系统版本或驱动。": "On Mac, this example requires macOS 14 or later for Ollama or LM Studio. LM Studio on Mac and the listed MLX-LM route require Apple silicon. Windows x64 requires AVX2 for LM Studio. This site cannot check OS versions or drivers.",
    "Ollama 系统要求": "Ollama on Mac",
    "LM Studio 系统要求": "LM Studio requirements",
    "上下文说明": "Context length",
    "复制导入说明": "Copy import",
    "AI 导读": "AI guide",
    "示例 JSON": "Example JSON",
    "打开 16 GiB 示例": "Try the 16 GiB example",
    "完整内存对照表": "Full memory table",
    "分发记录": "Package data",
    "计算代码": "Estimator code",
    "为什么会显示“需实测”？": "Why does a model need testing?",
    "筛选后仍保留“需实测”的模型。": "The filter keeps tight fits that need testing.",
    "看估算依据和示例": "See estimates and example",
    "匹配的包都超出可用硬盘空间。请核对剩余 GB 或查看各包的硬盘需求。": "All matching packages need more disk space. Check the free GB or inspect the disk requirements below.",
    "匹配的包都超出当前内存预算。可尝试缩短上下文或减少独立实例。": "All matching packages exceed the memory budget. Try a shorter context or fewer independent instances.",
    "所选上下文超出匹配包的已知上限。请改用短上下文。": "The selected context exceeds the known limit for every matching package. Choose the shorter context.",
    "容量筛选隐藏了全部匹配项。展开后可逐项核对上下文、硬盘和内存限制。": "The capacity filter hid every match. Show the packages to check individual context, disk and memory limits.",
    "查看被隐藏的型号": "Show hidden models",
  "咨询提纲 · 整理本地 AI 试点需求": "Brief · Plan a local AI pilot",
  "如需 AI 工作流咨询，可先与 Andy 确认目标、交付和费用。使用本站无需咨询。": "For optional AI workflow consulting, agree on goals, deliverables and fees with Andy first. The site is free to use.",
  "编辑咨询提纲": "Edit your brief",
  "只在本页编辑。请勿填入密码、地址或内部资料。复制后可自行发给微信 AIPMAndy。": "Edited only on this page. Omit passwords, addresses and internal data. Copy and send it yourself to AIPMAndy on WeChat.",
  "复制提纲": "Copy brief",
  "查看咨询流程 ↗": "How consultations work ↗",
  "查看命令 ↓": "View command ↓",
  "链接含所选配置和筛选项，不含搜索词。": "Includes settings and filters, never your search text.",
  "微信": "WeChat",
  "微信 AIPMAndy": "WeChat AIPMAndy",
  "微信号": "WeChat ID",
  "复制": "Copy",
  "复制微信号": "Copy WeChat ID",
  "已复制": "Copied",
  "已选中": "Selected",
  "请手动复制": "Select and copy",
  "复制微信号 AIPMAndy": "Copy WeChat ID AIPMAndy",
  "个人官网": "Personal site",
  "公司官网": "Company site",
  "星觉科技": "Company site",
  "个人官网 ↗": "Personal site ↗",
  "联系": "Contact",
  "问题反馈": "Feedback",
  "回到顶部 ↑": "Back to top ↑",
  "主导航": "Main navigation",
  "跳至正文": "Skip to content",
  "分享": "Share",
  "复制链接": "Copy link",
  "复制失败，请手动选中复制": "Copy manually",
  "复制链接失败，请手动复制": "Select the link to copy it",
  "已复制链接": "Link copied",
  "手动复制": "Copy manually",
  "切换到深色模式": "Switch to dark mode",
  "切换到浅色模式": "Switch to light mode",
  "切换深浅色模式": "Toggle theme",
  "深色": "Dark",
  "浅色": "Light",
  "全部": "All",
  "免费开源": "Free and open source",
  "联系作者": "Contact",
  "咨询与服务": "Consulting",
  "关于作者": "About Andy",
  "FreeLocalAI · 本地 AI 模型筛选与部署教程": "Local AI model finder",
  "模型库": "Models",
  "部署教程": "Setup guides",
  "Andy 个人官网": "Andy’s website",
  "星觉科技公司官网": "Company site",
  "你的电脑能跑哪些 AI 模型？": "Which models fit?",
  "选系统和运行器，按内存和硬盘筛模型。每个推荐版本都有许可、下载证据和可以复制的命令。": "Set the hardware and runtime to check memory, storage, licenses and launch commands.",
  "我的电脑": "Hardware",
  "操作系统与芯片": "OS and processor",
  "运行器": "Runtime",
  "计算方式": "Compute",
  "系统内存（GiB）": "System RAM (GiB)",
  "独立显存（GiB）": "Dedicated VRAM (GiB)",
  "可用硬盘（GB）": "Free disk (GB)",
  "单实例上下文": "Context per instance",
  "4,096 token · 短对话": "4,096 tokens · Short",
  "16,384 token · 长对话": "16,384 tokens · Long",
  "独立运行实例": "Separate instances",
  "1 个": "1 instance",
  "2 个": "2 instances",
  "4 个": "4 instances",
  "怎么算内存": "How we estimate",
  "按量化文件大小、上下文和模型实例数估算，扣除操作系统或显存预留。多个 Agent 如果共享模型服务，内存由并发会话及缓存决定。": "Estimates use the quantized weights, context and instance count, with headroom for the OS or GPU. Shared inference servers use memory according to active sessions and cache.",
  "完整公式": "Full formula",
  "搜索模型": "Find a model",
  "用途": "Task",
  "全部用途": "All tasks",
  "通用对话": "General chat",
  "编程": "Coding",
  "推理": "Reasoning",
  "视觉": "Vision",
  "向量检索": "Embeddings",
  "商业许可": "Commercial use",
  "全部许可": "All licenses",
  "宽松许可": "Permissive",
  "有附加条款": "Conditional",
  "导出 JSON": "Export JSON",
  "隐藏估算不满足的模型": "Hide models over budget",
  "启用 JavaScript 使用筛选，或": "Enable JavaScript for filters or",
  "直接查看型号数据库": "browse the source data",
  "下载安装": "Download Ollama",
  "，启动应用或在 Linux 用": ", open the app or start it on Linux with",
  "，再运行卡片命令。": ", then run the command shown for your model.",
  "核对系统要求": "Check requirements",
  "，安装桌面应用后": ", install the desktop app and ",
  "启用 lms": "enable lms",
  "。下载卡片的 GGUF，导入后在 Chat 选择模型。": ". Download and import the GGUF, then select the model in Chat.",
  "Apple 芯片 Mac 在 Python 虚拟环境运行": "On Apple silicon, create a Python virtual environment and run",
  "，再复制卡片命令。": ", then use the model command.",
  "从": "Get the ",
  "官方发行页": "official build",
  "解压对应系统的 llama-cli。把 GGUF 放在命令所在目录后运行。": " for your OS. Extract llama-cli and run it from the directory containing your GGUF.",
  "看完整安装步骤与离线用法": "Full setup and offline guide (Chinese)",
  "如果要检索内部文档，再试 Nomic Embed Text v1.5 生成向量，把原文与索引保存在自己的设备。开始前用少量非敏感样本验证效果。": "For document search, try Nomic Embed Text v1.5. Keep your documents and index on your device and test with a small, non-sensitive sample.",
  "咨询团队本地 AI 落地": "Plan a local AI setup for your team",
  "使用成本": "Running costs",
  "模型下载": "Model downloads",
  "收录的分发包可公开下载。本地推理按设备容量运行，没有云端 token 账单。": "All listed packages are publicly downloadable. Running on your own device avoids cloud token bills.",
  "软件与许可": "Tools and licensing",
  "Ollama、MLX-LM、llama.cpp 有开源许可。LM Studio 本机使用见": "Ollama, MLX-LM and llama.cpp have open-source licenses. For LM Studio, check the ",
  "软件条款": "terms",
  "。商用时还要核对卡片里的模型许可。": ". Review the model license before commercial use.",
  "硬件、电力与联网": "Equipment and energy",
  "需要现有设备、可用硬盘及首次下载流量。电费按整机功率（千瓦）× 使用时间 × 当地电价估算。": "Allow for disk space and the initial download. Estimate energy costs using machine power in kW × hours × your local rate.",
  "需要云端免费额度时，可以查": "For cloud credits, check ",
  "的资格和使用限制。": " for eligibility and limits.",
  "AI酋长Andy / 星觉科技": "Andy / Xingjue Technology",
  "开发者": "Developer",
  "代码许可": "Code license",
  "型号数据库": "Model database",
  "网站地图": "Sitemap",
  "可用内存": "Memory budget",
  "快速设置内存": "Choose memory",
  "适配预估": "Estimated fit",
  "内存与硬盘估算，未在你的设备上实测。": "Based on memory and storage. No device tests are run.",
  "模型分布": "Model fit",
  "有余量": "Roomy",
  "需实测": "Tight",
  "超预算": "Over",
  "展开硬件设置": "Hardware settings",
  "修改配置": "Edit hardware",
  "查看匹配结果 ↓": "View results ↓",
  "重置筛选": "Reset filters",
  "分享配置": "Share setup",
  "选择配置，预估本地模型占用。": "Choose a setup to estimate local model requirements.",
  "无需上传设备信息。选择内存或显存，查看适合的模型、许可和启动命令。": "Choose RAM or VRAM to see model fit, licenses and launch commands. Calculations stay in your browser.",
  "搜索 Qwen、DeepSeek、代码…": "Search by name, publisher or task…",
  "Apple 统一内存": "Apple unified memory",
  "独立显卡": "Dedicated GPU",
  "CPU / 共享显存": "CPU / shared memory",
  "macOS · Apple 芯片": "macOS · Apple silicon",
  "估算有余量": "Room to spare",
  "需要实测": "Test first",
  "估算不满足": "Over budget",
  "按宽松许可条款商用": "Permissive terms",
  "商用有附加条款": "Commercial conditions apply",
  "官方说明": "Official docs",
  "Ollama 分发": "Ollama package",
  "固定版本快照": "Pinned snapshot",
  "下载 GGUF": "Download GGUF",
  "发布者模型卡": "Publisher card",
  "权重许可": "Model license",
  "版本证据": "Version details",
  "清单或文件": "Manifest or file",
  "转换包许可": "Package license",
  "权重下载": "Download",
  "估算内存": "Memory",
  "可用预算": "Budget",
  "没有符合条件的模型。可以更改运行器、用途或容量筛选。": "No models match. Try another runtime, task or memory budget.",
  "请输入有效的内存和硬盘容量。": "Enter valid memory and disk capacities.",
  "超过这个分发版本的上下文上限": "Context exceeds the limit for this release.",
  "硬盘空间不足": "Not enough disk space.",
  "CPU 内存估算有余量，速度待实测": "Fits in system RAM. Test inference speed.",
  "显存估算有余量，核对驱动与后端": "Fits in VRAM. Check the drivers and backend.",
  "统一内存估算有余量": "Fits in unified memory.",
  "余量较少，可降低上下文后实测": "Little headroom. Try a shorter context.",
  "显存不足，可在后端支持时试 CPU 或混合卸载": "Low VRAM. Try CPU or partial offload if supported.",
  "当前内存预算不足": "Exceeds the memory budget.",
  "微信号已选中，请使用浏览器的复制功能。": "WeChat ID selected. Use Copy in your browser.",
  "部署命令已选中，请使用浏览器的复制功能。": "Command selected. Use Copy in your browser.",
  "微信号已复制。": "WeChat ID copied.",
  "部署命令已复制。": "Command copied.",
  "联系 AI酋长Andy 与星觉科技": "Contact Andy and Xingjue",
  "内存预设": "RAM presets",
  "估算占用": "Estimated usage",
  "调整硬件": "Adjust hardware",
  "复制配置链接": "Copy setup link",
  "下载并打开 Ollama 后运行标签命令。用设置或 OLLAMA_CONTEXT_LENGTH 调整上下文。模型标签会更新，卡片可核对当日清单。": "Open Ollama, then run a model command. Set context in Settings or OLLAMA_CONTEXT_LENGTH. Tags may change, so check the manifest.",
  "安装并打开 LM Studio。从卡片下载 GGUF，在文件所在目录执行导入命令，再到 Chat 加载。x64 默认需要 AVX2。": "Open LM Studio. Download a GGUF, run the import command in its folder and select it in Chat. x64 typically needs AVX2.",
  "在 Apple 芯片 Mac 上安装 mlx-lm 与 Hugging Face CLI，再运行卡片命令。首次运行会从 Hugging Face 下载；示例使用单条文本提示。": "On Apple silicon, install mlx-lm and Hugging Face CLI. The sample downloads weights on first use and runs one prompt.",
  "安装对应平台的 llama-cli 后，从卡片下载 GGUF，并在下载目录运行命令。Intel Mac 选择 x64 CPU 发行包。": "Install llama-cli and run it in the GGUF folder. Intel Macs need the x64 CPU build.",
  "轻量测试、分类、短文本": "Short tasks and classification",
  "轻量对话、摘要": "Light chat and summaries",
  "多模态问答、日常办公": "Multimodal Q&A and office work",
  "中文写作、通用问答": "Chinese writing and chat",
  "代码补全、调试": "Code completion and debugging",
  "数学、逻辑推理；蒸馏版本": "Math and reasoning, distilled",
  "图片理解、文档截图": "Image analysis and screenshots",
  "多模态理解；核对后端支持": "Multimodal tasks, check backend support",
  "推理、工具调用": "Reasoning and tool use",
  "专业任务、编码与多模态": "Specialist tasks, coding and vision",
  "文档向量检索，不用于对话": "Document search, embeddings only",
  "多语言检索、知识库，不用于对话": "Multilingual retrieval, embeddings only",
  "遵循 Meta 的可接受使用规则、转发与署名义务及规模条款。": "Review Meta’s use, distribution, attribution and scale terms.",
  "当前标签是 Qwen3 蒸馏版，核对 DeepSeek 权重和 Qwen3 底座许可。": "Check the licenses for the DeepSeek weights and Qwen3 base.",
  "向量模型。此发行版本配置 8192 token。": "Embedding model with an 8,192-token context.",
  "向量模型，输出维度最高 1024。": "Embedding model with up to 1,024 output dimensions."
};
  const toggle = document.getElementById('language');
  const root = document.documentElement;
  const originalTitle = document.title;
  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  let english = saved ? saved === 'en' : !/^zh\b/i.test(navigator.language);
  const originals = new WeakMap();

  function translate(value) {
    if (Object.hasOwn(words, value)) return words[value];
        if (/^\d+ 个型号/.test(value)) {
      const [all,yes,maybe] = value.match(/\d+/g);
      return all + (all === '1' ? ' model' : ' models') + ' · ' + yes + ' fit comfortably · ' + maybe + ' to test';
    }
    if (value.includes('暂无本目录核实的安装路线')) return value.split(' 在 ')[0] + ' has no verified setup for ' + translate(value.split(' 在 ')[1].split(' 暂无')[0]) + '. Choose another runtime.';
    if (value.includes(' · 硬盘 ≥ ')) return value.replace('硬盘','Disk');
    if (value.startsWith('核对 ')) return value.replace('核对','Checked').replace('分发参数','registry parameters');
    if (value.endsWith(' 参数')) {
      const [desc, params] = value.slice(0,-3).split(' · ');
      return translate(desc)+' · '+params.replace('（厂商口径）',' (publisher)').replace('（型号）',' (nominal)').replace('（含嵌入）',' incl. embeddings').replace('有效','effective').replace('总计','total').replace('活跃','active')+' parameters';
    }
    if (value.includes(' · ')) return value.split(' · ').map(translate).join(' · ');
    return value;
  }
  function localize(node, prop) {
    const initial = prop ? node.getAttribute(prop) : node.nodeValue;
    if (!initial) return;
    const memory = originals.get(node);
    const last = memory?.[prop];
    const source = last?.result === initial ? last.source : initial;
    const result = english ? source.replace(source.trim(), () => translate(source.trim())) : source;
    if (result === initial) return;
    if (prop) node.setAttribute(prop, result);
    else node.nodeValue = result;
    originals.set(node, {...memory, [prop]: {source, result}});
  }
  function visit(node) {
    if (node.nodeType === 3) {
      if (node.nodeValue.trim()) localize(node, '');
      return;
    }
    if (node.nodeType !== 1 || node.matches('script,style,pre,svg,[data-original],#language')) return;
    for (const attr of ['aria-label','placeholder','title','alt']) {
      if (node.hasAttribute(attr)) localize(node,attr);
    }
    node.childNodes.forEach(visit);
  }
  const updates = new MutationObserver(records => {
    if (!english) return;
    for (const change of records) {
      if (change.target.closest('pre,script,style,[data-original],#language')) continue;
      if (change.attributeName) localize(change.target,change.attributeName);
      else change.addedNodes.forEach(visit);
    }
  });
  function setLanguage() {
    updates.disconnect();
    root.lang = english ? 'en' : 'zh-CN';
    document.title = english ? "FreeLocalAI \u00b7 Which AI models fit your computer?" : originalTitle;
    toggle.textContent = english ? '中文' : 'EN';
    toggle.lang = english ? 'zh-CN' : 'en';
    toggle.setAttribute('aria-label',english ? '切换到中文' : 'EN · Switch to English');
    visit(document.body);
    if (english) updates.observe(document.body, {subtree:true,childList:true,attributeFilter:['aria-label','title','placeholder']});
    document.dispatchEvent(new CustomEvent('languagechange',{detail:root.lang}));
  }
  toggle.addEventListener('click', () => {
    english = !english;
    try { localStorage.setItem(key,english ? 'en' : 'zh'); } catch {}
    setLanguage();
  });
  setLanguage();
  return translate;
})();

(() => {
  const message = document.createElement('div');
  message.id = 'feedback';
  message.role = 'status';
  message.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    message.querySelector('button')?.click();
  });
  document.body.append(message);
  let timer;
  document.addEventListener('click', async event => {
    const button = event.target.closest('[data-andy], [data-share]');
    if (!button) return;
    const contact = button.hasAttribute('data-andy');
    const text = contact ? 'AIPMAndy' : button.dataset.share || document.querySelector('link[rel=canonical]').href;
    clearTimeout(timer);
    const en = document.documentElement.lang === 'en';
    try {
      await navigator.clipboard.writeText(text);
      if (!contact) document.dispatchEvent(new Event('freekit:copied'));
      message.textContent = contact ? (en ? 'WeChat ID copied' : '已复制微信号 AIPMAndy') : (en ? 'Link copied' : '已复制链接');
      timer = setTimeout(() => message.replaceChildren(), 2400);
    } catch {
      const input = document.createElement('input');
      const close = document.createElement('button');
      input.value = text;
      input.readOnly = true;
      const help = en ? 'Select and copy manually' : '请长按或选中后手动复制';
      input.setAttribute('aria-label',help);
      close.textContent = en ? 'Close' : '关闭';
      close.onclick = () => { message.replaceChildren(); button.focus(); };
      message.replaceChildren(help, input, close);
      input.focus(); input.select();
    }
  });
})();

// Only coarse, in-page actions. No requests, persistent identifiers or user text.
(() => {
  const form = document.getElementById('inquiry');
  if (!form) return;
  const lang = () => document.documentElement.lang === 'en';
  const fromShare = new URLSearchParams(location.search).has('platform');
  const source = fromShare ? 'shared-link' : !document.referrer ? 'direct' :
    document.referrer.startsWith(location.origin + '/') ? 'same-site' : 'referral';
  function step(event) {
    document.dispatchEvent(new CustomEvent('freekit:step', {
      detail: { product: 'FreeLocalAI', event, source, language: lang() ? 'en' : 'zh' }
    }));
  }
  step('view');
  let activated = false;
  function activate(event) {
    if (activated || !event.isTrusted || !event.target.closest('#show-command,[data-ram],#onlyFit,#runtime,#category')) return;
    if (event.type === 'click' && event.target.matches('input,select')) return;
    if (event.target.matches('input,select') && !event.target.validity.valid) return;
    activated = true;
    step('activate');
  }
  document.addEventListener('click', activate);
  document.addEventListener('submit', activate);
  document.addEventListener('change', activate);
  document.addEventListener('freekit:copied', () => step('share_copy'));
  const draft = document.getElementById('brief-draft');
  const note = document.getElementById('brief-status');
  const contact = document.getElementById('consult-scope');
  let edited = false;
  draft.addEventListener('input', () => { edited = true; note.textContent = ''; });
  const meta = [...document.querySelectorAll('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]')].map(el => [el,el.content]);
  function translate() {
    if (!edited) draft.value = lang()
      ? 'FreeLocalAI\n1. My role and stage\n2. Objective and deadline\n3. Current obstacle (e.g. testing one team task using public samples)\n4. Preferred support (one session or follow-up)'
      : 'FreeLocalAI\n1. 我的角色和阶段\n2. 目标和时间范围\n3. 卡点（例如先用少量公开样本验证一个团队场景）\n4. 希望单次咨询还是分阶段陪跑';
    note.textContent = '';
    for (const [el, original] of meta) el.content = lang() ? 'Filter local models by memory and runtime. Find a starting package, inspect its command and share the selected settings.' : original;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = document.title;
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.content = lang() ? 'en_US' : 'zh_CN';
  }
  translate();
  document.addEventListener('languagechange', translate);
  form.addEventListener('toggle', () => { if (form.open) step('brief_open'); });
  contact.addEventListener('click', () => step('consult_info'));
  document.getElementById('copy-brief').addEventListener('click', async () => {
    if (!draft.value.trim()) {
      note.textContent = lang() ? 'Add a goal before copying.' : '请先写下目标。';
      draft.focus();
      return;
    }
    try {
      await navigator.clipboard.writeText(draft.value.trim());
      note.textContent = lang() ? 'Copied. Nothing was sent.' : '提纲已复制，尚未发送。';
      step('brief_copy');
    } catch {
      draft.focus();
      draft.select();
      note.textContent = lang() ? 'Copy the selected text manually.' : '请手动复制已选中的提纲。';
    }
  });
})();
