window.createStudio=function({icon,escapeHtml:esc,highlightHtml,announce}){
  const {items,parse,clean}=LabProjects;
  const byId=id=>items.find(x=>x.id===id);
  const palettes=['#cfc5ff','#abead4','#ffce72','#ffc1aa','#ffce72','#cfc5ff','#abead4','#ffc1aa','#abead4','#ffce72','#ffc1aa','#cfc5ff'];
  const key='html-lab-v1';
  let data={drafts:{},works:{},passed:{}};
  try{Object.assign(data,JSON.parse(localStorage.getItem(key)))}catch{}
  const persist=()=>{try{localStorage.setItem(key,JSON.stringify(data));return true}catch{return false}};
  function preview(p,s,standalone=false){
    const nonce=standalone && [5,10,11].includes(p.index)?Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join(''):'';
    const behavior=nonce?`<script nonce="${nonce}">(${bindPractice.toString()})(document,${p.index});</script>`:'';
    const doc=parse(s),music=p.id==='l05',title=doc.querySelector('title')?.textContent;
    const body=clean(doc);
    const motif=[4,null,2,1,null,5,null,7,6,null,6,7][p.index];
    const badge=motif==null?'':'<div class="stamp">'+LabArt.cover(motif)+'</div>';
    const edition=['SINGLE　/　01','ARTIST PASS','SOUND LAB','ABOUT ME','','STORY　/　01','PHOTO JOURNAL','NOW PLAYING','WEEKEND TOUR','WEEKLY PLAN','PHOTO CLUB','MUSIC QUIZ'][p.index];
    const styles=`
    *{box-sizing:border-box}html{height:100%;color:#201e33;font:16px/1.5 "Microsoft YaHei UI",sans-serif;overflow-wrap:anywhere}
    html{background:#f6f4ed}body{margin:auto;padding:min(5%,32px);max-width:720px;min-height:100%;background:${palettes[p.index]};display:flex;flex-direction:column;justify-content:safe center}
    .stamp{float:right;width:31%;margin:0 0 4px 5px}.stamp svg{width:100%;display:block}
    .edition{display:flex;justify-content:space-between;border-bottom:1px dashed;padding-bottom:8px;margin-bottom:14px;font:800 12px/1.2 Consolas,monospace;letter-spacing:.09em}
    .sheet{display:flow-root;border:2px solid;border-radius:16px;background:#fffdf5;padding:5%;box-shadow:4px 5px #201e33}
    h1,h2,p,ul,ol{margin:0 0 10px} h1,h2{line-height:1.25}p:last-child{margin:0}
    strong{background:#ffe070}a{color:#4b31c7}section{margin-top:16px;padding:12px;border:2px dashed;border-radius:12px;opacity:.45}section:target,section.reached{opacity:1;background:#99eece}
    img{display:block;width:100%;max-height:min(145px,46vh);object-fit:contain;margin:auto;text-align:center}audio{max-width:100%}
    table{border-spacing:0;width:100%;text-align:center}td,th{padding:8px;border:1px solid}th{background:#a793ff}
    input:not([type=radio]){border:1px solid;padding:7px;border-radius:6px;width:100%}button{margin-top:10px;padding:8px 20px;border:0;border-radius:7px;background:#4c3ed2;color:white}
    label{display:block;padding:5px 0;cursor:pointer}li::marker{color:#5641d6;font-weight:bold}li{padding:3px}
    .tab{margin-left:10px;align-self:flex-start;background:#201e33;color:white;border-radius:9px 9px 0 0;padding:3px 12px;font-size:14px}
    .out{display:block;font-size:14px;color:#4334ab;margin-top:8px}
    .gig{min-height:max(100%,min(80vw,575px));padding:0;display:grid;grid-template-columns:100%;grid-template-rows:auto 1fr auto auto;background:#ffca55;position:relative;isolation:isolate;overflow:visible;container-type:inline-size}
    .gig:before{content:'';position:absolute;inset:0;z-index:-1;opacity:.26;background:radial-gradient(#c78b35 1px,transparent 1.2px) 0 0/6px 6px;mask-image:linear-gradient(120deg,transparent 30%,black)}
    .strip{display:flex;align-items:center;justify-content:space-between;gap:8px;color:#201e33;font:900 clamp(10px,2.4cqw,15px)/1.1 Consolas,monospace;letter-spacing:.07em;padding:4% 5% 0}
    .strip b{border:2px solid;border-radius:25px;padding:5px 9px;background:#b9a4ff;transform:rotate(-4deg)}
    .print{position:relative;padding:5% 0 4% 5%;display:flex;align-items:center}
    .print article{width:48%;z-index:1}.gig h1{font-size:clamp(28px,13.7cqw,96px);font-weight:1000;line-height:1.02;max-width:2.35em;letter-spacing:-.05em;margin:0 0 4cqw;paint-order:stroke fill;-webkit-text-stroke:.015em;filter:drop-shadow(.045em .05em #fff9d9)}
    .gig p{font-size:clamp(12px,3.1cqw,21px);font-weight:800;line-height:1.4;margin-bottom:2cqw}
    .gig strong{font-size:clamp(11px,2.8cqw,18px);display:inline-block;background:#82ebc3;padding:.1em .55em;border:1.6px solid;border-radius:4px;transform:rotate(-3deg)}
    .mascot{position:absolute;width:56%;right:1.2%;top:49%;transform:translateY(-50%) rotate(4deg)}.mascot svg{display:block;width:100%}
    .ticket{background:#fff9e8;display:flex;justify-content:space-between;align-items:center;border-top:2px dashed;padding:3% 5%;font:900 clamp(11px,2.6cqw,16px) Consolas,monospace;letter-spacing:.08em}
    .barcode{width:28%;height:5cqw;background:repeating-linear-gradient(90deg,#201e33 0 2px,transparent 2px 4px,#201e33 4px 8px,transparent 8px 10px,#201e33 10px 11px,transparent 11px 14px)}
    .sheet h1{font-size:clamp(24px,7vw,36px)}.sheet h2{font-size:clamp(19px,5.3vw,26px)}
    .sheet img[src]{border-radius:8px}.out:empty{display:none}
    .sheet ol{padding-left:24px}.sheet label:has(input:checked){background:#cbf6e4;border-radius:6px}
    @media(max-width:340px){.gig .strip{padding-top:3%}.gig .print{padding-block:3%}.gig .ticket{padding-block:2%}.gig strong{font-size:10.5px}.gig p{font-size:11.5px}.stamp{width:26%}.edition{font-size:11px}.sheet{padding:12px}}
    .checks{height:3.5cqw;background:conic-gradient(#201e33 25%,#fff9e8 0 50%,#201e33 0 75%,#fff9e8 0) 0 0/3.5cqw 3.5cqw}
    `;
    return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none';${nonce?`script-src 'nonce-${nonce}';`:''}img-src data:;media-src data:;style-src 'unsafe-inline';form-action 'none';base-uri 'none'"><title>${esc(title||p.name)}</title><style>${styles}</style><body class="${music?'gig':''}">${music?`
      <div class="strip"><span>✳ CAMPUS MUSIC FEST.</span><b>LIVE ON STAGE</b></div>
      <div class="print"><article>${body}</article><div class="mascot">${LabArt.dj}</div></div>
      <div class="ticket">ADMIT ONE　✦　入场券<div class="barcode"></div></div><div class="checks"></div>`:`
      ${p.index===3?'<div class="tab">'+esc(title||'未命名标签页')+'</div>':''}
      <div class="sheet"><div class="edition">${edition}<span>✳</span></div>${badge}${body}<output class="out"></output></div>`}${behavior}</body></html>`;
  }
  function editor(p,home=false){
    const code=data.drafts[p.id]??p.code;
    return `<section class="maker ${home?'lead':'project'}" id="project" tabindex="-1" data-id="${p.id}">
      <div class="maker-copy">
      ${home?`<div class="eyeline"><span class="pulse"></span>今日创作　/　校园音乐节</div>
      <h1 id="page-title">写几行 <em>HTML</em>，<br>让音乐节开场！</h1>
      <p class="brief">改改下面的文字，看看你的专属门票。</p>`:`<div class="eyeline">动手挑战　 /　${p.id.toUpperCase()}</div><h2>${p.name}</h2><p class="brief">${p.task}</p>`}
      <div class="edit-box">
      <div class="editor-head"><span class="lights"><i></i><i></i><i></i></span><span>${p.index===4?'festival':p.id}.html</span>
      <button type="button" data-act="reset" title="恢复初始代码">${icon('reset')}重置</button></div>
      <div class="typing"><pre aria-hidden="true"></pre><textarea aria-label="编辑${p.name}的 HTML" maxlength="4500" spellcheck="false" autocapitalize="off" autocomplete="off">${esc(code)}</textarea></div></div>
      <div class="make-actions"><button type="button" class="button primary" data-act="keep">${icon('bookmark')}保存作品</button>
      ${home?`<button type="button" class="button shuffle" data-act="mix">${icon('shuffle')}换个灵感</button>`:`<button type="button" class="button" data-act="tip">${icon('bulb')}提示</button><button type="button" class="link-btn" data-act="solve">查看解法</button>`}
      </div><div class="reply" role="status"></div>
      <div hidden class="tips">${p.hint}</div>
      <div hidden class="solution"><pre><code>${highlightHtml(p.answer)}</code></pre><button type="button" class="button" data-act="apply">放入编辑器</button></div>
      </div>
      <div class="output">
      <div class="paper"><iframe sandbox="allow-same-origin" title="${p.name}实时预览"></iframe></div>
      <div class="preview-note"><span>实时预览</span><span>已预设 CSS 样式</span></div>
      </div></section>`;
  }
  function bindPractice(doc,index){

      if(!doc||!doc.body)return;
      const out=doc.querySelector('.out');
      if(index===5)doc.addEventListener('click',e=>{
        const a=e.target.closest('a');if(!a)return;
        e.preventDefault();
        const end=doc.getElementById(a.hash.slice(1));
        if(end){end.classList.add('reached');end.scrollIntoView({block:'nearest'})}
        else out.textContent='没有找到这个目标，检查 href 和 id。';
      });
      if(index===10)doc.addEventListener('click',e=>{if(e.target.closest('button')){e.preventDefault();const name=doc.querySelector('input')?.value.trim();out.textContent=name?'模拟报名成功，欢迎你，'+name+'！':'先填一个昵称吧。'}});
      if(index===11)doc.addEventListener('change',()=>{const radios=doc.querySelectorAll('input:checked');out.textContent=radios.length>1?'选中了两项，检查一下 name。':radios[0]===doc.querySelector('input')?'你是现场气氛组！':'你是民谣收藏家！'});
  }

  function mount(root){
    root.querySelectorAll('iframe[data-saved]').forEach(frame=>{
      frame.onload=()=>bindPractice(frame.contentDocument,Number(frame.dataset.saved));
    });
    const maker=root.querySelector('.maker');
    if(!maker)return;
    const p=byId(maker.dataset.id),home=maker.classList.contains('lead');
    const q=s=>maker.querySelector(s),editor=q('textarea'),frame=q('iframe'),paint=q('pre'),msg=q('.reply');
    const sync=()=>{paint.scrollTop=editor.scrollTop;paint.scrollLeft=editor.scrollLeft};
    let count=0;
    frame.onload=()=>bindPractice(frame.contentDocument,p.index);
    function render(changed){
      const s=editor.value;
      paint.innerHTML=highlightHtml(s)+'\n';
      sync();
      frame.srcdoc=preview(p,s);
      const ok=!!p.test(parse(s),s);
      if(changed){
        data.drafts[p.id]=s;
        if(ok&&!home)data.passed[p.id]=true;
        persist();
      }
      msg.classList.toggle('good',ok);
      msg.textContent=home?'':ok?'✓ 挑战达成！可以保存这份作品了。':changed?'还差一点，再对照一下任务或打开提示。':'';
      q('[data-act=reset]').disabled=s===p.code;
    }
    editor.addEventListener('scroll',sync);
    editor.addEventListener('input',()=>render(true));
    const put=s=>{editor.value=s;render(true)};
    maker.addEventListener('click',e=>{
      const a=e.target.closest('[data-act]')?.dataset.act;
      if(a==='keep'){
        if(!editor.value.trim()){msg.textContent='写点内容再保存吧。';return}
        const saved=data.works[p.id];
        data.works[p.id]={code:editor.value,time:Date.now()};
        const local=persist();
        msg.innerHTML=(local?(saved?'已更新本课作品':'已保存到本机'):'仅保存在本次页面中，请及时下载')+' · <a href="#/works">我的作品 →</a>';
        announce(msg.textContent);
      }
      if(a==='mix'){
        const samples=[p.answer,p.code.replace('夏夜回声','橘子海岸').replace('周五 19:00 · 南区草坪','周六 16:30 · 东湖舞台').replace('晚风乐队','海盐少年'),p.code.replace('夏夜回声','星河漫游').replace('晚风乐队 × 橘子电台','白日梦 × 月球来信')];
        put(samples[count++%samples.length]);
      }
      if(a==='reset'||a==='apply')put(a==='reset'?p.code:p.answer);
      if(a==='tip'||a==='solve'){
        const panel=q(a==='tip'?'.tips':'.solution');
        panel.hidden=!panel.hidden;
        e.target.closest('button').setAttribute('aria-expanded',String(!panel.hidden));
      }
    });
    maker.setCode=put;
    render(false);
  }
  function routes(state){
    return `<div class="path-grid">${items.map(p=>`<a class="stop" href="#/lesson/${p.id}" data-unit="${p.index<4?'ch2':'ch3'}" style="--cover:${palettes[p.index]}">
      <div class="cover"><span>${p.id.toUpperCase()}</span>${LabArt.cover(p.index)}<b>${[1,5,6,7,9,10,11].includes(p.index)?p.tag:"&lt;"+p.tag+"&gt;"}</b></div>
      <div class="card-copy"><strong>${p.topic}</strong><small>${state.learned[p.id]?'✓ 已学 · ':data.passed[p.id]?'✓ 挑战达成 · ':''}${p.name}</small>${icon('right')}</div></a>`).join('')}</div>`;
  }
  function gallery(){
    const saved=items.filter(p=>data.works[p.id]).sort((a,b)=>data.works[b.id].time-data.works[a.id].time);
    return `<div class="collection"><h1>我的作品</h1><p>每节课在本机保留一份最新保存的作品。下载后可离线查看。</p>
    <div class="works">${saved.map(p=>`<section class="work"><iframe title="${p.name}" sandbox="allow-same-origin" data-saved="${p.index}" srcdoc="${esc(preview(p,data.works[p.id].code))}"></iframe><h2>${p.name}</h2>
      <small>${new Date(data.works[p.id].time).toLocaleString('zh-CN')}</small>
      <div class="make-actions"><a class="button primary" href="#/lesson/${p.id}" data-edit="${p.id}">继续编辑</a><button type="button" class="button" data-export="${p.id}">下载网页</button>
      <button class="link-btn" type="button" data-source="${p.id}">复制源码</button></div>
      <div class="source-box" hidden><label>完整网页源码，复制后可保存为 .html 文件<textarea readonly rows="4" spellcheck="false"></textarea></label><span role="status"></span></div></section>`).join('')}</div>
      ${!saved.length?`<div class="empty">${LabArt.cover(0)}<h2>第一张门票，等你来设计</h2><a href="#/" class="button primary">去创作 ${icon('right')}</a></div>`:''}</div>`;
  }
  function handle(target){
    const id=target.dataset.edit||target.dataset.export||target.dataset.source;
    if(!id)return;
    const p=byId(id),s=data.works[id].code;
    if(target.dataset.source){
      const panel=target.closest('.work').querySelector('.source-box');
      const text=panel.querySelector('textarea'), status=panel.querySelector('[role=status]');
      panel.hidden=false;
      text.value=preview(p,s,true);
      text.focus();text.select();
      const manual=()=>{status.textContent='已选中全部源码，请手动复制。'};
      if(navigator.clipboard?.writeText){
        navigator.clipboard.writeText(text.value).then(()=>{status.textContent='已复制完整源码。'},manual);
      }else manual();
    }else if(target.dataset.edit){
      if(data.drafts[id]!=null&&data.drafts[id]!==s&&!confirm('用已保存的作品替换本课当前草稿？'))return false;
      data.drafts[id]=s;persist();
    }else{
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([preview(p,s,true)],{type:'text/html;charset=utf-8'}));
      a.download=p.name+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
    }
  }
  return {byId,editor,mount,routes,gallery,handle};
};
