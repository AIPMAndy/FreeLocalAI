globalThis.MODELS = [
  {
    "name": "Qwen3 0.6B",
    "tag": "qwen3:0.6b",
    "publisher": "Alibaba",
    "category": "chat",
    "description": "轻量测试、分类、短文本",
    "parameters": "0.6B（厂商口径）",
    "publisherCard": "https://huggingface.co/Qwen/Qwen3-0.6B",
    "publisherRevision": "c1899de289a04d12100db370d81485cdf75e47ca",
    "source": "https://ollama.com/library/qwen3:0.6b",
    "download": "https://ollama.com/library/qwen3:0.6b",
    "license": "Apache-2.0",
    "licenseSource": "https://huggingface.co/Qwen/Qwen3-0.6B/blob/c1899de289a04d12100db370d81485cdf75e47ca/LICENSE",
    "commercial": "permissive",
    "checked": "2026-12-05",
    "verification": "publisher-and-registry-reviewed",
    "format": "GGUF · Q4_K_M",
    "sizeGB": 0.522640096,
    "downloadBytes": 522640096,
    "artifact": {
      "href": "https://registry.ollama.ai/v2/library/qwen3/manifests/0.6b",
      "sha256": "7df6b6e09427a769808717c0a93cadc4ae99ed4eb8bf5ca557c90846becea435",
      "registryParameters": "751.63M",
      "layers": [
        {
          "role": "model",
          "bytes": 522640096,
          "digest": "sha256:7f4030143c1c477224c5434f8272c662a8b042079a0a584f0a27a1684fe2e1fa"
        }
      ]
    },
    "variants": {
      "gguf": {
        "repo": "Qwen/Qwen3-0.6B-GGUF",
        "revision": "23749fefcc72300e3a2ad315e1317431b06b590a",
        "file": "Qwen3-0.6B-Q8_0.gguf",
        "format": "GGUF · Q8_0",
        "sizeGB": 0.639446688,
        "downloadBytes": 639446688,
        "download": "https://huggingface.co/Qwen/Qwen3-0.6B-GGUF/resolve/23749fefcc72300e3a2ad315e1317431b06b590a/Qwen3-0.6B-Q8_0.gguf",
        "artifact": {
          "href": "https://huggingface.co/Qwen/Qwen3-0.6B-GGUF/blob/23749fefcc72300e3a2ad315e1317431b06b590a/Qwen3-0.6B-Q8_0.gguf",
          "sha256": "9465e63a22add5354d9bb4b99e90117043c7124007664907259bd16d043bb031",
          "licenseSource": "https://huggingface.co/Qwen/Qwen3-0.6B-GGUF/blob/23749fefcc72300e3a2ad315e1317431b06b590a/LICENSE"
        }
      },
      "mlx": {
        "repo": "Qwen/Qwen3-0.6B-MLX-4bit",
        "revision": "173234aa840d113125e9f2271100ddbaf16c9620",
        "file": "model.safetensors",
        "format": "MLX · 4-bit",
        "sizeGB": 0.316825742,
        "downloadBytes": 316825742,
        "download": "https://huggingface.co/Qwen/Qwen3-0.6B-MLX-4bit/tree/173234aa840d113125e9f2271100ddbaf16c9620",
        "artifact": {
          "href": "https://huggingface.co/Qwen/Qwen3-0.6B-MLX-4bit/blob/173234aa840d113125e9f2271100ddbaf16c9620/model.safetensors",
          "sha256": "36162e7f72fe3eca308471e55161269e4605ab87d2666ae1f33ef800749c97dd",
          "licenseSource": "https://huggingface.co/Qwen/Qwen3-0.6B-MLX-4bit/blob/173234aa840d113125e9f2271100ddbaf16c9620/LICENSE"
        }
      }
    }
  },
  {
    "name": "Llama 3.2 3B",
    "tag": "llama3.2:3b",
    "publisher": "Meta",
    "category": "chat",
    "description": "轻量对话、摘要",
    "parameters": "3.21B",
    "publisherCard": "https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct",
    "publisherRevision": "0cb88a4f764b7a12671c53f0838cd831a0843b95",
    "source": "https://ollama.com/library/llama3.2:3b",
    "download": "https://ollama.com/library/llama3.2:3b",
    "license": "Llama 3.2 Community License",
    "licenseSource": "https://github.com/meta-llama/llama-models/blob/main/models/llama3_2/LICENSE",
    "commercial": "conditional",
    "licenseNote": "遵循 Meta 的可接受使用规则、转发与署名义务及规模条款。",
    "checked": "2026-12-05",
    "verification": "publisher-and-registry-reviewed",
    "format": "GGUF · Q4_K_M",
    "sizeGB": 2.019377376,
    "downloadBytes": 2019377376,
    "artifact": {
      "href": "https://registry.ollama.ai/v2/library/llama3.2/manifests/3b",
      "sha256": "a80c4f17acd55265feec403c7aef86be0c25983ab279d83f3bcd3abbcb5b8b72",
      "registryParameters": "3.2B",
      "layers": [
        {
          "role": "model",
          "bytes": 2019377376,
          "digest": "sha256:dde5aa3fc5ffc17176b5e8bdc82f587b24b2678c6c66101bf7da77af9f7ccdff"
        }
      ]
    },
    "variants": {}
  },
  {
    "name": "Qwen3.5 4B",
    "tag": "qwen3.5:4b",
    "publisher": "Alibaba",
    "category": "vision",
    "description": "多模态问答、日常办公",
    "parameters": "4B（型号）",
    "publisherCard": "https://huggingface.co/Qwen/Qwen3.5-4B",
    "publisherRevision": "851bf6e806efd8d0a36b00ddf55e13ccb7b8cd0a",
    "source": "https://ollama.com/library/qwen3.5:4b",
    "download": "https://ollama.com/library/qwen3.5:4b-q4_K_M",
    "license": "Apache-2.0",
    "licenseSource": "https://huggingface.co/Qwen/Qwen3.5-4B/blob/851bf6e806efd8d0a36b00ddf55e13ccb7b8cd0a/LICENSE",
    "commercial": "permissive",
    "checked": "2026-12-05",
    "verification": "publisher-and-registry-reviewed",
    "format": "GGUF · Q4_K_M + projector",
    "sizeGB": 3.324162336,
    "downloadBytes": 3324162336,
    "artifact": {
      "href": "https://registry.ollama.ai/v2/library/qwen3.5/manifests/4b-q4_K_M",
      "sha256": "d8b0f5e9760cd1682034f292d7ef72ec46f432149be0df7574bf2d6e92e38c04",
      "registryParameters": "4.2B",
      "minVersion": "0.30.0",
      "layers": [
        {
          "role": "projector",
          "bytes": 675569120,
          "digest": "sha256:e56a899b1540860385465756dd308c84417410b94dbc1c380adffd20a921ca60"
        },
        {
          "role": "model",
          "bytes": 2648593216,
          "digest": "sha256:a9d0a3e1d8c91732a3812becd31f8d4a8ff57414903f226306069f0437e2ac50"
        }
      ]
    },
    "variants": {},
    "runTag": "qwen3.5:4b-q4_K_M"
  },
  {
    "name": "Qwen3 8B",
    "tag": "qwen3:8b",
    "publisher": "Alibaba",
    "category": "chat",
    "description": "中文写作、通用问答",
    "parameters": "8.2B",
    "publisherCard": "https://huggingface.co/Qwen/Qwen3-8B",
    "publisherRevision": "b968826d9c46dd6066d109eabc6255188de91218",
    "source": "https://ollama.com/library/qwen3:8b",
    "download": "https://ollama.com/library/qwen3:8b",
    "license": "Apache-2.0",
    "licenseSource": "https://huggingface.co/Qwen/Qwen3-8B/blob/b968826d9c46dd6066d109eabc6255188de91218/LICENSE",
    "commercial": "permissive",
    "checked": "2026-12-05",
    "verification": "publisher-and-registry-reviewed",
    "format": "GGUF · Q4_K_M",
    "sizeGB": 5.225374496,
    "downloadBytes": 5225374496,
    "artifact": {
      "href": "https://registry.ollama.ai/v2/library/qwen3/manifests/8b",
      "sha256": "500a1f067a9f782620b40bee6f7b0c89e17ae61f686b92c24933e4ca4b2b8b41",
      "registryParameters": "8.2B",
      "layers": [
        {
          "role": "model",
          "bytes": 5225374496,
          "digest": "sha256:a3de86cd1c132c822487ededd47a324c50491393e6565cd14bafa40d0b8e686f"
        }
      ]
    },
    "variants": {
      "gguf": {
        "repo": "Qwen/Qwen3-8B-GGUF",
        "revision": "7c41481f57cb95916b40956ab2f0b139b296d974",
        "file": "Qwen3-8B-Q4_K_M.gguf",
        "format": "GGUF · Q4_K_M",
        "sizeGB": 5.027783488,
        "downloadBytes": 5027783488,
        "download": "https://huggingface.co/Qwen/Qwen3-8B-GGUF/resolve/7c41481f57cb95916b40956ab2f0b139b296d974/Qwen3-8B-Q4_K_M.gguf",
        "artifact": {
          "href": "https://huggingface.co/Qwen/Qwen3-8B-GGUF/blob/7c41481f57cb95916b40956ab2f0b139b296d974/Qwen3-8B-Q4_K_M.gguf",
          "sha256": "d98cdcbd03e17ce47681435b5150e34c1417f50b5c0019dd560e4882c5745785",
          "licenseSource": "https://huggingface.co/Qwen/Qwen3-8B-GGUF/blob/7c41481f57cb95916b40956ab2f0b139b296d974/LICENSE"
        }
      },
      "mlx": {
        "repo": "Qwen/Qwen3-8B-MLX-4bit",
        "revision": "383413e909f3bc5303ce195ebbdf0339c5a1a2a3",
        "file": "model.safetensors",
        "format": "MLX · 4-bit",
        "sizeGB": 4.351884216,
        "downloadBytes": 4351884216,
        "download": "https://huggingface.co/Qwen/Qwen3-8B-MLX-4bit/tree/383413e909f3bc5303ce195ebbdf0339c5a1a2a3",
        "artifact": {
          "href": "https://huggingface.co/Qwen/Qwen3-8B-MLX-4bit/blob/383413e909f3bc5303ce195ebbdf0339c5a1a2a3/model.safetensors",
          "sha256": "fcc83d7537bee76cc143be3e25f8954b816798f93528103db1cddb02977c5617",
          "licenseSource": "https://huggingface.co/Qwen/Qwen3-8B-MLX-4bit/blob/383413e909f3bc5303ce195ebbdf0339c5a1a2a3/LICENSE"
        }
      }
    }
  },
  {
    "name": "Qwen2.5 Coder 7B",
    "tag": "qwen2.5-coder:7b",
    "publisher": "Alibaba",
    "category": "code",
    "description": "代码补全、调试",
    "parameters": "7.61B",
    "publisherCard": "https://huggingface.co/Qwen/Qwen2.5-Coder-7B-Instruct",
    "publisherRevision": "c03e6d358207e414f1eca0bb1891e29f1db0e242",
    "source": "https://ollama.com/library/qwen2.5-coder:7b",
    "download": "https://ollama.com/library/qwen2.5-coder:7b",
    "license": "Apache-2.0",
    "licenseSource": "https://huggingface.co/Qwen/Qwen2.5-Coder-7B-Instruct/blob/c03e6d358207e414f1eca0bb1891e29f1db0e242/LICENSE",
    "commercial": "permissive",
    "checked": "2026-12-05",
    "verification": "publisher-and-registry-reviewed",
    "format": "GGUF · Q4_K_M",
    "sizeGB": 4.683074048,
    "downloadBytes": 4683074048,
    "artifact": {
      "href": "https://registry.ollama.ai/v2/library/qwen2.5-coder/manifests/7b",
      "sha256": "dae161e27b0e90dd1856c8bb3209201fd6736d8eb66298e75ed87571486f4364",
      "registryParameters": "7.6B",
      "layers": [
        {
          "role": "model",
          "bytes": 4683074048,
          "digest": "sha256:60e05f2100071479f596b964f89f510f057ce397ea22f2833a0cfe029bfc2463"
        }
      ]
    },
    "variants": {
      "gguf": {
        "repo": "Qwen/Qwen2.5-Coder-7B-Instruct-GGUF",
        "revision": "13fb94bfda8c8cf22497dc57b78f391a9acb426a",
        "file": "qwen2.5-coder-7b-instruct-q4_k_m.gguf",
        "format": "GGUF · Q4_K_M",
        "sizeGB": 4.683073536,
        "downloadBytes": 4683073536,
        "download": "https://huggingface.co/Qwen/Qwen2.5-Coder-7B-Instruct-GGUF/resolve/13fb94bfda8c8cf22497dc57b78f391a9acb426a/qwen2.5-coder-7b-instruct-q4_k_m.gguf",
        "artifact": {
          "href": "https://huggingface.co/Qwen/Qwen2.5-Coder-7B-Instruct-GGUF/blob/13fb94bfda8c8cf22497dc57b78f391a9acb426a/qwen2.5-coder-7b-instruct-q4_k_m.gguf",
          "sha256": "509287f78cb4d4cf6b3843734733b914b2c158e43e22a7f4bf5e963800894d3c",
          "licenseSource": "https://huggingface.co/Qwen/Qwen2.5-Coder-7B-Instruct-GGUF/blob/13fb94bfda8c8cf22497dc57b78f391a9acb426a/LICENSE"
        }
      }
    }
  },
  {
    "name": "DeepSeek-R1-0528-Qwen3-8B",
    "tag": "deepseek-r1:8b",
    "publisher": "DeepSeek",
    "category": "reason",
    "description": "数学、逻辑推理；蒸馏版本",
    "parameters": "8.19B",
    "publisherCard": "https://huggingface.co/deepseek-ai/DeepSeek-R1-0528-Qwen3-8B",
    "publisherRevision": "6e8885a6ff5c1dc5201574c8fd700323f23c25fa",
    "source": "https://ollama.com/library/deepseek-r1:8b",
    "download": "https://ollama.com/library/deepseek-r1:8b",
    "license": "MIT",
    "licenseSource": "https://huggingface.co/deepseek-ai/DeepSeek-R1-0528-Qwen3-8B/blob/6e8885a6ff5c1dc5201574c8fd700323f23c25fa/LICENSE",
    "commercial": "permissive",
    "licenseNote": "当前标签是 Qwen3 蒸馏版，核对 DeepSeek 权重和 Qwen3 底座许可。",
    "checked": "2026-12-05",
    "verification": "publisher-and-registry-reviewed",
    "format": "GGUF · Q4_K_M",
    "sizeGB": 5.22537376,
    "downloadBytes": 5225373760,
    "artifact": {
      "href": "https://registry.ollama.ai/v2/library/deepseek-r1/manifests/8b",
      "sha256": "6995872bfe4c521a67b32da386cd21d5c6e819b6e0d62f79f64ec83be99f5763",
      "registryParameters": "8.2B",
      "layers": [
        {
          "role": "model",
          "bytes": 5225373760,
          "digest": "sha256:e6a7edc1a4d7d9b2de136a221a57336b76316cfe53a252aeba814496c5ae439d"
        }
      ]
    },
    "variants": {}
  },
  {
    "name": "Qwen3-VL 4B Thinking",
    "tag": "qwen3-vl:4b",
    "publisher": "Alibaba",
    "category": "vision",
    "description": "图片理解、文档截图",
    "parameters": "4B（型号）",
    "publisherCard": "https://huggingface.co/Qwen/Qwen3-VL-4B-Thinking",
    "publisherRevision": "1de27d8c51f12e819435303b9e84c4e25ba8401e",
    "source": "https://ollama.com/library/qwen3-vl:4b",
    "download": "https://ollama.com/library/qwen3-vl:4b-thinking-q4_K_M",
    "license": "Apache-2.0",
    "licenseSource": "https://www.apache.org/licenses/LICENSE-2.0",
    "commercial": "permissive",
    "checked": "2026-12-05",
    "verification": "publisher-and-registry-reviewed",
    "format": "GGUF · Q4_K_M + projector",
    "sizeGB": 3.336607584,
    "downloadBytes": 3336607584,
    "artifact": {
      "href": "https://registry.ollama.ai/v2/library/qwen3-vl/manifests/4b-thinking-q4_K_M",
      "sha256": "a1b29c246319cdcb1f3842f36d29f198f737c0cf516ba1bcba34b1b974e87980",
      "registryParameters": "4.0B",
      "minVersion": "0.30.0",
      "layers": [
        {
          "role": "projector",
          "bytes": 839325984,
          "digest": "sha256:ee8b93fa272aaa217f8552e59da89730c9a50ec5146357e2ee8fce36e55a7671"
        },
        {
          "role": "model",
          "bytes": 2497281600,
          "digest": "sha256:02fb4392a076adea79559e7a0eb119859bf618f49cb20c966a5a068843273249"
        }
      ]
    },
    "variants": {},
    "runTag": "qwen3-vl:4b-thinking-q4_K_M"
  },
  {
    "name": "Gemma 4 E4B",
    "tag": "gemma4:e4b",
    "publisher": "Google",
    "category": "vision",
    "description": "多模态理解；核对后端支持",
    "parameters": "8B（含嵌入） / 4.5B 有效",
    "publisherCard": "https://huggingface.co/google/gemma-4-E4B-it",
    "publisherRevision": "4ecc2ba63bcac23ba4a767fc87025b1450f84c9c",
    "source": "https://ollama.com/library/gemma4:e4b",
    "download": "https://ollama.com/library/gemma4:e4b-it-q4_K_M",
    "license": "Apache-2.0",
    "licenseSource": "https://gemma.ai/resources/apache-2/",
    "commercial": "permissive",
    "checked": "2026-12-05",
    "verification": "publisher-and-registry-reviewed",
    "format": "GGUF · Q4_K_M + projector + draft",
    "sizeGB": 6.583644832,
    "downloadBytes": 6583644832,
    "artifact": {
      "href": "https://registry.ollama.ai/v2/library/gemma4/manifests/e4b-it-q4_K_M",
      "sha256": "dc35e8d9c6061baa6f0fa870975ab6932e2542b579b13ea0f199fa4bb7300c9c",
      "registryParameters": "7.5B",
      "minVersion": "0.30.9",
      "layers": [
        {
          "role": "model",
          "bytes": 5493439296,
          "digest": "sha256:370c2879f17648d337b0ab4e208fdce348e24d1060064e93d7645daafd56d39c"
        },
        {
          "role": "projector",
          "bytes": 991552256,
          "digest": "sha256:4cb21b935cd7e79daed76f3154e82f2f160ad7a9d8d22cb5f14c7b93d5fb38ba"
        },
        {
          "role": "draft",
          "bytes": 98653280,
          "digest": "sha256:05612e54110f8f68bade01dfcc546cdc6914d11dde0b650a65f263f0f87bbbd2"
        }
      ]
    },
    "variants": {},
    "runTag": "gemma4:e4b-it-q4_K_M"
  },
  {
    "name": "gpt-oss 20B",
    "tag": "gpt-oss:20b",
    "publisher": "OpenAI",
    "category": "reason",
    "description": "推理、工具调用",
    "parameters": "21B 总计 / 3.6B 活跃",
    "publisherCard": "https://huggingface.co/openai/gpt-oss-20b",
    "publisherRevision": "6cee5e81ee83917806bbde320786a8fb61efebee",
    "source": "https://ollama.com/library/gpt-oss:20b",
    "download": "https://ollama.com/library/gpt-oss:20b",
    "license": "Apache-2.0",
    "licenseSource": "https://huggingface.co/openai/gpt-oss-20b/blob/6cee5e81ee83917806bbde320786a8fb61efebee/LICENSE",
    "commercial": "permissive",
    "checked": "2026-12-05",
    "verification": "publisher-and-registry-reviewed",
    "format": "GGUF · MXFP4",
    "sizeGB": 13.793422816,
    "downloadBytes": 13793422816,
    "artifact": {
      "href": "https://registry.ollama.ai/v2/library/gpt-oss/manifests/20b",
      "sha256": "f38aa0c53da5f8c49d08c43a99df24ff53167fe68e24664a7777288e7656fdfe",
      "registryParameters": "20.9B",
      "minVersion": "0.30.0",
      "layers": [
        {
          "role": "model",
          "bytes": 13793422816,
          "digest": "sha256:8ecb5d4ad6172c63f9cbf1a07a04e525985a8a11a6e516da02b674c4010de716"
        }
      ]
    },
    "variants": {}
  },
  {
    "name": "Qwen3.8 27B",
    "tag": "qwen3.8:27b",
    "publisher": "Alibaba",
    "category": "vision",
    "description": "专业任务、编码与多模态",
    "parameters": "27B（型号）",
    "publisherCard": "https://huggingface.co/Qwen/Qwen3.8-27B",
    "publisherRevision": "37561816e66b5b9153b1b64c10968c18c1e6f4a0",
    "source": "https://ollama.com/library/qwen3.8:27b",
    "download": "https://ollama.com/library/qwen3.8:27b-q4_K_M",
    "license": "Apache-2.0",
    "licenseSource": "https://huggingface.co/Qwen/Qwen3.8-27B/blob/37561816e66b5b9153b1b64c10968c18c1e6f4a0/LICENSE",
    "commercial": "permissive",
    "checked": "2026-12-05",
    "verification": "publisher-and-registry-reviewed",
    "format": "GGUF · Q4_K_M + projector",
    "sizeGB": 17.74186048,
    "downloadBytes": 17741860480,
    "artifact": {
      "href": "https://registry.ollama.ai/v2/library/qwen3.8/manifests/27b-q4_K_M",
      "sha256": "25b843619e944cd0ae6069f94ff4e5e26a16e109ccbc0a66a0f05979ed70098e",
      "registryParameters": "27.3B",
      "minVersion": "0.32.12",
      "layers": [
        {
          "role": "projector",
          "bytes": 931146016,
          "digest": "sha256:ac3714bfdddeca31351f2752bf1a63f266f4df87c0b68c895e44945ca704448e"
        },
        {
          "role": "model",
          "bytes": 16810714464,
          "digest": "sha256:f5f1dd8920d417aac2718b0bda3403da274301efdd6760b4f0f4b864ff2ad57d"
        }
      ]
    },
    "variants": {},
    "runTag": "qwen3.8:27b-q4_K_M"
  },
  {
    "name": "Nomic Embed Text v1.5",
    "tag": "nomic-embed-text:v1.5",
    "publisher": "Nomic",
    "category": "embed",
    "description": "文档向量检索，不用于对话",
    "parameters": "137M",
    "publisherCard": "https://huggingface.co/nomic-ai/nomic-embed-text-v1.5",
    "publisherRevision": "e9b6763023c676ca8431644204f50c2b100d9aab",
    "source": "https://ollama.com/library/nomic-embed-text:v1.5",
    "download": "https://ollama.com/library/nomic-embed-text:v1.5",
    "license": "Apache-2.0",
    "licenseSource": "https://ollama.com/library/nomic-embed-text:v1.5/blobs/c71d239df917",
    "commercial": "permissive",
    "licenseNote": "向量模型。此发行版本配置 8192 token。",
    "contextTokens": 8192,
    "checked": "2026-12-05",
    "verification": "publisher-and-registry-reviewed",
    "format": "GGUF · F16",
    "sizeGB": 0.274290656,
    "downloadBytes": 274290656,
    "artifact": {
      "href": "https://registry.ollama.ai/v2/library/nomic-embed-text/manifests/v1.5",
      "sha256": "0a109f422b47e3a30ba2b10eca18548e944e8a23073ee3f3e947efcf3c45e59f",
      "registryParameters": "137M",
      "layers": [
        {
          "role": "model",
          "bytes": 274290656,
          "digest": "sha256:970aa74c0a90ef7482477cf803618e776e173c007bf957f635f1015bfcfef0e6"
        }
      ]
    },
    "variants": {}
  },
  {
    "name": "Qwen3 Embedding 0.6B",
    "tag": "qwen3-embedding:0.6b",
    "publisher": "Alibaba",
    "category": "embed",
    "description": "多语言检索、知识库，不用于对话",
    "parameters": "0.6B",
    "publisherCard": "https://huggingface.co/Qwen/Qwen3-Embedding-0.6B",
    "publisherRevision": "97b0c614be4d77ee51c0cef4e5f07c00f9eb65b3",
    "source": "https://ollama.com/library/qwen3-embedding:0.6b",
    "download": "https://ollama.com/library/qwen3-embedding:0.6b",
    "license": "Apache-2.0",
    "licenseSource": "https://www.apache.org/licenses/LICENSE-2.0",
    "commercial": "permissive",
    "licenseNote": "向量模型，输出维度最高 1024。",
    "contextTokens": 32768,
    "checked": "2026-12-05",
    "verification": "publisher-and-registry-reviewed",
    "format": "GGUF · Q8_0",
    "sizeGB": 0.639150592,
    "downloadBytes": 639150592,
    "artifact": {
      "href": "https://registry.ollama.ai/v2/library/qwen3-embedding/manifests/0.6b",
      "sha256": "ac6da0dfba84a81fdbfbaf330198c33cd77c4cdfc53e8bc50eb581914a15621d",
      "registryParameters": "595.78M",
      "layers": [
        {
          "role": "model",
          "bytes": 639150592,
          "digest": "sha256:06507c7b42688469c4e7298b0a1e16deff06caf291cf0a5b278c308249c3e439"
        }
      ]
    },
    "variants": {}
  }
];
