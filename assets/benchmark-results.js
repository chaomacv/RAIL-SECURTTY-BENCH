/* Completed paired evaluations. Dataset scores remain in model-comparison.js. */
window.RAILMIND_BENCHMARK_RESULTS = function ({t, esc}) {
  const report = window.RAILMIND_MODEL_COMPARISON;
  if (report?.status !== 'complete' || !Array.isArray(report.rows)) return '';
  const valid = r => Number.isFinite(r.base) && Number.isFinite(r.tuned) &&
    r.base >= 0 && r.base <= 100 && r.tuned >= 0 && r.tuned <= 100;
  if (!report.rows.length || !report.rows.every(valid)) return '';

  const lang = t('zh', 'en');
  const localized = value => typeof value === 'object' ? value[lang] : value;
  const model = key => typeof report.models[key] === 'string' ? report.models[key] : report.models[key].label;
  const number = value => value.toFixed(2);
  const change = r => {
    const delta = r.tuned - r.base;
    return `${delta > 0 ? '+' : delta < 0 ? '−' : ''}${number(Math.abs(delta))}`;
  };
  const changeClass = r => r.tuned > r.base ? 'gain' : r.tuned < r.base ? 'loss' : 'same';
  const tasks = {
    'Anomaly Detection Accuracy': ['异常判别', 'Anomaly detection'],
    'Defect Classification Accuracy': ['缺陷分类', 'Defect classification'],
    'Defect Localization Accuracy': ['缺陷定位问答', 'Defect localization QA'],
    'Defect Description Accuracy': ['缺陷描述', 'Defect description'],
    'Defect Analysis Accuracy': ['缺陷分析', 'Defect analysis'],
    'Object Classification Accuracy': ['物体分类', 'Object classification'],
    'Object Analysis Accuracy': ['物体分析', 'Object analysis']
  };
  const metricLabel = metric => metric === 'Mean task Accuracy'
    ? t('七项任务平均准确率', 'Mean accuracy across seven tasks')
    : metric === 'CircularEval Accuracy'
      ? 'CircularEval · Accuracy' : metric;
  const columns = [t('基模', 'Base'), t('微调后', 'After SFT'), t('变化 / 百分点', 'Change / pp')];
  const scores = r => `<td data-label="${columns[0]}">${number(r.base)}<span class="bench-unit">%</span></td><td data-label="${columns[1]}"><strong>${number(r.tuned)}<span class="bench-unit">%</span></strong></td><td class="${changeClass(r)}" data-label="${columns[2]}">${change(r)}</td>`;
  const table = (rows, caption, taskMode = false) => `<div class="bench-table-wrap"><table class="bench-score-table"><caption class="bench-sr-only">${caption}</caption><thead><tr><th scope="col">${taskMode ? t('MMAD 任务 · Accuracy', 'MMAD task · Accuracy') : t('基准 / 评测划分', 'Benchmark / split')}</th>${columns.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr data-benchmark="${esc(r.benchmark)}" data-metric="${esc(r.metric)}"><th scope="row">${taskMode ? `<span class="bench-row-title">${t(...tasks[r.metric])}</span>` : `<span class="bench-row-title">${esc(r.name)} <span class="bench-split">${esc(r.split)}</span></span><small>${esc(metricLabel(r.metric))}</small>`}</th>${scores(r)}</tr>`).join('')}</tbody></table></div>`;
  const primary = report.rows.filter(r => r.primary !== false);
  const mmmu = primary.find(r => r.name === 'MMMU');
  const industrial = report.rows.filter(r => r.name === 'MMAD' && r.primary === false);
  const pope = report.rows.filter(r => r.name === 'POPE');
  const exact = report.rows.filter(r => r.name === 'MMMU' && r.primary === false);
  const protocols = [...new Map(report.rows.map(r => [r.name, r])).values()];
  const shared = report.shared_localization;
  const detector = shared?.metrics && ['AP', 'AP50', 'AP75', 'AP_small'].every(key =>
    Number.isFinite(shared.metrics[key]) && shared.metrics[key] >= 0 && shared.metrics[key] <= 1);
  const finish = report.evaluation_completed_at?.slice(0, 10) || '';

  return `<section class="bench-results" id="model-comparison" aria-labelledby="bench-results-title">
    <header class="bench-results-header">
      <div><span class="field-label">BASE MODEL → DOMAIN SFT</span><h3 id="bench-results-title">${t('微调前后，逐项看变化。', 'Before and after SFT, task by task.')}</h3></div>
      ${finish ? `<span class="bench-finished">${t('评测完成', 'Completed')} <time datetime="${esc(finish)}">${esc(finish)}</time></span>` : ''}
    </header>
    <p class="bench-lead">${t('固定图像、问题与生成设置，对比 Qwen3-VL-8B-Instruct 和铁路领域 SFT 模型。下表均为指定划分的完整评测，未抽样；百分比越高越好。', 'Identical images, questions and generation settings compare Qwen3-VL-8B-Instruct with its railway SFT model. Every listed split was evaluated in full, without subsampling. Higher percentages are better.')}</p>
    <div class="bench-models"><div><span>01 / ${t('微调前', 'BEFORE')}</span><strong>${esc(model('base'))}</strong></div><div><span>02 / ${t('铁路领域微调后', 'AFTER DOMAIN SFT')}</span><strong>${esc(model('tuned'))}</strong></div></div>
    ${table(primary, t('微调前后主要能力对比，分数单位为百分比，变化单位为百分点', 'Primary paired results: scores in percent, changes in percentage points'))}
    <p class="bench-table-note">${t('变化 = 微调后 − 基模，单位为百分点。不同基准的分数分别解读，不汇成一个总分。此处 SFT-957 与上方论文分类表中的 RailMind-8B 分别标识。', 'Change = after SFT − base, in percentage points. Scores are interpreted within each benchmark, without a combined total. SFT-957 is identified separately from RailMind-8B in the paper classification table above.')}</p>
    ${mmmu ? `<aside class="bench-finding"><div class="bench-finding-value">${change(mmmu)}<span>${t('百分点', 'pp')}</span></div><div><h4>${t('MMMU 官方准确率下降，需要单独关注。', 'The MMMU accuracy drop needs attention.')}</h4><p>${t('52.00% → 33.11%，主指标采用官方选项与开放问答解析。本次生成记录中存在未形成最终答案和达到输出长度上限的情况，均按既定规则计分；该变化也受到回答形式的影响，不能直接等同于知识能力损失。', '52.00% → 33.11%, using the official multiple-choice and open-response parser. The generation run includes empty final answers and output-limit cases, scored under the fixed rules. Response format also affects this result; the drop alone does not establish a loss of knowledge.')}</p></div></aside>` : ''}
    <section class="bench-subsection" aria-labelledby="bench-mmad-title"><div class="bench-section-heading"><span class="field-label">MMAD / INDUSTRIAL ANOMALY UNDERSTANDING</span><h4 id="bench-mmad-title">${t('平均分之外，拆开看七项能力。', 'Beyond the average: seven task scores.')}</h4><p>${t('采用 Standard 1-shot：每个问题配一张固定正常参考图，不额外注入铁路领域知识。异常判别与定位问答有所提升，缺陷描述、分析等分项有所下降。', 'Standard 1-shot supplies one fixed normal reference per query, without extra railway knowledge. Anomaly detection and localization QA improve, while defect description, analysis and other task scores decrease.')}</p></div>${table(industrial, t('MMAD 七项任务微调前后准确率', 'MMAD accuracy across seven tasks before and after SFT'), true)}<p class="bench-table-note">${t('主表的 MMAD 分数为七项任务准确率的平均值。定位问答检验区域判断，与下方边界框 AP 分开报告。', 'The main MMAD score averages the seven task accuracies. Localization QA evaluates region judgments and is reported separately from bounding-box AP below.')}</p></section>
    <details class="bench-details"><summary><span>${t('POPE · 三种采样的完整指标', 'POPE · full metrics for three sampling settings')}</span><span class="bench-details-plus" aria-hidden="true">+</span></summary><div>${table(pope, t('POPE 按 random、popular、adversarial 分别报告 Accuracy、Precision、Recall 和 F1', 'POPE Accuracy, Precision, Recall and F1 for random, popular and adversarial sampling'))}</div></details>
    <details class="bench-details"><summary><span>${t('MMMU · 另一评分器的对照结果', 'MMMU · alternative scorer comparison')}</span><span class="bench-details-plus" aria-hidden="true">+</span></summary><div><p class="bench-detail-note">${t('以下为同一 validation 划分的 VLMEvalKit 精确匹配结果。其解析规则与官方评分不同，作为评分敏感性对照保留，不替代主表官方准确率。', 'These are VLMEvalKit exact-match results on the same validation split. Parsing differs from the official scorer; they are retained as a scoring-sensitivity comparison and do not replace the official accuracy above.')}</p>${table(exact, t('MMMU 工具包精确匹配对照，独立于官方指标', 'MMMU toolkit exact-match comparison, separate from the official metric'))}</div></details>
    ${detector ? `<section class="bench-detector" aria-labelledby="bench-detector-title"><span class="field-label">GROUNDING DINO / RAILWAY LOCALIZATION</span><h4 id="bench-detector-title">${t('定位性能，按 COCO 框评分协议报告。', 'Localization, scored with the COCO box protocol.')}</h4><p>${t('在铁路测试划分上评估共用的 Grounding DINO 检测器。两种 Qwen 使用同一检测权重，因此这里给出独立检测成绩，不归为 Qwen 微调前后的增益。', 'The shared Grounding DINO detector is evaluated on the railway test split. Both Qwen variants use the same detector weights, so these are independent detection scores, not Qwen fine-tuning gains.')}</p><div class="bench-detector-values">${[['AP', 'AP@[.50:.95]'], ['AP50', 'AP50'], ['AP75', 'AP75'], ['AP_small', 'AP Small']].map(([key, label]) => `<div><span>${label}</span><strong>${number(shared.metrics[key] * 100)}<small>%</small></strong></div>`).join('')}</div><p class="bench-detector-note">${t('IoU 0.50:0.05:0.95 · maxDets 100；推理沿用部署配置：置信阈值 0.35、NMS 0.5、最多 50 个预测，统一输入 13 类标签。数据来自铁路测试划分，未在 COCO 2017 上测试。', 'IoU 0.50:0.05:0.95 · maxDets 100. Deployed inference: score threshold 0.35, NMS 0.5, up to 50 predictions, all 13 labels supplied together. The data is the railway test split, not COCO 2017.')}</p></section>` : ''}
    <details class="bench-details bench-methods"><summary><span>${t('评测设置、评分协议与官方来源', 'Evaluation settings, scoring and official sources')}</span><span class="bench-details-plus" aria-hidden="true">+</span></summary><div><p class="bench-detail-note">${t('两模型使用相同输入与处理器；BF16、SDPA、贪心解码，最大输出 8192 tokens。固定数据和评分版本，保留原始响应；无效答案计入对应评分。', 'Both models share inputs and processor, BF16, SDPA, greedy decoding, and a maximum of 8192 output tokens. Dataset and scorer versions are fixed; raw responses are retained and invalid answers remain in the scores.')}</p><dl class="bench-protocol-list">${protocols.map(r => `<div><dt><a href="${esc(r.source)}" target="_blank" rel="noopener noreferrer">${esc(r.name)} <span aria-hidden="true">↗</span></a></dt><dd>${esc(localized(r.protocol))}</dd></div>`).join('')}</dl></div></details>
  </section>`;
};
