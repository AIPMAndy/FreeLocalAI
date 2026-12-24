import fs from 'node:fs'
import {createRequire} from 'node:module'
const load=createRequire(import.meta.url)
const models=load('./models.json')
const {estimate}=load('./fit.js')
const index=fs.readFileSync('index.html','utf8')
const base=index.match(/rel="canonical" href="([^"]+)"/)[1]
const repo=index.match(/href="(https:\/\/github.com\/[^/" ]+\/FreeLocalAI)"/)[1]
const setup={mode:'unified',platform:'mac-arm',ram:16,disk:50,context:'short',replicas:1}
const classes={chat:'对话',embed:'向量检索',code:'编程',reason:'推理',vision:'视觉'}
const lines=models.map(m=>{
  const short=estimate(m,setup)
  const long=estimate(m,{...setup,context:'long'})
  return '| ['+m.name+']('+m.publisherCard+') | '+classes[m.category]+' | ['+(m.runTag??m.tag)+']('+m.source+') | '+(m.downloadBytes/1e9).toFixed(2)+' | '+short.required.toFixed(1)+' | '+(m.contextTokens && long.requestedContext > m.contextTokens?'—':long.required.toFixed(1))+' | ['+m.license+']('+m.licenseSource+') | '+m.checked+' |'
})
const example=models.find(m=>m.tag==='qwen3:0.6b')
const small=estimate(example,setup)
const guide=`# FreeLocalAI · 本地模型内存对照表

在 [FreeLocalAI 筛选器](${base}) 里输入系统、可用硬盘和内存配置，就能比较不同运行器的量化包。筛选与计算在浏览器内完成，不会发起模型下载或执行安装命令。

## 16 GiB Apple 芯片 Mac 怎么选第一个模型？

先选 Ollama、4,096 token、单实例，搜索 ${example.name}。目录中的 ${example.format} 包约 ${(example.downloadBytes/1e9).toFixed(2)} GB。系统预留后预算为 ${small.budget} GiB，这个配置预计占 ${small.required.toFixed(1)} GiB。可先拿一小段公开文字试做摘要，观察内存压力和响应速度，再决定是否换更大的包。

## 为什么下载大小和运行内存不同？

下载体积按十进制 GB 标注。内存估算先把权重换成 GiB，再乘 1.15，给短、长请求分别留出 2、5 GiB。向量模型的预留为 1、3 GiB，视觉模型还要再留 1 GiB。多个独立实例分别计入内存，共用一次下载。

## 同一个模型把上下文从 4096 拉到 16384，要多留多少内存？

以下是单个 Ollama 实例在上述 Mac 上的估算。模型名称链接到发布者的模型卡，包名链接到对应分发页。破折号表示超出已知上下文上限。数字超过 12 GiB 表示超出示例设备的可用预算。实际速度、峰值占用和稳定性需要在设备上验证。

| 模型 | 用途 | 分发标签 | 下载 GB | 4096 token / GiB | 16384 token / GiB | 许可原文 | 核对日 |
| --- | --- | --- | ---: | ---: | ---: | --- | --- |
${lines.join('\n')}

## 已经下载过模型，为什么还是装不下？

估算器按分发文件大小的 1.2 倍预留常规磁盘空间。LM Studio 复制导入按 2.2 倍预留。若内存紧张，先减少独立实例数或缩短上下文。更换运行器后要重新选择分发包。MLX-LM 用于 Apple 芯片 Mac，LM Studio 和 llama.cpp 只展示清单里有匹配 GGUF 的型号。

## Can my laptop run a local model?

Start with your operating system, memory, free disk space and runtime in the [browser calculator](${base}). On a 16 GiB Apple silicon Mac, the catalog estimates ${small.required.toFixed(1)} GiB for one ${example.name} Ollama instance at 4096 tokens. The two numeric memory columns above compare short and long requests in GiB. A dash marks a context length above the documented limit. Values above 12 GiB exceed the sample Mac’s budget. Check actual performance on your device. Each row links to the publisher, distribution and license checked for that entry.

## 数据与复核

- [型号清单与文件校验值](${base}models.json) 包含分发记录、来源、修订版本和许可。分发标签可能更新，运行前要复核具体文件与许可。
- [估算代码](${base}fit.js) 计算不同平台、上下文和独立实例的容量。
- [安装和离线使用说明](${repo}#部署教程) 包括 Ollama、LM Studio、MLX-LM 与 llama.cpp。工具源码采用 MIT 许可，模型许可分别适用。
`
const location='index.md'
if (process.argv.includes('--check')) {
  if(fs.readFileSync(location,'utf8')!==guide)throw new Error('Run node guide.mjs to refresh index.md')
}else fs.writeFileSync(location,guide)
