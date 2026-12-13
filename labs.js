window.LabTools=(()=>{
  const flows={
    l01:[['读取源码','<h1>橘子汽水</h1>','浏览器先读到一串字符。'],['解析标签','文档 → body → h1 → 橘子汽水','标签和文字变成一棵节点树。'],['绘制网页','橘子汽水','浏览器计算样式和位置，再画出标题。']],
    l03:[['外层段落','<p>　</p>','段落是父元素。'],['放入文字','<p>我喜欢　</p>','“我喜欢”成为一个文本节点。'],['嵌入强调','<p>我喜欢<strong>重低音</strong></p>','strong 是 p 的子元素，先结束 strong 再结束 p。']],
    l10:[['原始两列','1','标题只占第一个格子。'],['合并表头','2','colspan="2" 让表头占据两列。']],
    l11:[['填写昵称','昵称　小麦','在输入框里输入的内容是字段值。'],['读取字段','name="nickname"　→　小麦','浏览器用 name 作为字段名。'],['模拟提交','nickname=%E5%B0%8F%E9%BA%A6','采用 GET 方式提交时，字段会编码进查询字符串。本演示不发送数据。']]
  };
  function render(id,esc){
    let html='';
    if(id==='l01')html=`<section class="lab-tool"><h3>网页解剖台</h3><p>点击或悬停在卡片上，找出对应的代码。</p><div class="inspect">
      <div><button data-part="0">橘子汽水</button><button data-part="1">晚风乐队</button><button data-part="2" aria-label="专辑封面">${LabArt.cover(4)}</button></div>
      <div><code data-part="0">&lt;h1&gt;橘子汽水&lt;/h1&gt;</code><code data-part="1">&lt;p&gt;晚风乐队&lt;/p&gt;</code><code data-part="2">&lt;img src="cover.svg" alt="专辑封面"&gt;</code></div>
      </div><output></output></section>`;
    if(id==='l03')html=`<section class="lab-tool puzzle"><h3>把标签拼起来</h3><p>按顺序点击积木，或拖到虚线框。点框内积木可以撤回。</p>
      <div class="pool"></div><div class="target"></div><output role="status"></output></section>`;
    if(flows[id])html+=`<section class="lab-tool steps"><h3>分步图解</h3><div class="step-buttons">${flows[id].map(([label],i)=>`<button type="button" class="button" data-step="${i}">${i+1}　${label}</button>`).join('')}</div><div class="stage" aria-live="polite"></div></section>`;
    return html;
  }
  function mount(main,id,esc){
    const tool=main.querySelector('.inspect');
    if(tool){
      const show=i=>{
        tool.querySelectorAll('[data-part]').forEach(x=>x.classList.toggle('picked',x.dataset.part===i));
        tool.nextElementSibling.textContent=['h1 表示一级标题。','p 表示一段文字。','src 指向图像文件，alt 提供替代文字。'][i];
      };
      for(const event of ['mouseover','click','focusin'])tool.addEventListener(event,e=>{const n=e.target.closest('[data-part]');if(n)show(n.dataset.part)});
      show('0');
    }
    const puzzle=main.querySelector('.puzzle');
    if(puzzle){
      const pool=puzzle.querySelector('.pool'),slot=puzzle.querySelector('.target'),status=puzzle.querySelector('output');
      const parts=['<p>','我喜欢','<strong>','重低音','</strong>','</p>'];
      const move=b=>{
        (b.parentNode===pool?slot:pool).append(b);
        const ok=slot.textContent===parts.join('');
        status.textContent=ok?'✓ 拼对了，已经同步到编辑器。':pool.children.length?'还剩 '+pool.children.length+' 块。':'检查开头和结尾，先关闭内层标签。';
        if(ok)main.querySelector('.maker').setCode(slot.textContent);
      };
      let dragged=null;
      for(const i of [2,5,1,4,0,3]){
        const b=document.createElement('button');
        b.type='button';b.textContent=parts[i];b.draggable=true;
        b.onclick=()=>move(b);b.ondragstart=e=>{dragged=b;e.dataTransfer.setData('text/plain',parts[i])};b.ondragend=()=>dragged=null;pool.append(b);
      }
      slot.ondragover=e=>e.preventDefault();
      slot.ondrop=e=>{e.preventDefault();if(dragged?.parentNode===pool)move(dragged)};
    }
    const steps=main.querySelector('.steps');
    if(steps){
      const stage=steps.querySelector('.stage');
      function draw(i){
        const [,value,desc]=flows[id][i];
        steps.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
        const graphic=id==='l10'?`<table><tr><th colspan="${value}">本周课程</th></tr><tr><td>周一</td><td>网页设计</td></tr></table>`:`<code class="${id==='l01'&&i===2?'big':''}">${esc(value)}</code>`;
        stage.innerHTML=graphic+'<p>'+esc(desc)+'</p>';
      }
      steps.onclick=e=>{if(e.target.dataset.step)draw(Number(e.target.dataset.step))};draw(0);
    }
  }
  return {render,mount};
})();
