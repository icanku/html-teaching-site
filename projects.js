// The practice layer uses only local media. Keep the textbook examples independent.
window.LabProjects = (() => {
  const art=window.LabArt;
  const poster='<h1>夏夜回声</h1>\n<p>周五 19:00 · 南区草坪</p>\n<strong>晚风乐队 × 橘子电台</strong>';
  const items=[
    ['认识 HTML','拆解一张演出卡','把歌名从普通段落改成一级标题，保留乐队介绍。','<p>橘子汽水</p>\n<p>晚风乐队 · 首张单曲</p>','<h1>橘子汽水</h1>\n<p>晚风乐队 · 首张单曲</p>',d=>d.querySelector('h1')?.textContent.trim()&&d.querySelector('p')?.textContent.trim(),'标题和段落是两个不同的元素。','h1'],
    ['标签与属性','我的角色身份卡','给头像添加 title 属性，写下你的角色名，再悬停查看。','<img src="avatar.svg" alt="唱片小人">\n<h2>节奏收藏家</h2>','<img src="avatar.svg" alt="唱片小人" title="小麦">\n<h2>节奏收藏家</h2>',d=>d.querySelector('img[src="avatar.svg"]')?.title.trim(),'属性放在开始标签里，属性值用引号包住。','title'],
    ['元素与嵌套','HTML 积木拼图','把「重低音」放进 strong，再把它嵌入段落。也可以用下方的拼图。','<p>我喜欢</p>\n<strong>重低音</strong>','<p>我喜欢<strong>重低音</strong></p>',d=>d.querySelector('p > strong')?.textContent.includes('重低音'),'先打开的标签最后关闭，像把小盒子装进大盒子。','strong'],
    ['HTML5 网页骨架','第一张个人主页','补上 head 里的 title，给浏览器标签页取个名字。','<!doctype html>\n<html>\n<head>\n</head>\n<body>\n  <h1>你好，我是阿青</h1>\n</body>\n</html>','<!doctype html>\n<html>\n<head>\n  <title>阿青的主页</title>\n</head>\n<body>\n  <h1>你好，我是阿青</h1>\n</body>\n</html>',(d,s)=>/<head\b[^>]*>[\s\S]*?<title>[^<>]*\S[^<>]*<\/title>[\s\S]*?<\/head>/i.test(s)&&d.querySelector('h1'),'title 显示在浏览器标签栏，h1 显示在正文。','title'],
    ['文本标签','校园音乐节海报','把「夏夜回声」改成你取的音乐节名称，再换一组演出嘉宾。',poster,poster.replace('夏夜回声','落日来信').replace('晚风乐队','星球漫步'),d=>{const t=d.querySelector('h1')?.textContent.trim(),b=d.querySelector('strong')?.textContent.trim();return t&&t!=='夏夜回声'&&b&&b!=='晚风乐队 × 橘子电台'&&d.querySelector('p')},'h1 写主标题，p 写时间和地点，strong 标出重要信息。','h1'],
    ['超链接','会跳转的故事','修好链接，让读者点击「推开门」时跳到结局。','<h2>午夜唱片店</h2>\n<a href="#lost">推开门 →</a>\n<section id="end">原来是老朋友的演唱会！</section>','<h2>午夜唱片店</h2>\n<a href="#end">推开门 →</a>\n<section id="end">原来是老朋友的演唱会！</section>',d=>d.querySelector('a[href="#end"]')&&d.querySelector('section#end'),'href 里的 # 后面要跟目标元素的 id。','href'],
    ['图像标签','海边摄影展','找出失效的图片路径，把它改成 sea.svg，并保留图片描述。','<h2>海风日记</h2>\n<img src="see.svg" alt="海上日落">','<h2>海风日记</h2>\n<img src="sea.svg" alt="海上日落">',d=>d.querySelector('img[src="sea.svg"]')?.alt.trim(),'src 是资源路径，alt 是图片不可用时的替代文字。','src'],
    ['音频与视频','口袋音乐播放器','给 audio 添加 controls 属性，点播放听听旋律。','<h2>午夜电台</h2>\n<p>八音盒 · 试听片段</p>\n<audio src="demo.wav"></audio>','<h2>午夜电台</h2>\n<p>八音盒 · 试听片段</p>\n<audio controls src="demo.wav"></audio>',d=>d.querySelector('audio[controls][src="demo.wav"]'),'controls 是布尔属性，写出它即可显示播放控件。','controls'],
    ['列表','周末漫游指南','在有序列表中加入第三站，安排傍晚的行程。','<h2>周末去海边</h2>\n<ol>\n  <li>海边骑行</li>\n  <li>逛跳蚤市场</li>\n</ol>','<h2>周末去海边</h2>\n<ol>\n  <li>海边骑行</li>\n  <li>逛跳蚤市场</li>\n  <li>码头看日落</li>\n</ol>',d=>[...d.querySelectorAll('ol > li')].filter(n=>n.textContent.trim()).length>=3,'每个 li 代表一个项目，编号交给 ol 自动生成。','li'],
    ['表格与合并','一周课程表','让第一行表头横跨两列，对齐下面的星期和课程。','<table>\n  <tr><th>本周课程</th></tr>\n  <tr><td>周一</td><td>网页设计</td></tr>\n  <tr><td>周二</td><td>摄影</td></tr>\n</table>','<table>\n  <tr><th colspan="2">本周课程</th></tr>\n  <tr><td>周一</td><td>网页设计</td></tr>\n  <tr><td>周二</td><td>摄影</td></tr>\n</table>',d=>d.querySelector('table tr:first-child th')?.colSpan===2&&d.querySelectorAll('td').length>=4,'colspan 控制横跨列数，rowspan 控制纵跨行数。','colspan'],
    ['表单入门','社团招新报名页','给输入框补上 id，让点击「昵称」也能选中输入框。','<h2>加入摄影社</h2>\n<form>\n  <label for="nick">昵称</label>\n  <input name="nickname">\n  <button>报名</button>\n</form>','<h2>加入摄影社</h2>\n<form>\n  <label for="nick">昵称</label>\n  <input id="nick" name="nickname">\n  <button>报名</button>\n</form>',d=>d.querySelector('form label[for="nick"]')&&d.querySelector('form input#nick[name]'),'label 的 for 需要对应输入框的 id。这里只模拟提交，请用虚构昵称。','id'],
    ['表单控件','音乐人格小测试','让两个选项只能二选一，再选择喜欢的音乐查看结果。','<h2>更喜欢哪种现场？</h2>\n<label><input type="radio" name="a">摇滚</label>\n<label><input type="radio" name="b">民谣</label>','<h2>更喜欢哪种现场？</h2>\n<label><input type="radio" name="style">摇滚</label>\n<label><input type="radio" name="style">民谣</label>',d=>{const [a,b]=d.querySelectorAll('input[type="radio"]');return a?.name&&a.name===b?.name},'同一组单选框共用一个 name。','name']
  ].map(([topic,name,task,code,answer,test,hint,tag],index)=>({topic,name,task,code,answer,test,hint,tag,index,id:'l'+String(index+1).padStart(2,'0')}));
  const sea='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 190"><rect width="400" height="190" fill="#ffa470"/><circle cx="261" cy="104" r="56" fill="#fff5ac"/><path fill="#7560cf" d="M0 54l130 44 53 19H0Z"/><path fill="#177a86" d="M0 114h400v76H0Z"/><path stroke="#ffd97b" stroke-width="4" d="M224 120h73m-58 9h63m-68 9h49m-31 10h22m-31 10h46"/></svg>';
  let wav;
  function tune(){
    if(wav)return wav;
    const rate=12000,notes=[262,330,392,523,494,392,330,294,262,330,392,587,523,392,330,262],n=rate*4;
    const buf=new ArrayBuffer(44+n),v=new DataView(buf),bytes=new Uint8Array(buf);
    for(const [offset,s] of [[0,'RIFF'],[8,'WAVEfmt '],[36,'data']])bytes.set(new TextEncoder().encode(s),offset);
    for(const [i,x] of [[4,n+36],[16,16],[24,rate],[28,rate],[40,n]])v.setUint32(i,x,true);
    for(const [i,x] of [[20,1],[22,1],[32,1],[34,8]])v.setUint16(i,x,true);
    for(let i=0;i<n;i++){const t=(i%(rate/4))/rate;bytes[44+i]=128+41*Math.sin(2*Math.PI*t*notes[Math.floor(i*4/rate)])*Math.exp(-14*t)*Math.min(1,t*200)}
    return wav='data:audio/wav;base64,'+btoa(String.fromCharCode(...bytes));
  }
  // Parse in an inert template. Copy only the elements taught here into the preview.
  function parse(code){
    const t=document.createElement('template');
    t.innerHTML=code;
    return t.content;
  }
  function clean(doc){
    const clone=doc.cloneNode(true);
    for(const n of clone.querySelectorAll('*')){
      if(n.namespaceURI!=='http://www.w3.org/1999/xhtml'||!('p h1 h2 h3 h4 h5 h6 em strong span b i div section header main article a ol ul li img audio table thead tbody tr th td form label input button br hr small title').split(' ').includes(n.localName)){n.remove();continue}
      for(const a of Array.from(n.attributes)){
        if(['id','for','name','title','alt','rowspan','colspan','controls','placeholder','checked'].includes(a.name))continue;
        if(a.name==='type'&&['radio','checkbox','text','reset','button','submit'].includes(a.value))continue;
        if(a.name==='href'&&/^#[a-z0-9_-]+$/i.test(a.value))continue;
        if(a.name==='src'){
          if(n.localName==='audio'&&a.value==='demo.wav'){n.setAttribute('src',tune());continue}
          if(n.localName==='img'&&['avatar.svg','sea.svg'].includes(a.value)){n.setAttribute('src','data:image/svg+xml,'+encodeURIComponent(a.value==='sea.svg'?sea:art.dj));continue}
        }
        n.removeAttribute(a.name);
      }
    }
    const template=document.createElement('template');
    template.content.append(clone);
    return template.innerHTML;
  }
  return {items,parse,clean};
})();
