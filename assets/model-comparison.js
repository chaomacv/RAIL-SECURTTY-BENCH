/* Completed full-split paired evaluation; percentages and percentage-point changes. */
window.RAILMIND_MODEL_COMPARISON = {
  "schema_version": 1,
  "status": "complete",
  "models": {
    "base": "Qwen3-VL-8B-Instruct",
    "tuned": "RailMind SFT-957"
  },
  "rows": [
    {
      "benchmark": "MMBench_DEV_EN_V11:dev",
      "name": "MMBench v1.1 (EN)",
      "split": "dev",
      "source": "https://github.com/open-compass/MMBench",
      "metric": "CircularEval Accuracy",
      "base": 84.05572755417957,
      "tuned": 83.74613003095975,
      "delta_pp": -0.30959752321982137,
      "higher_is_better": true,
      "primary": true,
      "protocol": {
        "zh": "v1.1 英文开发集，完整 CircularEval 轮次；采用固定版本 Qwen3-VL 适配器的“只输出选项字母”提示；VLMEvalKit exact_matching；共享处理器、BF16、SDPA、贪心解码，最大输出 8192 tokens。",
        "en": "Full v1.1 English dev split with every CircularEval rotation; the pinned Qwen3-VL adapter requires option-letter-only output; VLMEvalKit exact_matching; shared processor, BF16, SDPA, greedy decoding, max 8192 output tokens."
      }
    },
    {
      "benchmark": "MMMU_DEV_VAL:validation",
      "name": "MMMU",
      "split": "validation",
      "source": "https://github.com/MMMU-Benchmark/MMMU",
      "metric": "Accuracy",
      "base": 52.0,
      "tuned": 33.111111111111114,
      "delta_pp": -18.888888888888886,
      "higher_is_better": true,
      "primary": true,
      "protocol": {
        "zh": "完整 validation 划分；主指标使用 MMMU 官方选项与开放问答解析评分，额外保留 VLMEvalKit exact_matching 对照。两模型使用相同输入、处理器与生成设置。",
        "en": "Full validation split; primary Accuracy uses the official MMMU multiple-choice and open-response parser/scorer. VLMEvalKit exact_matching is retained separately. Both models use identical inputs, processor and generation settings."
      }
    },
    {
      "benchmark": "MMMU_DEV_VAL:validation",
      "name": "MMMU",
      "split": "validation",
      "source": "https://github.com/MMMU-Benchmark/MMMU",
      "metric": "VLMEvalKit exact-match Accuracy",
      "base": 19.77777777777778,
      "tuned": 40.88888888888889,
      "delta_pp": 21.111111111111114,
      "higher_is_better": true,
      "primary": false,
      "protocol": {
        "zh": "完整 validation 划分；主指标使用 MMMU 官方选项与开放问答解析评分，额外保留 VLMEvalKit exact_matching 对照。两模型使用相同输入、处理器与生成设置。",
        "en": "Full validation split; primary Accuracy uses the official MMMU multiple-choice and open-response parser/scorer. VLMEvalKit exact_matching is retained separately. Both models use identical inputs, processor and generation settings."
      }
    },
    {
      "benchmark": "MMMU_Pro_10c:none",
      "name": "MMMU-Pro",
      "split": "test / 10 options",
      "source": "https://github.com/MMMU-Benchmark/MMMU",
      "metric": "Accuracy",
      "base": 40.05780346820809,
      "tuned": 39.47976878612717,
      "delta_pp": -0.5780346820809257,
      "higher_is_better": true,
      "primary": true,
      "protocol": {
        "zh": "固定完整划分；VLMEvalKit exact_matching；共享基模处理器；BF16、SDPA、贪心解码，最大输出 8192 tokens；原始响应与无效答案均保留。",
        "en": "Fixed full split; VLMEvalKit exact_matching; shared base processor; BF16, SDPA, greedy decoding, max 8192 output tokens; raw and invalid responses retained."
      }
    },
    {
      "benchmark": "POPE:random",
      "name": "POPE",
      "split": "random",
      "source": "https://github.com/RUCAIBox/POPE",
      "metric": "Accuracy",
      "base": 90.8,
      "tuned": 90.9,
      "delta_pp": 0.10000000000000853,
      "higher_is_better": true,
      "primary": false,
      "protocol": {
        "zh": "固定完整划分；VLMEvalKit exact_matching；共享基模处理器；BF16、SDPA、贪心解码，最大输出 8192 tokens；原始响应与无效答案均保留。",
        "en": "Fixed full split; VLMEvalKit exact_matching; shared base processor; BF16, SDPA, greedy decoding, max 8192 output tokens; raw and invalid responses retained."
      }
    },
    {
      "benchmark": "POPE:random",
      "name": "POPE",
      "split": "random",
      "source": "https://github.com/RUCAIBox/POPE",
      "metric": "Precision",
      "base": 97.07692307692307,
      "tuned": 96.58314350797266,
      "delta_pp": -0.4937795689504014,
      "higher_is_better": true,
      "primary": false,
      "protocol": {
        "zh": "固定完整划分；VLMEvalKit exact_matching；共享基模处理器；BF16、SDPA、贪心解码，最大输出 8192 tokens；原始响应与无效答案均保留。",
        "en": "Fixed full split; VLMEvalKit exact_matching; shared base processor; BF16, SDPA, greedy decoding, max 8192 output tokens; raw and invalid responses retained."
      }
    },
    {
      "benchmark": "POPE:random",
      "name": "POPE",
      "split": "random",
      "source": "https://github.com/RUCAIBox/POPE",
      "metric": "Recall",
      "base": 84.13333333333334,
      "tuned": 84.8,
      "delta_pp": 0.6666666666666572,
      "higher_is_better": true,
      "primary": false,
      "protocol": {
        "zh": "固定完整划分；VLMEvalKit exact_matching；共享基模处理器；BF16、SDPA、贪心解码，最大输出 8192 tokens；原始响应与无效答案均保留。",
        "en": "Fixed full split; VLMEvalKit exact_matching; shared base processor; BF16, SDPA, greedy decoding, max 8192 output tokens; raw and invalid responses retained."
      }
    },
    {
      "benchmark": "POPE:random",
      "name": "POPE",
      "split": "random",
      "source": "https://github.com/RUCAIBox/POPE",
      "metric": "F1",
      "base": 90.14285714285715,
      "tuned": 90.30883919062832,
      "delta_pp": 0.1659820477711662,
      "higher_is_better": true,
      "primary": true,
      "protocol": {
        "zh": "固定完整划分；VLMEvalKit exact_matching；共享基模处理器；BF16、SDPA、贪心解码，最大输出 8192 tokens；原始响应与无效答案均保留。",
        "en": "Fixed full split; VLMEvalKit exact_matching; shared base processor; BF16, SDPA, greedy decoding, max 8192 output tokens; raw and invalid responses retained."
      }
    },
    {
      "benchmark": "POPE:popular",
      "name": "POPE",
      "split": "popular",
      "source": "https://github.com/RUCAIBox/POPE",
      "metric": "Accuracy",
      "base": 88.26666666666667,
      "tuned": 88.8,
      "delta_pp": 0.5333333333333314,
      "higher_is_better": true,
      "primary": false,
      "protocol": {
        "zh": "固定完整划分；VLMEvalKit exact_matching；共享基模处理器；BF16、SDPA、贪心解码，最大输出 8192 tokens；原始响应与无效答案均保留。",
        "en": "Fixed full split; VLMEvalKit exact_matching; shared base processor; BF16, SDPA, greedy decoding, max 8192 output tokens; raw and invalid responses retained."
      }
    },
    {
      "benchmark": "POPE:popular",
      "name": "POPE",
      "split": "popular",
      "source": "https://github.com/RUCAIBox/POPE",
      "metric": "Precision",
      "base": 91.71511627906976,
      "tuned": 92.17391304347827,
      "delta_pp": 0.45879676440850403,
      "higher_is_better": true,
      "primary": false,
      "protocol": {
        "zh": "固定完整划分；VLMEvalKit exact_matching；共享基模处理器；BF16、SDPA、贪心解码，最大输出 8192 tokens；原始响应与无效答案均保留。",
        "en": "Fixed full split; VLMEvalKit exact_matching; shared base processor; BF16, SDPA, greedy decoding, max 8192 output tokens; raw and invalid responses retained."
      }
    },
    {
      "benchmark": "POPE:popular",
      "name": "POPE",
      "split": "popular",
      "source": "https://github.com/RUCAIBox/POPE",
      "metric": "Recall",
      "base": 84.13333333333334,
      "tuned": 84.8,
      "delta_pp": 0.6666666666666572,
      "higher_is_better": true,
      "primary": false,
      "protocol": {
        "zh": "固定完整划分；VLMEvalKit exact_matching；共享基模处理器；BF16、SDPA、贪心解码，最大输出 8192 tokens；原始响应与无效答案均保留。",
        "en": "Fixed full split; VLMEvalKit exact_matching; shared base processor; BF16, SDPA, greedy decoding, max 8192 output tokens; raw and invalid responses retained."
      }
    },
    {
      "benchmark": "POPE:popular",
      "name": "POPE",
      "split": "popular",
      "source": "https://github.com/RUCAIBox/POPE",
      "metric": "F1",
      "base": 87.76077885952712,
      "tuned": 88.33333333333334,
      "delta_pp": 0.5725544738062212,
      "higher_is_better": true,
      "primary": true,
      "protocol": {
        "zh": "固定完整划分；VLMEvalKit exact_matching；共享基模处理器；BF16、SDPA、贪心解码，最大输出 8192 tokens；原始响应与无效答案均保留。",
        "en": "Fixed full split; VLMEvalKit exact_matching; shared base processor; BF16, SDPA, greedy decoding, max 8192 output tokens; raw and invalid responses retained."
      }
    },
    {
      "benchmark": "POPE:adversarial",
      "name": "POPE",
      "split": "adversarial",
      "source": "https://github.com/RUCAIBox/POPE",
      "metric": "Accuracy",
      "base": 86.8,
      "tuned": 86.93333333333332,
      "delta_pp": 0.13333333333332575,
      "higher_is_better": true,
      "primary": false,
      "protocol": {
        "zh": "固定完整划分；VLMEvalKit exact_matching；共享基模处理器；BF16、SDPA、贪心解码，最大输出 8192 tokens；原始响应与无效答案均保留。",
        "en": "Fixed full split; VLMEvalKit exact_matching; shared base processor; BF16, SDPA, greedy decoding, max 8192 output tokens; raw and invalid responses retained."
      }
    },
    {
      "benchmark": "POPE:adversarial",
      "name": "POPE",
      "split": "adversarial",
      "source": "https://github.com/RUCAIBox/POPE",
      "metric": "Precision",
      "base": 88.87323943661973,
      "tuned": 88.57938718662952,
      "delta_pp": -0.2938522499902092,
      "higher_is_better": true,
      "primary": false,
      "protocol": {
        "zh": "固定完整划分；VLMEvalKit exact_matching；共享基模处理器；BF16、SDPA、贪心解码，最大输出 8192 tokens；原始响应与无效答案均保留。",
        "en": "Fixed full split; VLMEvalKit exact_matching; shared base processor; BF16, SDPA, greedy decoding, max 8192 output tokens; raw and invalid responses retained."
      }
    },
    {
      "benchmark": "POPE:adversarial",
      "name": "POPE",
      "split": "adversarial",
      "source": "https://github.com/RUCAIBox/POPE",
      "metric": "Recall",
      "base": 84.13333333333334,
      "tuned": 84.8,
      "delta_pp": 0.6666666666666572,
      "higher_is_better": true,
      "primary": false,
      "protocol": {
        "zh": "固定完整划分；VLMEvalKit exact_matching；共享基模处理器；BF16、SDPA、贪心解码，最大输出 8192 tokens；原始响应与无效答案均保留。",
        "en": "Fixed full split; VLMEvalKit exact_matching; shared base processor; BF16, SDPA, greedy decoding, max 8192 output tokens; raw and invalid responses retained."
      }
    },
    {
      "benchmark": "POPE:adversarial",
      "name": "POPE",
      "split": "adversarial",
      "source": "https://github.com/RUCAIBox/POPE",
      "metric": "F1",
      "base": 86.43835616438356,
      "tuned": 86.64850136239782,
      "delta_pp": 0.2101451980142599,
      "higher_is_better": true,
      "primary": true,
      "protocol": {
        "zh": "固定完整划分；VLMEvalKit exact_matching；共享基模处理器；BF16、SDPA、贪心解码，最大输出 8192 tokens；原始响应与无效答案均保留。",
        "en": "Fixed full split; VLMEvalKit exact_matching; shared base processor; BF16, SDPA, greedy decoding, max 8192 output tokens; raw and invalid responses retained."
      }
    },
    {
      "benchmark": "MMAD:standard-one-shot",
      "name": "MMAD",
      "split": "Standard 1-shot / full",
      "source": "https://github.com/jam-cc/MMAD",
      "metric": "Anomaly Detection Accuracy",
      "base": 72.37091906084576,
      "tuned": 74.84323938312257,
      "delta_pp": 2.4723203222768007,
      "higher_is_better": true,
      "primary": false,
      "protocol": {
        "zh": "完整问题集；每张查询图配一张固定正常参考图；无额外领域知识；按任务评分，无法提取的答案计为错误。",
        "en": "Full question set; one fixed normal reference per query; no extra domain knowledge; task-level scoring; unparseable answers count as incorrect."
      }
    },
    {
      "benchmark": "MMAD:standard-one-shot",
      "name": "MMAD",
      "split": "Standard 1-shot / full",
      "source": "https://github.com/jam-cc/MMAD",
      "metric": "Defect Classification Accuracy",
      "base": 63.11105996599653,
      "tuned": 62.14730720180092,
      "delta_pp": -0.9637527641956112,
      "higher_is_better": true,
      "primary": false,
      "protocol": {
        "zh": "完整问题集；每张查询图配一张固定正常参考图；无额外领域知识；按任务评分，无法提取的答案计为错误。",
        "en": "Full question set; one fixed normal reference per query; no extra domain knowledge; task-level scoring; unparseable answers count as incorrect."
      }
    },
    {
      "benchmark": "MMAD:standard-one-shot",
      "name": "MMAD",
      "split": "Standard 1-shot / full",
      "source": "https://github.com/jam-cc/MMAD",
      "metric": "Defect Localization Accuracy",
      "base": 61.03549786529294,
      "tuned": 62.91880365623025,
      "delta_pp": 1.8833057909373139,
      "higher_is_better": true,
      "primary": false,
      "protocol": {
        "zh": "完整问题集；每张查询图配一张固定正常参考图；无额外领域知识；按任务评分，无法提取的答案计为错误。",
        "en": "Full question set; one fixed normal reference per query; no extra domain knowledge; task-level scoring; unparseable answers count as incorrect."
      }
    },
    {
      "benchmark": "MMAD:standard-one-shot",
      "name": "MMAD",
      "split": "Standard 1-shot / full",
      "source": "https://github.com/jam-cc/MMAD",
      "metric": "Defect Description Accuracy",
      "base": 70.74026566285315,
      "tuned": 68.87053114967219,
      "delta_pp": -1.8697345131809584,
      "higher_is_better": true,
      "primary": false,
      "protocol": {
        "zh": "完整问题集；每张查询图配一张固定正常参考图；无额外领域知识；按任务评分，无法提取的答案计为错误。",
        "en": "Full question set; one fixed normal reference per query; no extra domain knowledge; task-level scoring; unparseable answers count as incorrect."
      }
    },
    {
      "benchmark": "MMAD:standard-one-shot",
      "name": "MMAD",
      "split": "Standard 1-shot / full",
      "source": "https://github.com/jam-cc/MMAD",
      "metric": "Defect Analysis Accuracy",
      "base": 80.89813842973984,
      "tuned": 79.23521375542322,
      "delta_pp": -1.6629246743166277,
      "higher_is_better": true,
      "primary": false,
      "protocol": {
        "zh": "完整问题集；每张查询图配一张固定正常参考图；无额外领域知识；按任务评分，无法提取的答案计为错误。",
        "en": "Full question set; one fixed normal reference per query; no extra domain knowledge; task-level scoring; unparseable answers count as incorrect."
      }
    },
    {
      "benchmark": "MMAD:standard-one-shot",
      "name": "MMAD",
      "split": "Standard 1-shot / full",
      "source": "https://github.com/jam-cc/MMAD",
      "metric": "Object Classification Accuracy",
      "base": 91.58973354165458,
      "tuned": 90.45762240087498,
      "delta_pp": -1.1321111407795996,
      "higher_is_better": true,
      "primary": false,
      "protocol": {
        "zh": "完整问题集；每张查询图配一张固定正常参考图；无额外领域知识；按任务评分，无法提取的答案计为错误。",
        "en": "Full question set; one fixed normal reference per query; no extra domain knowledge; task-level scoring; unparseable answers count as incorrect."
      }
    },
    {
      "benchmark": "MMAD:standard-one-shot",
      "name": "MMAD",
      "split": "Standard 1-shot / full",
      "source": "https://github.com/jam-cc/MMAD",
      "metric": "Object Analysis Accuracy",
      "base": 83.80036860289255,
      "tuned": 83.66346066796343,
      "delta_pp": -0.13690793492911268,
      "higher_is_better": true,
      "primary": false,
      "protocol": {
        "zh": "完整问题集；每张查询图配一张固定正常参考图；无额外领域知识；按任务评分，无法提取的答案计为错误。",
        "en": "Full question set; one fixed normal reference per query; no extra domain knowledge; task-level scoring; unparseable answers count as incorrect."
      }
    },
    {
      "benchmark": "MMAD:standard-one-shot",
      "name": "MMAD",
      "split": "Standard 1-shot / full",
      "source": "https://github.com/jam-cc/MMAD",
      "metric": "Mean task Accuracy",
      "base": 74.79228330418219,
      "tuned": 74.59088260215536,
      "delta_pp": -0.2014007020268309,
      "higher_is_better": true,
      "primary": true,
      "protocol": {
        "zh": "完整问题集；每张查询图配一张固定正常参考图；无额外领域知识；按任务评分，无法提取的答案计为错误。",
        "en": "Full question set; one fixed normal reference per query; no extra domain knowledge; task-level scoring; unparseable answers count as incorrect."
      }
    }
  ],
  "settings": {
    "seed": 42,
    "dtype": "BF16",
    "attention": "SDPA",
    "max_new_tokens": 8192,
    "image_pixels": [
      65536,
      1310720
    ]
  },
  "completed_at": "2026-12-03T06:35:26Z",
  "evaluation_completed_at": "2026-11-30T01:45:54Z",
  "shared_localization": {
    "status": "complete",
    "dataset": "Railway test split",
    "protocol": "COCO bbox AP, IoU .50:.05:.95, maxDets 100",
    "metrics": {
      "AP": 0.21433414882974772,
      "AP50": 0.4367129115860892,
      "AP75": 0.17665381580737347,
      "AP_small": 0.14207920792079207
    }
  }
};
