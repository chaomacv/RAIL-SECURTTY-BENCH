/* Native, responsive RailMind architecture. Labels share the page's language state. */
(() => {
let layoutObserver;
function connectTraining(){
  const grid=document.querySelector('.rail-arch-training');
  if(!grid)return;
  const draw=()=>{
    if(!grid.isConnected)return;
    const bounds=grid.getBoundingClientRect(),paths=grid.querySelector('[data-arch-paths]');
    const node=name=>{const r=grid.querySelector('[data-arch-node="'+name+'"]').getBoundingClientRect();return {left:r.left-bounds.left,right:r.right-bounds.left,top:r.top-bounds.top,bottom:r.bottom-bounds.top,x:r.left-bounds.left+r.width/2,y:r.top-bounds.top+r.height/2};};
    grid.querySelector('svg.rail-arch-wires').setAttribute('viewBox',`0 0 ${bounds.width} ${bounds.height}`);
    paths.innerHTML=[['data','text',true],['data','boxes',true],['text','vlm',false],['boxes','detector',false]].map(([from,to,branch])=>{
      const a=node(from),b=node(to);let d;
      if(a.right<b.left-5){const middle=(a.right+b.left)/2;d=`M ${a.right} ${a.y} H ${middle} V ${b.y} H ${b.left-3}`;}
      else {const middle=(a.bottom+b.top)/2;d=`M ${a.x} ${a.bottom} V ${middle} H ${b.x} V ${b.top-3}`;}
      return `<path class="${branch?'rail-arch-branch':''}" d="${d}" marker-end="url(#rail-arch-arrow)"></path>`;
    }).join('');
  };
  layoutObserver?.disconnect();
  draw();
  layoutObserver=new ResizeObserver(draw);
  layoutObserver.observe(grid);
  document.fonts?.ready.then(draw);
}
window.RAILMIND_TRAINING_ARCHITECTURE=function(ctx){
  const {t,url,icon,scenes}=ctx;
  const thumbnail=(file,alt)=>`<img src="${url('assets/scene-originals/'+file+'.webp')}" alt="${alt}" width="1600" height="1200">`;
  const targetSketch=label=>`<svg class="rail-arch-box-sketch" viewBox="0 0 240 94" role="img" aria-label="${label}"><path class="arch-barrier-panel" d="M12 16h216v62H12z"/><path class="arch-panel-seams" d="M12 36h216M12 57h216"/><path class="arch-post" d="M55 10v74M119 10v74M183 10v74"/><path class="arch-rust" d="M117 28v35"/><rect class="arch-visible-box" x="109" y="21" width="20" height="51"/><path class="arch-floor" d="M7 85h226"/></svg>`;
  const steps=[
    {kind:'image',name:t('巡检图像','Inspection image'),detail:t('真实铁路场景','A railway scene')},
    {kind:'semantic',name:t('多模态模型','Multimodal model'),detail:'RailMind · Qwen3-VL'},
    {kind:'description',name:t('异常文本描述','Anomaly description'),detail:t('立柱表面可见红褐色锈斑。','Reddish-brown rust marks are visible on the post.')},
    {kind:'detector',name:t('检测模型','Detection model'),detail:'Grounding DINO'},
    {kind:'output',name:t('边界框定位','Bounding-box localization'),detail:t('异常类别与空间位置','Anomaly class and location')}
  ];
  requestAnimationFrame(connectTraining);
  return `<div class="rail-architecture" aria-label="${t('RailMind 训练与推理架构图','RailMind training and inference architecture')}">
    <div class="rail-arch-header"><div><span class="rail-arch-brand">${icon('grid')} RailMind</span><h3>${t('从领域数据，到理解与定位。','From domain data to understanding and localization.')}</h3></div><p>${t('训练时分别学习，推理时协同工作。','Learn separately during training. Work together at inference.')}</p></div>
    <div class="rail-arch-stage-heading"><h4>${t('训练阶段','Training')}</h4><span>${t('领域数据引擎 · 两路监督 · 两类模型','Domain data engine · Two supervision paths · Two models')}</span></div>
    <div class="rail-arch-column-heads" aria-hidden="true"><span>${t('领域数据引擎','Domain-aware data engine')}</span><span>${t('细粒度监督','Fine-grained supervision')}</span><span>${t('领域模型训练','Domain model training')}</span></div>
    <div class="rail-arch-training">
      <svg class="rail-arch-wires" aria-hidden="true" preserveAspectRatio="none"><defs><marker id="rail-arch-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6"/></marker></defs><g data-arch-paths></g></svg>
      <article class="rail-arch-node rail-arch-data" data-arch-node="data">
        <div class="rail-arch-node-title">${icon('grid')}<h5>${t('真实巡检图像','Real inspection images')}</h5></div>
        <div class="rail-arch-photo-pair">${thumbnail('catenary-pole-1',t('接触网支柱巡检图像','Catenary-pole inspection image'))}${thumbnail('noise-barrier-2',t('声屏障巡检图像','Noise-barrier inspection image'))}</div>
        <div class="rail-arch-scenes">${scenes.map(s=>`<span>${s[2]()}</span>`).join('')}</div>
        <div class="rail-arch-data-input"><span class="rail-arch-small-icon">${icon('code')}</span><div><strong>${t('生成式图像增广','Generative image augmentation')}</strong><p>${t('背景图 + 提示词 + 目标参考','Background + prompt + visual reference')}</p></div></div>
        <div class="rail-arch-data-input"><span class="rail-arch-small-icon">${icon('chat')}</span><div><strong>${t('铁路领域知识','Railway domain knowledge')}</strong><p>${t('场景、缺陷类别与可见证据','Scenes, defect classes and visible evidence')}</p></div></div>
        <p class="rail-arch-source-note">${t('图像分别进入文本监督与人工框标注两条路径。','Images enter the textual-supervision and manual box-annotation paths.')}</p>
      </article>
      <article class="rail-arch-node rail-arch-supervision" data-arch-node="text">
        <span class="rail-arch-path-label">${t('文本监督','Textual supervision')}</span>
        <div class="rail-arch-node-title">${icon('chat')}<h5>${t('通用 MLLM 教师','General-purpose MLLM teacher')}</h5></div><span class="rail-arch-model-name">Gemini-2.5-pro</span>
        <div class="rail-arch-teacher-output"><span>${t('场景理解','Scene understanding')}</span><span>${t('异常分析与可见证据','Anomaly analysis and visible evidence')}</span><span>${t('最终类别与答案','Final categories and answers')}</span></div>
      </article>
      <article class="rail-arch-node rail-arch-trained-model" data-arch-node="vlm">
        <span class="rail-arch-path-label">${t('推理与答案监督','Analysis and answer supervision')}</span><div class="rail-arch-model-symbol" aria-hidden="true">${icon('chat')}</div><h5>${t('多模态模型','Multimodal model')}</h5><span class="rail-arch-model-name">Qwen3-VL</span><p>${t('学习铁路场景、异常语义与分析方式。','Learn railway scenes, anomaly semantics and analysis.')}</p><div class="rail-arch-training-tag">${t('SFT · 可选 RL','SFT · Optional RL')}</div>
      </article>
      <article class="rail-arch-node rail-arch-boxes" data-arch-node="boxes">
        <span class="rail-arch-path-label">${t('空间监督','Spatial supervision')}</span><div class="rail-arch-node-title">${icon('check')}<h5>${t('人工框标注','Manual box annotation')}</h5></div>
        ${targetSketch(t('声屏障立柱与局部异常框的标注示意','Schematic annotation of a noise-barrier post and local anomaly box'))}
        <div class="rail-arch-annotation-fields"><span>${t('缺陷类别','Defect class')}</span><span>${t('实例框','Instance box')}</span><span>${t('原图坐标','Original-image coordinates')}</span></div>
      </article>
      <article class="rail-arch-node rail-arch-trained-model" data-arch-node="detector">
        <span class="rail-arch-path-label">${t('细粒度感知训练','Fine-grained perception training')}</span><div class="rail-arch-model-symbol" aria-hidden="true">${icon('grid')}</div><h5>${t('检测模型','Detection model')}</h5><span class="rail-arch-model-name">Grounding DINO</span><p>${t('学习异常区域的空间位置与边界。','Learn anomaly locations and spatial boundaries.')}</p><div class="rail-arch-training-tag">${t('独立检测训练','Separate detector training')}</div>
      </article>
    </div>
    <div class="rail-arch-inference">
      <div class="rail-arch-stage-heading"><h4>${t('推理阶段','Inference')}</h4><span>${t('先描述异常，再按文本定位。','Describe the anomaly, then localize it from text.')}</span></div>
      <ol class="rail-arch-inference-flow">${steps.map(s=>`<li class="rail-arch-step rail-arch-step-${s.kind}"><strong>${s.name}</strong>${s.kind==='image'?thumbnail('noise-barrier-3',t('待分析的声屏障图像','Noise-barrier image to analyze')):s.kind==='output'?targetSketch(t('依据异常文本定位立柱的输出示意','Schematic localization of a post from its anomaly description')):s.kind==='description'?`<p class="rail-arch-description">${s.detail}</p>`:`<div class="rail-arch-inference-icon" aria-hidden="true">${icon(s.kind==='semantic'?'chat':'grid')}</div>`}${s.kind!=='description'?`<span>${s.detail}</span>`:''}</li>`).join('')}</ol>
      <p class="rail-arch-inference-note">${t('模型生成的异常类别与描述，作为检测模型的文本提示；定位框与原图坐标共同组成结果。','Predicted anomaly categories and descriptions prompt the detector. Bounding boxes and original-image coordinates form the localization result.')}</p>
    </div>
  </div>`;
};
})();
