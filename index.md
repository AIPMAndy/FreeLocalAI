# FreeLocalAI · 本地模型内存对照表

在 [FreeLocalAI 筛选器](https://aipmandy.github.io/FreeLocalAI/) 里输入系统、可用硬盘和内存配置，就能比较不同运行器的量化包。筛选与计算在浏览器内完成，不会发起模型下载或执行安装命令。

## 16 GiB Apple 芯片 Mac 怎么选第一个模型？

先选 Ollama、4,096 token、单实例，搜索 Qwen3 0.6B。目录中的 GGUF · Q4_K_M 包约 0.52 GB。系统预留后预算为 12 GiB，这个配置预计占 2.6 GiB。可先拿一小段公开文字试做摘要，观察内存压力和响应速度，再决定是否换更大的包。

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

估算器按分发文件大小的 1.2 倍预留常规磁盘空间。LM Studio 复制导入按 2.2 倍预留。若内存紧张，先减少独立实例数或缩短上下文。更换运行器后要重新选择分发包。MLX-LM 用于 Apple 芯片 Mac，LM Studio 和 llama.cpp 只展示清单里有匹配 GGUF 的型号。

## Can my laptop run a local model?

Start with your operating system, memory, free disk space and runtime in the [browser calculator](https://aipmandy.github.io/FreeLocalAI/). On a 16 GiB Apple silicon Mac, the catalog estimates 2.6 GiB for one Qwen3 0.6B Ollama instance at 4096 tokens. The two numeric memory columns above compare short and long requests in GiB. A dash marks a context length above the documented limit. Values above 12 GiB exceed the sample Mac’s budget. Check actual performance on your device. Each row links to the publisher, distribution and license checked for that entry.

## 数据与复核

- [型号清单与文件校验值](https://aipmandy.github.io/FreeLocalAI/models.json) 包含分发记录、来源、修订版本和许可。分发标签可能更新，运行前要复核具体文件与许可。
- [估算代码](https://aipmandy.github.io/FreeLocalAI/fit.js) 计算不同平台、上下文和独立实例的容量。
- [安装和离线使用说明](https://github.com/AIPMAndy/FreeLocalAI#部署教程) 包括 Ollama、LM Studio、MLX-LM 与 llama.cpp。工具源码采用 MIT 许可，模型许可分别适用。
