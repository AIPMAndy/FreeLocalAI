# FreeLocalAI · 本地模型内存对照表

在 [FreeLocalAI 筛选器](https://aipmandy.github.io/FreeLocalAI/) 里输入系统、可用硬盘和内存配置，就能比较不同运行器的量化包。筛选与计算在浏览器内完成，不会发起模型下载或执行安装命令。

## 16 GiB Apple 芯片 Mac 怎么选第一个模型？

先选 Ollama、4,096 token、单实例，搜索 Qwen3 0.6B。目录中的 GGUF · Q4_K_M 包约 0.52 GB。系统预留后预算为 12 GiB，这个配置预计占 2.6 GiB。可先拿一小段公开文字试做摘要，观察内存压力和响应速度，再决定是否换更大的包。

[打开同一配置](https://aipmandy.github.io/FreeLocalAI/?platform=mac-arm&runtime=ollama&mode=unified&ram=16&disk=50&context=short&replicas=1&category=chat&fit=1#catalog) · [查看只读示例与错误处理](https://aipmandy.github.io/FreeLocalAI/task.json)

## 同一款 Qwen3 0.6B 为什么有四种估算？

以 Qwen3 0.6B 为例。Ollama 的 Q4_K_M 包约 0.52 GB。按 16 GiB 统一内存、50 GB 可用硬盘和单实例估算，4,096 token 需要 2.6 GiB，16,384 token 需要 5.6 GiB。 具体包信息来自 [Qwen 发布记录](https://huggingface.co/Qwen/Qwen3-0.6B)与下列分发记录，目录核对日为 2026-12-05。内存和硬盘数值由[本站估算器](https://aipmandy.github.io/FreeLocalAI/fit.js)计算。

| 运行器与来源 | 量化 | 下载 GB | 短 / 长 GiB | 预留硬盘 GB |
| --- | --- | ---: | ---: | ---: |
| [Ollama](https://ollama.com/library/qwen3:0.6b) | GGUF · Q4_K_M | 0.52 | 2.6 / 5.6 | 0.7 |
| [LM Studio](https://huggingface.co/Qwen/Qwen3-0.6B-GGUF/blob/23749fefcc72300e3a2ad315e1317431b06b590a/Qwen3-0.6B-Q8_0.gguf) | GGUF · Q8_0 | 0.64 | 2.7 / 5.7 | 1.5 |
| [llama.cpp](https://huggingface.co/Qwen/Qwen3-0.6B-GGUF/blob/23749fefcc72300e3a2ad315e1317431b06b590a/Qwen3-0.6B-Q8_0.gguf) | GGUF · Q8_0 | 0.64 | 2.7 / 5.7 | 0.8 |
| [MLX-LM](https://huggingface.co/Qwen/Qwen3-0.6B-MLX-4bit/blob/173234aa840d113125e9f2271100ddbaf16c9620/model.safetensors) | MLX · 4-bit | 0.32 | 2.4 / 5.4 | 0.4 |

[Ollama 的 Mac 版](https://docs.ollama.com/macos)与 [LM Studio 的 Mac 版](https://lmstudio.ai/docs/app/system-requirements)要求 macOS 14 或以上。LM Studio 在 Mac 上需要 Apple 芯片，在 Windows x64 上需要 AVX2。MLX-LM 只列出 Apple 芯片 Mac 的路线。网页不读取驱动或操作系统版本。上下文是规划值，还要在运行器中[设置实际长度](https://docs.ollama.com/context-length)。

## 勾选隐藏后，为什么仍有需实测的模型？

先匹配平台、运行器与目录中对应的包，再按用途、许可、容量与搜索词筛选。列表按下载体积升序，优先提示有余量的小体积非向量模型。无对应分发包时不会返回结果。没有匹配项时先重置筛选，再核对设备参数。

- 系统内存扣除 4 GiB 与总量 20% 中较大者。独显单独扣除 1 GiB。可用预算不小于零，向下取一位小数。所需内存和硬盘向上取一位小数。
- 先排除超出已知上下文上限或可用硬盘的包。在预算 85% 以内为有余量（yes）。超过 85% 但未超预算，或显存不足而系统内存可能承接时为需实测（maybe），后者取决于后端支持。其他情况为不满足（no）。
- fit=1 只隐藏 no。比如把短上下文示例的内存改为 7 GiB，预算降为 3 GiB，2.6 GiB 已超过 2.55 GiB 阈值，会保留并提示实测。

## 为什么下载大小和运行内存不同？

下载体积按十进制 GB 标注。内存估算先把权重换成 GiB，再乘 1.15，给短、长请求分别留出 2、5 GiB。向量模型的预留为 1、3 GiB，视觉模型还要再留 1 GiB。多个独立实例分别计入内存，共用一次下载。

## 同一个模型把上下文从 4096 拉到 16384，要多留多少内存？

以下是单个 Ollama 实例在上述 Mac 上的估算。模型名称链接到发布者的模型卡，包名链接到对应分发页。破折号表示超出已知上下文上限。数字超过 12 GiB 表示超出示例设备的可用预算。实际速度、峰值占用和稳定性需要在设备上验证。

| 模型 | 用途 | 分发标签 | 下载 GB | 4096 token / GiB | 16384 token / GiB | 许可原文 | 核对日 |
| --- | --- | --- | ---: | ---: | ---: | --- | --- |
| [Qwen3 0.6B](https://huggingface.co/Qwen/Qwen3-0.6B) | 对话 | [qwen3:0.6b](https://ollama.com/library/qwen3:0.6b) | 0.52 | 2.6 | 5.6 | [Apache-2.0](https://huggingface.co/Qwen/Qwen3-0.6B/blob/c1899de289a04d12100db370d81485cdf75e47ca/LICENSE) | 2026-12-05 |
| [Llama 3.2 3B](https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct) | 对话 | [llama3.2:3b](https://ollama.com/library/llama3.2:3b) | 2.02 | 4.2 | 7.2 | [Llama 3.2 Community License](https://github.com/meta-llama/llama-models/blob/main/models/llama3_2/LICENSE) | 2026-12-05 |
| [Qwen3.5 4B](https://huggingface.co/Qwen/Qwen3.5-4B) | 视觉 | [qwen3.5:4b-q4_K_M](https://ollama.com/library/qwen3.5:4b) | 3.32 | 6.6 | 9.6 | [Apache-2.0](https://huggingface.co/Qwen/Qwen3.5-4B/blob/851bf6e806efd8d0a36b00ddf55e13ccb7b8cd0a/LICENSE) | 2026-12-05 |
| [Qwen3 8B](https://huggingface.co/Qwen/Qwen3-8B) | 对话 | [qwen3:8b](https://ollama.com/library/qwen3:8b) | 5.23 | 7.6 | 10.6 | [Apache-2.0](https://huggingface.co/Qwen/Qwen3-8B/blob/b968826d9c46dd6066d109eabc6255188de91218/LICENSE) | 2026-12-05 |
| [Qwen2.5 Coder 7B](https://huggingface.co/Qwen/Qwen2.5-Coder-7B-Instruct) | 编程 | [qwen2.5-coder:7b](https://ollama.com/library/qwen2.5-coder:7b) | 4.68 | 7.1 | 10.1 | [Apache-2.0](https://huggingface.co/Qwen/Qwen2.5-Coder-7B-Instruct/blob/c03e6d358207e414f1eca0bb1891e29f1db0e242/LICENSE) | 2026-12-05 |
| [DeepSeek-R1-0528-Qwen3-8B](https://huggingface.co/deepseek-ai/DeepSeek-R1-0528-Qwen3-8B) | 推理 | [deepseek-r1:8b](https://ollama.com/library/deepseek-r1:8b) | 5.23 | 7.6 | 10.6 | [MIT](https://huggingface.co/deepseek-ai/DeepSeek-R1-0528-Qwen3-8B/blob/6e8885a6ff5c1dc5201574c8fd700323f23c25fa/LICENSE) | 2026-12-05 |
| [Qwen3-VL 4B Thinking](https://huggingface.co/Qwen/Qwen3-VL-4B-Thinking) | 视觉 | [qwen3-vl:4b-thinking-q4_K_M](https://ollama.com/library/qwen3-vl:4b) | 3.34 | 6.6 | 9.6 | [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) | 2026-12-05 |
| [Gemma 4 E4B](https://huggingface.co/google/gemma-4-E4B-it) | 视觉 | [gemma4:e4b-it-q4_K_M](https://ollama.com/library/gemma4:e4b) | 6.58 | 10.1 | 13.1 | [Apache-2.0](https://gemma.ai/resources/apache-2/) | 2026-12-05 |
| [gpt-oss 20B](https://huggingface.co/openai/gpt-oss-20b) | 推理 | [gpt-oss:20b](https://ollama.com/library/gpt-oss:20b) | 13.79 | 16.8 | 19.8 | [Apache-2.0](https://huggingface.co/openai/gpt-oss-20b/blob/6cee5e81ee83917806bbde320786a8fb61efebee/LICENSE) | 2026-12-05 |
| [Qwen3.8 27B](https://huggingface.co/Qwen/Qwen3.8-27B) | 视觉 | [qwen3.8:27b-q4_K_M](https://ollama.com/library/qwen3.8:27b) | 17.74 | 22.1 | 25.1 | [Apache-2.0](https://huggingface.co/Qwen/Qwen3.8-27B/blob/37561816e66b5b9153b1b64c10968c18c1e6f4a0/LICENSE) | 2026-12-05 |
| [Nomic Embed Text v1.5](https://huggingface.co/nomic-ai/nomic-embed-text-v1.5) | 向量检索 | [nomic-embed-text:v1.5](https://ollama.com/library/nomic-embed-text:v1.5) | 0.27 | 1.3 | — | [Apache-2.0](https://ollama.com/library/nomic-embed-text:v1.5/blobs/c71d239df917) | 2026-12-05 |
| [Qwen3 Embedding 0.6B](https://huggingface.co/Qwen/Qwen3-Embedding-0.6B) | 向量检索 | [qwen3-embedding:0.6b](https://ollama.com/library/qwen3-embedding:0.6b) | 0.64 | 1.7 | 3.7 | [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) | 2026-12-05 |

## 已经下载过模型，为什么还是装不下？

估算器按分发文件大小的 1.2 倍预留常规磁盘空间。LM Studio [复制导入](https://lmstudio.ai/docs/cli/local-models/import)按 2.2 倍预留。若内存紧张，先减少独立实例数或缩短上下文。更换运行器后要重新选择分发包。MLX-LM 用于 Apple 芯片 Mac，LM Studio 和 llama.cpp 只展示清单里有匹配 GGUF 的型号。

## Can my laptop run a local model?

Start with your operating system, memory, free disk space and runtime in the [browser calculator](https://aipmandy.github.io/FreeLocalAI/). On a 16 GiB Apple silicon Mac, the catalog estimates 2.6 GiB for one Qwen3 0.6B Ollama instance at 4096 tokens. The two numeric memory columns above compare short and long requests in GiB. A dash marks a context length above the documented limit. Values above 12 GiB exceed the sample Mac’s budget. Check actual performance on your device. Each row links to the publisher, distribution and license checked for that entry.

The filter keeps both roomy and tight fits. The 85% threshold applies after reserves, disk checks and known context limits. The list is sorted by download size, not benchmark scores. On Mac, Ollama and LM Studio require macOS 14 or later. LM Studio for Mac and the listed MLX-LM route require Apple silicon. The site cannot verify drivers, OS versions or actual inference speed.

## 数据与复核

- [型号清单与文件校验值](https://aipmandy.github.io/FreeLocalAI/models.json) 包含分发记录、来源、修订版本和许可。分发标签可能更新，运行前要复核具体文件与许可。
- [估算代码](https://aipmandy.github.io/FreeLocalAI/fit.js) 计算不同平台、上下文和独立实例的容量。
- [安装和离线使用说明](https://github.com/AIPMAndy/FreeLocalAI#部署教程) 包括 Ollama、LM Studio、MLX-LM 与 llama.cpp。工具源码采用 MIT 许可，模型许可分别适用。
