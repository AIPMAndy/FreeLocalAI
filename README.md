# FreeLocalAI

**Find the right local AI model for your hardware. / 让每台电脑成为自己的 AI 服务器。**

Your Hardware. Your AI. Your Freedom.

FreeLocalAI 是一个独立实现的免费本地 AI 模型目录与硬件预算估算器。灵感来自 bdmx.ai；与其无关联，不使用其源码或数据。第一版包含 12 个在 Ollama 模型注册表核对的模型标签（2026-12-05），覆盖聊天、编程、推理、视觉和向量检索。

## Run / 开始

克隆 https://github.com/AIPMAndy/FreeLocalAI 或下载源码，直接在浏览器打开 `index.html`，或使用 `python3 -m http.server 8000` 并访问 `http://localhost:8000`。无需构建、登录、付费 API 或联网（目录和估算功能）。初次下载模型需要联网，实际推理依赖本机安装的运行时及兼容性。

- `index.html`: 响应式界面、搜索、用途筛选、预算预筛、命令复制、筛选结果 JSON 导出。
- `models.json`: 数据快照（来源 URL、核对日期、模型标签、包大小、许可状态）。
- `models.js`: 同一数据的本地脚本版，支持直接打开文件。
- `fit.js`: 保守估算与过滤逻辑；没有设备检测、速度预测或实际推理。
- `build.py`: 生成数据快照（修改数据行后运行）。
- `tests/fit.test.js`: Node 内置测试，无第三方依赖。运行 `node --test tests/fit.test.js`。
- `tests/browser_check.py`: 可选 Chromium / Playwright 浏览器测试。

## Evidence and limitations

模型注册表核对 ≠ 真实模型运行测试。注册表标签可能变化，多个后端包的大小可不同；多后端条目以所见较大包或已注明的包作为保守参考。GB 为十进制，GiB 为二进制。模型包大小不是实际峰值内存。估算只用于候选筛选：下载包换算为 GiB 后乘 1.15，加运行开销（嵌入 1、短上下文 2、长上下文 5 GiB；视觉另加 1 GiB）。系统保留 max(4 GiB, RAM×20%)；独显保留 1 GiB；硬盘按 1.2 倍下载量。独显和 RAM 不直接相加，可能的 CPU 卸载仅标为需要实测。实际结果依赖上下文、KV cache、量化、驱动、架构、后端和其他进程。没有实测速度或模型质量排名。

开源代码许可与模型权重许可彼此独立。许可未核验时明确标注，商业使用前逐项查看权重及衍生条款。模型是否在本机执行还取决于运行时、网络工具和配置；本站目录本身没有遥测、后台 API 或自动安装行为。

## Roadmap

1. 扩充精确标签、固定 digest、量化版本、真实测试与厂商许可原文。
2. 覆盖 Hugging Face / ModelScope / GGUF / MLX，并加入语音、图片、视频、OCR、数字人模型。
3. 提供经实测的 Mac、Windows、Linux 部署指南，以及可复现的性能基准。
4. 补充企业内网 RAG、数字人和内容生产的可复现案例。
5. 建立只读数据校验与人工审查的更新流程；不自动发布未核验的模型。

## Publish

For GitHub Pages, enable Settings → Pages → Deploy from a branch → main / root. The project does not require a hosted backend. Public site deployment is pending independent verification.

## Author / License

AI 酋长 Andy · https://github.com/AIPMAndy · https://metaver.vip/

Source code: MIT. Third-party model weights and runtimes: their respective licenses. See each source page.

## v0.1.0 validation

10/10 Node unit tests passed on the original local source. In-memory Chromium smoke tests passed for model rendering, search, category filter, exact displayed command, JSON export, capacity filter, invalid inputs, GPU control visibility and mobile width; no page errors or external network requests. Direct file navigation was blocked by the test browser's administrator policy, so local-file navigation and the real OS clipboard were not verified. No model weights were downloaded or inference run.
