import json
from pathlib import Path
# Each tag was checked on its Ollama library page on 2026-12-05.
rows=[
('Qwen3 0.6B','qwen3:0.6b','Alibaba','chat',.523,'Q4_K_M','Apache-2.0','轻量测试、分类、短文本'),
('Llama 3.2 3B','llama3.2:3b','Meta','chat',2.0,'Q4_K_M','Llama 3.2 Community License','轻量对话、摘要'),
('Qwen3.5 4B','qwen3.5:4b','Alibaba','vision',4.0,'多后端，按较大包估算','Apache-2.0','多模态问答、日常办公'),
('Qwen3 8B','qwen3:8b','Alibaba','chat',5.2,'Q4_K_M','Apache-2.0','中文写作、通用问答'),
('Qwen2.5 Coder 7B','qwen2.5-coder:7b','Alibaba','code',4.7,'Q4_K_M','Apache-2.0','代码补全、调试'),
('DeepSeek-R1 8B','deepseek-r1:8b','DeepSeek','reason',5.2,'Q4_K_M','MIT（核对底座条款）','数学、逻辑推理；蒸馏版本'),
('Qwen3-VL 4B','qwen3-vl:4b','Alibaba','vision',3.3,'Q4_K_M + projector','Apache-2.0','图片理解、文档截图'),
('Gemma 4 E4B','gemma4:e4b','Google','vision',9.5,'多后端，按较大包估算','Apache-2.0（所见包）','多模态理解；核对后端支持'),
('gpt-oss 20B','gpt-oss:20b','OpenAI','reason',14.0,'MXFP4','Apache-2.0','推理、工具调用'),
('Qwen3.8 27B','qwen3.8:27b','Alibaba','vision',18.0,'多后端，所见包','待核验：请读模型许可证','专业任务、编码与多模态'),
('Nomic Embed Text','nomic-embed-text:v1.5','Nomic','embed',.274,'FP16','待核验：请读模型许可证','文档向量检索，不用于对话'),
('Qwen3 Embedding 0.6B','qwen3-embedding:0.6b','Alibaba','embed',.639,'Q8_0','待核验：请读模型许可证','多语言检索、知识库，不用于对话')]
models=[dict(name=n,tag=t,publisher=p,category=c,sizeGB=s,format=f,license=l,description=d,source='https://ollama.com/library/'+t,checked='2026-12-05',verification='registry-reviewed') for n,t,p,c,s,f,l,d in rows]
Path('models.json').write_text(json.dumps(models,ensure_ascii=False,indent=2)+'\n')
Path('models.js').write_text('globalThis.MODELS = '+json.dumps(models,ensure_ascii=False,indent=2)+';\n')
