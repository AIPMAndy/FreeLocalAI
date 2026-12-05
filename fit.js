(function(root){
  function estimate(model, hardware) {
    const ram = Number(hardware.ram), vram = Number(hardware.vram), disk = Number(hardware.disk);
    const mode = hardware.mode;
    if (![ram,vram,disk].every(x=>Number.isFinite(x)&&x>=0) || ram<1 || !['unified','gpu','cpu'].includes(mode) || !['short','long'].includes(hardware.context)) throw Error('Invalid hardware inputs');
    const sizeGiB = model.sizeGB*1e9/2**30;
    // An intentionally conservative planning heuristic, not an architecture-specific KV-cache calculator.
    const overhead = model.category==='embed'?1:hardware.context==='long'?5:2;
    const extra = model.category==='vision'?1:0;
    const required = Math.ceil((sizeGiB*1.15+overhead+extra)*10)/10;
    const systemReserve = Math.max(4,ram*.2);
    const cpuBudget = Math.max(0,ram-systemReserve);
    const gpuBudget = Math.max(0,vram-1);
    const budget = mode==='gpu'?gpuBudget:cpuBudget;
    const diskRequired = Math.ceil(model.sizeGB*1.2*10)/10;
    let status, route;
    if (disk<diskRequired) {status='no';route='硬盘空间不足';}
    else if (required<=budget*.85) {status='yes';route=mode==='cpu'?'CPU：内存估算充足，速度未知':mode==='gpu'?'独显：显存估算充足':'统一内存：估算充足';}
    else if (required<=budget) {status='maybe';route='余量较少，降低上下文后实测';}
    else if (mode==='gpu' && required<=cpuBudget) {status='maybe';route='显存不足；若后端支持，可尝试 CPU / 混合卸载';}
    else {status='no';route='按当前配置估算不足';}
    return {status,route,required,budget,diskRequired};
  }
  function command(model) {return `ollama ${model.category==='embed'?'pull':'run'} ${model.tag}`;}
  function filter(models,hardware,options={}) {
    const query=String(options.query||'').trim().toLowerCase();
    return models.map(model=>({...model,...estimate(model,hardware)})).filter(m=>
      (!options.category||options.category==='all'||m.category===options.category)&&
      (!query||[m.name,m.tag,m.publisher,m.description,m.license].join(' ').toLowerCase().includes(query))&&
      (!options.onlyFit||m.status!=='no')).sort((a,b)=>a.sizeGB-b.sizeGB);
  }
  const api={estimate,command,filter};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.FreeLocalAI=api;
})(globalThis);
