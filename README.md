# FreeLocalAI

按电脑系统、内存和运行器挑选本地 AI 模型。查清具体量化包、下载来源和权重许可，再复制命令开始。

[在线筛选](https://aipmandy.github.io/FreeLocalAI/) · [型号数据库](models.json) · [FreeToken 云端额度目录](https://aipmandy.github.io/FreeToken/)

## 开始

在线打开，或下载完整仓库后双击 `index.html`。目录和估算在浏览器本机运行，支持离线打开。模型下载、运行器安装和实际推理由用户在自己的设备执行。

1. 选操作系统和处理器。Mac mini 的 M 系列选择 Apple 芯片，填写系统的统一内存。Windows 或 Linux 独显设备分别填写 RAM 和独立显存。
2. 选运行器，填写剩余硬盘、期望的上下文和独立运行的模型实例数。LM Studio 和 llama.cpp 使用已核的 GGUF，MLX-LM 使用发布者的 MLX 量化包。
3. 先选内存估算有余量的型号。查看发布者模型卡、分发清单或文件、SHA-256 和许可。复制命令，或导出筛选结果。

## 部署教程

本目录覆盖以下四种路径。卡片只显示该运行器已有文件证据的型号。

| 运行器 | 设备 | 首次运行 |
| --- | --- | --- |
| Ollama | macOS 14+（Apple 芯片或 Intel CPU）、Windows 10 22H2+、Linux。Windows ARM64 可使用官方 CLI 发行包 | [应用下载](https://ollama.com/download) · [Mac](https://docs.ollama.com/macos) · [Windows](https://docs.ollama.com/windows) · [Linux](https://docs.ollama.com/linux) · [显卡及驱动](https://docs.ollama.com/gpu) |
| LM Studio | macOS 14+ Apple 芯片、Windows x64 或受支持的 ARM64、Linux x64/ARM64。x64 核对 AVX2 | [系统要求](https://lmstudio.ai/docs/app/system-requirements) · [桌面应用入门](https://lmstudio.ai/docs/app/basics) · [lms import](https://lmstudio.ai/docs/cli/local-models/import) |
| MLX-LM | 本目录采用 Apple 芯片 Mac 路线。大模型内存锁定优化要求 macOS 15+ | [Apple MLX-LM](https://github.com/ml-explore/mlx-lm) · [固定提交下载](https://huggingface.co/docs/huggingface_hub/en/guides/cli#hf-download) |
| llama.cpp | macOS、Windows、Linux。按 x64/ARM64、CPU、Metal 或已验证的 GPU 后端选包 | [官方发行包](https://github.com/ggml-org/llama.cpp/releases) · [安装说明](https://github.com/ggml-org/llama.cpp/blob/master/docs/install.md) · [命令行](https://github.com/ggml-org/llama.cpp/tree/master/tools/cli) |

### Ollama

Mac 和 Windows 启动应用后再打开终端。Linux 按官方指南安装，如服务未运行可执行 `ollama serve`。原生 Windows ARM64 走 [Ollama 官方 Releases](https://github.com/ollama/ollama/releases) 的 ARM64 CLI 包。用以下标签跑第一轮短对话。

```sh
ollama --version
ollama run qwen3:0.6b
ollama ps
```

显卡、上下文及最低运行器版本以官方文档和卡片为准。4K/16K 是筛选目标，Ollama 需在应用设置或启动服务前设置 `OLLAMA_CONTEXT_LENGTH`。运行后用 `ollama ps` 查看实际加载的上下文和计算设备。纯本地使用可按官方文档关闭云功能。 [上下文](https://docs.ollama.com/context-length) · [云功能](https://docs.ollama.com/cloud)

向量检索模型先 `ollama pull nomic-embed-text:v1.5`，再调用本机的 `POST http://localhost:11434/api/embed`。Nomic 文档前缀用于区分用途。示例输入可用 `search_document: 一段需要建立索引的文字`。 [向量接口](https://docs.ollama.com/api/embed) · [Nomic 模型卡](https://huggingface.co/nomic-ai/nomic-embed-text-v1.5)

### LM Studio

从官方应用入门页下载安装并启用随应用提供的 [lms 命令行](https://lmstudio.ai/docs/cli)。在卡片点「下载 GGUF」，进入文件所在目录再执行下面的命令。模型会导入到 LM Studio 模型目录，下载文件也保留。随后在 Chat 中选择刚导入的模型。设定上下文，并先从短对话试用。

```sh
lms import --copy --user-repo Qwen/Qwen3-0.6B-GGUF "Qwen3-0.6B-Q8_0.gguf"
```

### MLX-LM

在 Apple 芯片 Mac 的终端用支持的 Python 创建虚拟环境。卡片的命令通过 `hf download --revision` 获取已核对的发布提交，交给 MLX-LM 本机运行。

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install mlx-lm huggingface_hub
model_path=$(hf download Qwen/Qwen3-0.6B-MLX-4bit --revision 173234aa840d113125e9f2271100ddbaf16c9620) &&
  mlx_lm.generate --model "$model_path" --prompt "用一句话介绍本地模型。" --max-tokens 64
```

### llama.cpp

从发行页下载含 `llama-cli` 的平台包并解压。从卡片下载发布者的 GGUF 到同一目录。在 Windows PowerShell 可用 `.\llama-cli.exe` 运行当前目录里的可执行文件，在 macOS 和 Linux 可用 `./`。卡片按 PATH 已配置生成命令。

```sh
llama-cli -m "Qwen3-0.6B-Q8_0.gguf" -c 4096
```

CPU 路线加 `-ngl 0`。Apple 芯片选 Metal 发行包，其他独显平台核对对应 GPU 后端，先看加载日志，再逐步增加上下文。跑多个 Agent 时，可先让它们共享一个本机模型服务，从低并发起测。目录里的独立实例预算适合估算各自加载一份模型的开销。 [本地服务文档](https://github.com/ggml-org/llama.cpp/tree/master/tools/server)

## 估算方法

[内存对照表](index.md) 由现有估算器和型号清单生成，更新它们后运行 `node guide.mjs` 同步。

- 权重大小来自清单中的模型、投影器及草稿模型层，或发布者量化文件的字节数。常规磁盘预留按 1.2 倍权重体积，LM Studio 的复制导入按 2.2 倍。GB 是十进制，GiB 是二进制。
- 单实例内存估算为权重 GiB × 1.15 加运行开销。短对话 2 GiB、长对话 5 GiB，视觉额外加 1 GiB。短、长向量请求分别预留 1、3 GiB。按独立实例数放大，不重复计算同一下载文件。
- 系统保留 4 GiB 或总 RAM 的 20% 中的较大值。独显保留 1 GiB。需求不超过可用预算的 85% 时显示有余量，接近上限或只能尝试卸载时显示需要实测。已知上下文超限和磁盘不足会直接标明。
- 档位用于初筛。架构、驱动、运行器版本、并发、缓存和显存峰值以设备实测为准。窗口的 4,096/16,384 token 是规划目标，需在对应运行器里实际配置。MLX 卡片跑的是短提示示例。

[只读示例](task.json)包含输入、预期值和不满足条件时的处理方法。勾选「隐藏估算不满足的模型」只移除 no，仍保留需实测的 maybe。列表按包体积升序，优先提示有余量的非向量模型，排序不衡量性能。示例无需下载权重。更新模型记录时请运行 `node --test tests/*.test.js` 和 `node guide.mjs --check`。

## 来源和许可

截至 2026-12-05 核对了 12 个候选型号、12 个 Ollama 包、3 个发布者 GGUF 和 2 个发布者 MLX 包。LM Studio 与 llama.cpp 共用 3 个 GGUF。发布者的参数口径和分发层的参数口径分别记录。四个可能因别名或模型变体造成误读的 Ollama 条目使用显式变体标签。其余 Ollama 标签也可能随时间变化，可用数据库的清单 SHA-256 做对比。 [数据库](models.json)

- **下载与用量**。收录的分发包可公开下载。本地生成使用本机算力。软件安装包、硬盘、网络及用电另计。
- **运行器许可**。Ollama、MLX-LM、llama.cpp 有开源软件许可。LM Studio 桌面软件按其自身条款使用。 [Ollama](https://github.com/ollama/ollama/blob/main/LICENSE) · [MLX-LM](https://github.com/ml-explore/mlx-lm/blob/main/LICENSE) · [llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/LICENSE) · [LM Studio](https://lmstudio.ai/app-terms)
- **权重与商用**。Apache-2.0、MIT 及 Meta 社区许可分别依其条款使用。Meta 还设有可接受使用、署名和规模条款。Gemma 4 E4B 的许可按 Google 对该代的发布文件。DeepSeek 8B 条目使用 R1-0528-Qwen3-8B，核对发行版与底座。 [Meta](https://github.com/meta-llama/llama-models/blob/main/models/llama3_2/LICENSE) · [Google](https://gemma.ai/resources/apache-2/) · [DeepSeek](https://huggingface.co/deepseek-ai/DeepSeek-R1-0528-Qwen3-8B) · [Qwen](https://huggingface.co/Qwen/Qwen3-8B)
- **硬件电费**。整机耗电量用实测平均功率（千瓦）× 运行时间估算，再乘当地电价。需要云端免费额度时查 [FreeToken](https://aipmandy.github.io/FreeToken/)，留意账号条件及用量限制。

FreeLocalAI 源码使用 [MIT](LICENSE)。模型权重和运行器各自遵循上述许可。项目定位参考 [bdmx.ai](https://bdmx.ai/) 的本地部署与硬件选型需求。AI酋长Andy / 星觉科技 · [GitHub](https://github.com/AIPMAndy) · 微信 `AIPMAndy` · [Andy 个人官网](https://metaver.vip/) · [星觉科技公司官网](https://www.a6no1.cn/)。

## 维护、测试与部署

`models.json` 是型号数据库。更新前先查发布者模型卡与许可，再核具体分发标签或发布文件的字节数、量化和版本。运行 `python3 build.py` 生成离线浏览器数据。

```sh
python3 build.py --check
node guide.mjs --check
node --test tests/fit.test.js

# 可选浏览器回归，使用支持 Playwright 的 Python
python -m pip install playwright
python -m playwright install chromium webkit
python tests/browser_check.py
python tests/browser_check.py --url https://aipmandy.github.io/FreeLocalAI/
```

`index.html` 是静态入口，使用同目录的样式、估算逻辑和浏览器数据。部署可用 GitHub Pages 的 `main` 根目录。浏览器测试覆盖 Chromium 桌面和 WebKit iPhone 13 仿真。模型权重推理另记平台、模型文件和运行器版本，以便复现。
