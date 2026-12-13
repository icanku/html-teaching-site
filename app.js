(function () {
  'use strict';

  const { textbook, chapters, lessons, lessonMap, chapterMap } = window.COURSE;
  const main = document.getElementById('main');
  const nav = document.getElementById('course-nav');
  const progress = document.getElementById('sidebar-progress');
  const menu = document.getElementById('menu-toggle');
  const readingProgress = document.getElementById('reading-progress');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('drawer-overlay');
  const projection = document.getElementById('presentation-toggle');
  const narrow = matchMedia('(max-width: 960px)');
  const storageKey = 'html-teaching-progress-v1';
  const homeworkTypes = new Set(['单选', '多选', '判断']);
  const openChapters = new Map(chapters.map(chapter => [chapter.id, true]));
  const state = loadState();
  const homeExamples = [
    { title: '文本结构', code: '<h2>学习笔记</h2>\n<p>用 HTML 描述网页的\n  <strong>结构</strong>。</p>' },
    { title: '课程表格', code: '<table border="1">\n  <thead>\n    <tr><th colspan="2">课程表</th></tr>\n    <tr><th>时间</th><th>课题</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>周一</td><td>HTML</td></tr>\n  </tbody>\n</table>' },
    { title: '报名表单', code: '<form>\n  <label for="name">姓名</label><br>\n  <input id="name" name="name">\n  <p>\n    <label for="group">班次</label>\n    <select id="group" name="group">\n      <option>上午</option>\n      <option>下午</option>\n    </select>\n  </p>\n</form>' }
  ];
  const icons = {
    shuffle:'<path d="M3 6h3c5 0 7 12 12 12h3m-3 -3 3 3 -3 3M3 18h3c2 0 3 -2 4 -4m4 -5c1 -2 2 -3 4 -3h3m-3 -3 3 3 -3 3"/>',
    code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-14-4 16"/>',
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    chevron: '<path d="m9 5 7 7-7 7"/>',
    left: '<path d="M20 12H4m7-7-7 7 7 7"/>',
    right: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
    up: '<path d="M12 20V4m-7 7 7-7 7 7"/>',
    external: '<path d="M14 4h6v6m0-6-9 9m7 0v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    success: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v4m0 4h.01"/>',
    bookmark: '<path d="M6 4h12v16l-6-4-6 4z"/>',
    bulb: '<path d="M9 18v-2c0-1-3-2.5-3-6a6 6 0 0 1 12 0c0 3.5-3 5-3 6v2zm1 3h4"/>',
    link: '<path d="m10 13 4-4m-6 7-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 5.5 0m3.5 1 1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-5.5 0" transform="translate(1 0)"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    reset: '<path d="M4 11a8 8 0 1 1 2.5 6M4 5v6h6"/>',
    browser: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18m-13-2h.01m3 0h.01"/>',
    dots: '<circle cx="4" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="20" cy="12" r="1.2"/>'
  };
  const studio=createStudio({icon,escapeHtml,highlightHtml,announce});
  let route;
  let currentQuiz = null;
  let highlightedPoint = null;
  let previewTimer = 0;
  let readingFrame = 0;

  function icon(name) {
    return `<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
  }

  function inline(value) {
    return escapeHtml(value).replace(/`([^`\r\n]+)`/g, '<code class="inline-code" translate="no">$1</code>');
  }

  function highlightHtml(rawCode) {
    const source = String(rawCode ?? '');
    const opening = /<(?:!--|!doctype(?=[\s>]|$)|\/?[a-z][\w:.-]*(?=[\s/>]|$))/gi;
    const declaration = /(?:[^>"']|"[^"]*"|'[^']*')*(?:>|$)/y;
    const tagPart = /\s+|\/>|[>=]|[^\s"'<>/=]+|[\s\S]/y;
    const attributeValue = /\s+|"[^"]*(?:"|$)|'[^']*(?:'|$)|[^\s>]+/y;
    const tokens = [];
    const paint = (kind, value) => `<span class="tok-${kind}">${escapeHtml(value)}</span>`;
    let cursor = 0;
    let match;

    while ((match = opening.exec(source))) {
      tokens.push(escapeHtml(source.slice(cursor, match.index)));
      cursor = opening.lastIndex;
      if (match[0] === '<!--') {
        const end = source.indexOf('-->', cursor);
        cursor = end === -1 ? source.length : end + 3;
        tokens.push(paint('comment', source.slice(match.index, cursor)));
      } else if (match[0][1] === '!') {
        declaration.lastIndex = cursor;
        const tail = declaration.exec(source)?.[0];
        cursor += tail?.length ?? 0;
        tokens.push(paint('doctype', source.slice(match.index, cursor)));
      } else {
        const closing = match[0].startsWith('</');
        const mark = closing ? '</' : '<';
        const name = match[0].slice(mark.length);
        tokens.push(paint('punct', mark), paint('tag', name));
        let afterEquals = false;
        let part;
        while (cursor < source.length && source[cursor] !== '<') {
          const lexer = afterEquals && source[cursor] !== '>' ? attributeValue : tagPart;
          lexer.lastIndex = cursor;
          part = lexer.exec(source)[0];
          cursor = lexer.lastIndex;
          if (/^\s/.test(part)) {
            tokens.push(escapeHtml(part));
            continue;
          }
          if (part === '>' || part === '/>') {
            tokens.push(paint('punct', part));
            break;
          }
          if (afterEquals) {
            tokens.push(/^["']/.test(part) ? paint('val', part) : escapeHtml(part));
            afterEquals = false;
          } else if (part === '=') {
            tokens.push(paint('punct', part));
            afterEquals = true;
          } else {
            tokens.push(/^[^\s"'<>/=]/.test(part) ? paint('attr', part) : escapeHtml(part));
          }
        }
        if (!closing && part === '>' && /^(script|style|title|textarea|xmp|iframe|noembed|noframes)$/i.test(name)) {
          const rawEnd = new RegExp(`</${name}(?=[\\s/>]|$)`, 'gi');
          rawEnd.lastIndex = cursor;
          const end = rawEnd.exec(source)?.index ?? source.length;
          tokens.push(escapeHtml(source.slice(cursor, end)));
          cursor = end;
        }
      }
      opening.lastIndex = cursor;
    }
    tokens.push(escapeHtml(source.slice(cursor)));
    return tokens.join('');
  }

  function paragraphs(value) {
    return String(value || '').split(/\r?\n/).filter(line => line.trim()).map(line => `<p>${inline(line)}</p>`).join('');
  }

  function list(items) {
    return items?.length ? `<ul>${items.map(item => `<li>${inline(item)}</li>`).join('')}</ul>` : '';
  }

  function loadState() {
    const initial = { learned: {}, goals: {}, answers: {}, chapterMode: {}, samples: {}, projection: false };
    try {
      return { ...initial, ...JSON.parse(localStorage.getItem(storageKey)) };
    } catch {
      return initial;
    }
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // Current-tab state remains usable when file-origin storage is unavailable.
    }
  }

  function announce(message) {
    document.getElementById('status').textContent = message;
  }

  function lessonUrl(id, point) {
    return `#/lesson/${encodeURIComponent(id)}${point ? `/${encodeURIComponent(point)}` : ''}`;
  }

  function chapterUrl(id) {
    return `#/chapter/${encodeURIComponent(id)}`;
  }

  function readRoute() {
    try {
      const [page, id, point] = location.hash.slice(2).split('/').map(decodeURIComponent);
      if (location.hash === '' || location.hash === '#' || location.hash === '#/' || location.hash === '#/home') return { page: 'home' };
      if (page === 'path' || page === 'works') return {page};
      if (page === 'lesson' && lessonMap[id]) return { page, id, point, chapter: lessonMap[id].chapter };
      if (page === 'chapter' && chapterMap[id]) return { page, id, chapter: id };
      return { page: 'missing', id: page === 'lesson' ? id : '' };
    } catch {
      return { page: 'missing' };
    }
  }

  function available(chapter) {
    return chapter.lessons.map(id => lessonMap[id]).filter(Boolean);
  }

  function overall() {
    return { total: lessons.length, learned: lessons.filter(lesson => state.learned[lesson.id]).length };
  }

  function progressMeter(stats) {
    const percent = stats.total ? Math.round(stats.learned * 100 / stats.total) : 0;
    return `<progress max="100" value="${escapeHtml(percent)}" aria-label="整体学习进度">${escapeHtml(percent)}%</progress>`;
  }

  function lessonEntries(lesson) {
    return (lesson.exercises || []).map(exercise => ({ lesson, exercise, key: `${lesson.id}:${exercise.id}` }));
  }

  function stats(entries, scope) {
    const answers = state.answers[scope] || {};
    const graded = entries.map(entry => answers[entry.key]).filter(answer => answer && answer.correct !== null);
    return { correct: graded.filter(answer => answer.correct).length, done: graded.length, total: entries.length };
  }

  function currentLocation(active) {
    return active ? ' aria-current="page"' : '';
  }

  function renderSidebar() {
    const focused = nav.contains(document.activeElement) ? document.activeElement : null;
    const focusedHref = focused?.getAttribute('href');
    const focusedChapter = focused?.parentElement.dataset.chapter;
    const scroll = nav.scrollTop;
    nav.innerHTML = `<a class="nav-home" href="#/"${currentLocation(route.page === 'home')}>${icon('home')}课程首页</a>
      ${chapters.map(chapter => `<details class="chapter-tree" data-chapter="${escapeHtml(chapter.id)}"${openChapters.get(chapter.id) ? ' open' : ''}>
        <summary>${escapeHtml(chapter.title)}${icon('chevron')}</summary>
        <div class="chapter-items">${available(chapter).map(lesson => {
          const result = stats(lessonEntries(lesson), `lesson:${lesson.id}`);
          return `<a class="side-lesson" href="${escapeHtml(lessonUrl(lesson.id))}"${currentLocation(route.page === 'lesson' && route.id === lesson.id)}>
            <span class="lesson-id">${escapeHtml(lesson.id.toUpperCase())}</span>
            <span>${escapeHtml(studio.byId(lesson.id).topic)}<small>${escapeHtml(lesson.page)}</small></span>
            <span class="lesson-indicators">${state.learned[lesson.id] ? `<span class="learned-icon">${icon('check')}<span class="visually-hidden">已学</span></span>` : ''}${result.total ? `<span class="count-badge" aria-label="已完成 ${escapeHtml(result.done)} 道，共 ${escapeHtml(result.total)} 道">${escapeHtml(result.done)}/${escapeHtml(result.total)}</span>` : ''}</span>
          </a>`;
        }).join('')}
        <a class="side-review" href="${escapeHtml(chapterUrl(chapter.id))}"${currentLocation(route.page === 'chapter' && route.id === chapter.id)}>本章小结与习题${icon('right')}</a>
        </div></details>`).join('')}`;
    nav.scrollTop = scroll;
    if (focusedHref) [...nav.querySelectorAll('a')].find(link => link.getAttribute('href') === focusedHref)?.focus({ preventScroll: true });
    if (focusedChapter) [...nav.querySelectorAll('details')].find(tree => tree.dataset.chapter === focusedChapter)?.firstElementChild.focus({ preventScroll: true });
    const info = overall();
    progress.innerHTML = `<div><strong>整体学习进度</strong><span>${escapeHtml(info.learned)} / ${escapeHtml(info.total)} 节</span></div>${progressMeter(info)}`;
  }

  function renderHome() {
    const info = overall();
    const first = lessons.find(lesson=>!state.learned[lesson.id])||lessons[0];
    const onHome=route.page==='home';
    const tag=onHome?'h2':'h1';
    return `${onHome?studio.editor(studio.byId('l05'),true):''}
    <section id="course-outline" class="road" tabindex="-1">
      <div class="road-title"><div><${tag}>学习路线</${tag}><span class="meter">${info.learned} / ${info.total} 节已学 ${progressMeter(info)}</span></div>
      <a class="route-link" href="${lessonUrl(first.id)}">${info.learned===info.total?'重新学习':info.learned?'继续学习':'开始学习'} ${first.id.toUpperCase()} ${icon('right')}</a></div>
      <div class="filters" aria-label="筛选课时"><button type="button" data-unit-filter="all" aria-pressed="true">全部课程</button>${chapters.map(c=>`<button type="button" data-unit-filter="${c.id}" aria-pressed="false">${escapeHtml(c.title)}</button>`).join('')}</div>
      ${studio.routes(state)}
      <div class="reviews">${chapters.map(c=>`<a href="${chapterUrl(c.id)}">${icon('bookmark')}${escapeHtml(c.title)} · 小结与习题 ${icon('right')}</a>`).join('')}</div>
    </section>
    <details class="extras"><summary>更多示例 · 文本、表格和表单</summary>
      <div class="home-studio workspace">
        <div class="studio-heading">${icon('code')}<h2 id="studio-title">HTML 实时工作台</h2></div>
        <div class="studio-tabs" role="tablist" aria-labelledby="studio-title">
          ${homeExamples.map(({ title }, index) => `<button id="example-tab-${index}" type="button" role="tab" aria-controls="example-panel-${index}" aria-selected="${index === 0}" tabindex="${index === 0 ? '0' : '-1'}" data-example="${index}">${escapeHtml(title)}</button>`).join('')}
        </div>
        ${homeExamples.map(({ title, code }, index) => `<div class="studio-panel" id="example-panel-${index}" role="tabpanel" aria-labelledby="example-tab-${index}"${index === 0 ? '' : ' hidden'}>
          ${codeBlock(code, 'HTML 源码')}
          <div class="preview-pane">
            <div class="preview-bar">${icon('browser')}<span>网页预览</span></div>
            <iframe title="${escapeHtml(title)}网页预览" sandbox=""${index === 0 ? ` srcdoc="${escapeHtml(previewDocument(code))}"` : ''}></iframe>
          </div>
        </div>`).join('')}
      </div>
    </details>
    <details class="extras"><summary>教材与慕课资源</summary>
      <section class="card textbook" aria-labelledby="textbook-title">
        <h2 id="textbook-title">教材信息</h2>
        <dl>
          <div><dt>书名</dt><dd><a href="${escapeHtml(textbook.publisherUrl)}" target="_blank" rel="noopener noreferrer">《${escapeHtml(textbook.title)}》</a></dd></div>
          <div><dt>编著</dt><dd>${escapeHtml(textbook.authors)}</dd></div>
          <div><dt>出版社</dt><dd>${escapeHtml(textbook.publisher)}</dd></div>
          <div><dt>版次</dt><dd>${escapeHtml(textbook.edition)}</dd></div>
          <div><dt>ISBN</dt><dd>${escapeHtml(textbook.isbn)}</dd></div>
          <div><dt>慕课参考</dt><dd><a href="${escapeHtml(textbook.moocUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(textbook.mooc)}${icon('external')}</a></dd></div>
        </dl>
      </section>
      </details>`;
  }

  function previewDocument(code) {
    const style = '<style>:where(body){padding:12px 16px;font-family:"Microsoft YaHei UI","PingFang SC",system-ui,sans-serif}</style>';
    const start = /^(?:\s|<!--[\s\S]*?-->)*(?:(<!doctype\s+(?:[^>"']|"[^"]*"|'[^']*')*>)\s*)?(?:<html(?:\s[^>]*)?>\s*)?(?:<head(?:\s[^>]*)?>)?/i.exec(code);
    return `${start[1] ? '' : '<!doctype html>'}${start[0]}${style}${code.slice(start[0].length)}`;
  }

  function copyButton() {
    return `<button type="button" data-copy>${icon('copy')}<span>复制代码</span></button>`;
  }

  function codeBlock(code, label = 'HTML') {
    return `<div class="code-block"><div class="code-bar"><span>${escapeHtml(label)}</span>${copyButton()}</div><pre tabindex="0"><code translate="no">${highlightHtml(code)}</code></pre></div>`;
  }

  function knowledgeCard(point) {
    const links = (point.links || []).map(link => {
      const text = typeof link === 'string' ? link : link.text;
      const target = lessonMap[link?.targetLesson];
      const content = `${icon('link')}<span>${inline(text)}</span>`;
      return target ? `<a class="chip" href="${escapeHtml(lessonUrl(target.id))}">${content}</a>` : `<span class="chip">${content}</span>`;
    }).join('');
    return `<article class="knowledge-card" id="point-${escapeHtml(point.id)}" tabindex="-1">
      <h3>${inline(point.title)}</h3>
      ${paragraphs(point.explanation.replace(/。(?=.{55,})/g, "。\n"))}
      ${point.syntax ? `<div class="syntax"><strong>语法</strong><code translate="no">${escapeHtml(point.syntax)}</code></div>` : ''}
      ${point.diagram ? window.renderDiagram(point.diagram).replaceAll('<code class="inline-code">', '<code class="inline-code" translate="no">') : ''}
      ${point.code_example ? codeBlock(point.code_example) : ''}
      ${point.key_points?.length ? `<div class="callout key-points"><h4>${icon('bookmark')}重点</h4>${list(point.key_points)}</div>` : ''}
      ${point.pitfalls?.length ? `<div class="callout pitfalls"><h4>${icon('alert')}易错点</h4><ul>${point.pitfalls.map(item => typeof item === 'string' ? `<li>${inline(item)}</li>` : `<li><div class="correction"><span class="wrong"><strong>错误</strong><code translate="no">${escapeHtml(item.wrong)}</code></span><span class="right"><strong>正确</strong><code translate="no">${escapeHtml(item.right)}</code></span></div>${item.note ? paragraphs(item.note) : ''}</li>`).join('')}</ul></div>` : ''}
      ${point.confusions?.length ? `<div class="table-wrap"><div class="comparison"><h4>混淆点</h4><table role="table" aria-label="混淆概念对照"><thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">概念一</th><th role="columnheader" scope="col">概念二</th><th role="columnheader" scope="col">区别</th></tr></thead><tbody role="rowgroup">${point.confusions.map(item => `<tr role="row"><td role="cell" data-label="概念一"><span>${inline(item.a)}</span></td><td role="cell" data-label="概念二"><span>${inline(item.b)}</span></td><td role="cell" data-label="区别"><span>${inline(item.diff ?? item['区别'])}</span></td></tr>`).join('')}</tbody></table></div></div>` : ''}
      ${point.memory_tip ? `<div class="callout memory"><h4>${icon('bulb')}记忆方法</h4>${paragraphs(point.memory_tip)}</div>` : ''}
      ${links ? `<div class="connections"><h4>关联串联</h4><div>${links}</div></div>` : ''}
    </article>`;
  }

  function renderDemo(lesson) {
    const { demo, id } = lesson;
    if (!demo) return '';
    return `<section class="lesson-section demo" id="demo" tabindex="-1" aria-labelledby="demo-title">
      <h2 id="demo-title">HTML 实时演练场</h2>
      <p class="demo-caption">${inline(demo.title)}</p>
      <div class="lesson-studio workspace">
        <div class="editor-pane">
          <div class="code-bar"><span class="editor-file" translate="no">${icon('code')}lesson-${escapeHtml(id.replace(/^l/i, ''))}.html</span>
            <div class="editor-actions">${copyButton()}<button type="button" data-demo-reset disabled>${icon('reset')}重置示例</button></div>
          </div>
          <textarea id="demo-editor" data-demo-editor aria-label="编辑本课 HTML 示例代码" translate="no" spellcheck="false" autocomplete="off" autocapitalize="off">
${escapeHtml(demo.code)}</textarea>
        </div>
        <div class="preview-pane">
          <div class="preview-bar">${icon('dots')}<span>预览结果</span><span class="sync-status" data-sync-status>实时同步</span></div>
          <iframe title="本课 HTML 运行效果" sandbox="" srcdoc="${escapeHtml(previewDocument(demo.preview_html ?? demo.code))}"></iframe>
        </div>
      </div>
      <div class="demo-note"><h3>运行效果</h3>${paragraphs(demo.effect_note)}</div>
    </section>`;
  }

  function learnedLabel(learned) {
    return learned ? `${icon('check')}本节已学` : '标记本节已学';
  }

  function renderLesson(lesson) {
    const chapter = chapterMap[lesson.chapter];
    const learned = Boolean(state.learned[lesson.id]);
    const goals = state.goals[lesson.id] || {};
    currentQuiz = { scope: `lesson:${lesson.id}`, entries: lessonEntries(lesson), chapter: false };
    return `<header class="lesson-header card with-art">
      <div class="lesson-art">${LabArt.cover(studio.byId(lesson.id).index)}</div>
      <nav class="breadcrumbs" aria-label="面包屑"><a href="#/">课程首页</a><span aria-hidden="true">/</span><a href="${escapeHtml(chapterUrl(chapter.id))}">${escapeHtml(chapter.title)}</a><span aria-hidden="true">/</span><span aria-current="page">${escapeHtml(lesson.id.toUpperCase())}</span></nav>
      <h1 id="page-title">${escapeHtml(lesson.title)}</h1>
      <div class="lesson-meta"><span class="meta-pill">${escapeHtml(lesson.section)}</span><span class="meta-pill">${escapeHtml(lesson.page)}</span><span class="meta-pill">${escapeHtml(lesson.duration)}</span></div>
      <div class="lesson-status"><details class="goal-list"><summary>查看学习目标</summary>${lesson.objectives?.length ? `<fieldset class="objectives"><legend>学习目标</legend>${lesson.objectives.map((goal, index) => `<label><input type="checkbox" data-goal="${escapeHtml(index)}"${goals[index] ? ' checked' : ''}><span>${inline(goal)}</span></label>`).join('')}</fieldset>` : ''}
      </details><button class="button primary" type="button" data-learned aria-pressed="${escapeHtml(learned)}">${learnedLabel(learned)}</button></div>
    </header>
    <nav class="lesson-jump" aria-label="课内快捷定位">
      <a href="#project" data-jump>动手挑战</a><a href="#knowledge" data-jump>知识点讲解</a>
      ${lesson.demo ? '<a href="#demo" data-jump>HTML 演练场</a>' : ''}
      <a href="#quiz" data-jump>随堂训练</a>
      <a href="#summary" data-jump>课时小结</a>
    </nav>
    ${studio.editor(studio.byId(lesson.id))}
    ${LabTools.render(lesson.id)}
    <section class="lesson-section lesson-sheet" id="knowledge" tabindex="-1" aria-labelledby="knowledge-title"><h2 id="knowledge-title">知识点讲解</h2>${(lesson.knowledge || []).map(knowledgeCard).join('')}</section>
    ${renderDemo(lesson)}
    ${quizSection('随堂训练', '重置本节作答')}
    <section class="lesson-section card lesson-summary" id="summary" tabindex="-1" aria-labelledby="summary-title"><h2 id="summary-title">课时小结</h2>${list(lesson.summary)}${lesson.next_hint ? `<div class="summary-hint"><strong>下节衔接</strong>${paragraphs(lesson.next_hint)}</div>` : ''}</section>
    <nav class="lesson-navigation" aria-label="课时导航">
      ${lessonMap[lesson.prev] ? `<a class="button" href="${escapeHtml(lessonUrl(lesson.prev))}"><strong>${icon('left')}上一节</strong><span>${escapeHtml(lessonMap[lesson.prev].title)}</span></a>` : '<span></span>'}
      <a class="button" href="#/" data-return-outline>返回目录</a>
      ${lessonMap[lesson.next] ? `<a class="button" href="${escapeHtml(lessonUrl(lesson.next))}"><strong>下一节${icon('right')}</strong><span>${escapeHtml(lessonMap[lesson.next].title)}</span></a>` : '<span></span>'}
    </nav>`;
  }

  function sampleEntries(chapter) {
    const saved = state.samples[chapter.id] || (state.samples[chapter.id] = {});
    return available(chapter).flatMap(lesson => {
      const pool = lessonEntries(lesson);
      const byKey = new Map(pool.map(entry => [entry.key, entry]));
      const selected = [...new Set(saved[lesson.id] || [])].filter(key => byKey.has(key)).slice(0, 2);
      const candidates = pool.filter(entry => !selected.includes(entry.key));
      while (selected.length < 2 && candidates.length) {
        const index = Math.floor(Math.random() * candidates.length);
        selected.push(candidates.splice(index, 1)[0].key);
      }
      saved[lesson.id] = selected;
      return selected.map(key => byKey.get(key));
    });
  }

  function chapterMode(chapter) {
    const mode = state.chapterMode[chapter.id];
    return mode === 'sample' || available(chapter).some(lesson => lesson.id === mode) ? mode : 'all';
  }

  function setChapterQuiz(chapter) {
    const mode = chapterMode(chapter);
    let entries;
    if (mode === 'sample') {
      entries = sampleEntries(chapter);
      save();
    } else {
      entries = available(chapter).filter(lesson => mode === 'all' || lesson.id === mode).flatMap(lessonEntries);
    }
    currentQuiz = { scope: `chapter:${chapter.id}`, entries, chapter: true };
  }

  function renderChapter(chapter) {
    const loaded = available(chapter);
    const mode = chapterMode(chapter);
    setChapterQuiz(chapter);
    return `<header class="lesson-header card"><nav class="breadcrumbs" aria-label="面包屑"><a href="#/">课程首页</a><span aria-hidden="true">/</span><span aria-current="page">章末复习</span></nav>
      <h1 id="page-title">${escapeHtml(chapter.title)}</h1><div class="lesson-meta"><span class="meta-pill">本章小结 ${escapeHtml(chapter.summaryPage)}</span><span class="meta-pill">课后习题 ${escapeHtml(chapter.exercisePage)}</span></div></header>
    <section class="lesson-section card lesson-summary"><h2>本章核心要点</h2>${list(chapter.summary)}<div class="summary-hint"><strong>复习建议</strong>${paragraphs(chapter.reviewTips)}</div></section>
    <section class="lesson-section card chapter-points"><h2>课时知识点速览</h2>${loaded.length ? loaded.map(lesson => `<div class="outline-lesson"><h3><a href="${escapeHtml(lessonUrl(lesson.id))}">${escapeHtml(lesson.title)}</a><small>${escapeHtml(lesson.page)}</small></h3>${(lesson.knowledge || []).map(point => `<a class="chip" href="${escapeHtml(lessonUrl(lesson.id, point.id))}">${icon('link')}<span>${inline(point.title)}</span></a>`).join('')}</div>`).join('') : '<p class="muted">课时分片载入后，这里会显示可跳转的知识点。</p>'}</section>
    <div class="chapter-training">
      <label class="quiz-filter" for="chapter-mode">练习范围</label>
      <select id="chapter-mode">
        <optgroup label="综合测验模式"><option value="all"${mode === 'all' ? ' selected' : ''}>全部题目</option><option value="sample"${mode === 'sample' ? ' selected' : ''}>每课抽 2 题</option></optgroup>
        ${loaded.length ? `<optgroup label="按课时筛选">${loaded.map(lesson => `<option value="${escapeHtml(lesson.id)}"${mode === lesson.id ? ' selected' : ''}>${escapeHtml(lesson.title)}</option>`).join('')}</optgroup>` : ''}
      </select>
      ${quizSection('章末汇总习题', '重置当前范围作答')}
    </div>`;
  }

  function quizSection(title, resetLabel) {
    return `<section class="lesson-section" id="quiz" tabindex="-1" aria-labelledby="quiz-title">
      <div class="section-heading"><h2 id="quiz-title">${escapeHtml(title)}</h2><button class="button" type="button" data-quiz-reset${currentQuiz.entries.length ? '' : ' disabled'}>${escapeHtml(resetLabel)}</button></div>
      <p class="quiz-stats" role="status">${quizStats()}</p>
      <div class="quiz-list">${currentQuiz.entries.length ? currentQuiz.entries.map(renderQuestion).join('') : '<p class="muted">练习题会随对应课时的题库载入。</p>'}</div>
    </section>`;
  }

  function quizStats() {
    const result = stats(currentQuiz.entries, currentQuiz.scope);
    return `共 ${escapeHtml(result.total)} 题 · 已完成 ${escapeHtml(result.done)} 题 · 答对 ${escapeHtml(result.correct)} 题`;
  }

  function choiceOptions(exercise) {
    return exercise.options?.length ? exercise.options : exercise.type === '判断' ? ['正确', '错误'] : [];
  }

  function blankCount(exercise) {
    const source = `${exercise.code_snippet || ''} ${exercise.stem || ''}`;
    return (source.match(/_{4,}/g) || []).length;
  }

  function isMultiBlank(exercise) {
    return !homeworkTypes.has(exercise.type) && exercise.type !== '简答'
      && Array.isArray(exercise.answer) && blankCount(exercise) > 1 && exercise.answer.length === blankCount(exercise);
  }

  function reference(exercise) {
    const answer = exercise.answer;
    if (isMultiBlank(exercise)) {
      return answer.map((item, i) => `第 ${i + 1} 空：${item}`).join(' ｜ ');
    }
    if (Array.isArray(answer)) {
      return exercise.type === '多选' ? answer.join('、') : answer.join(' / ');
    }
    return answer;
  }

  function feedback(entry, result) {
    if (!result) return '';
    const { exercise, lesson } = entry;
    const short = exercise.type === '简答';
    const point = lesson.knowledge?.find(item => item.id === exercise.point_ref);
    const pointLink = `回看对应知识点${icon('up')}`;
    return `<div class="feedback${result.correct === null ? '' : result.correct ? ' correct' : ' incorrect'}">
      ${result.correct === null ? '' : `<strong class="feedback-title">${icon(result.correct ? 'success' : 'alert')}${result.correct ? (short ? '自评达标' : '回答正确') : (short ? '自评待巩固' : '回答有误')}</strong>`}
      <div><strong>参考答案</strong> <span class="answer-reference">${inline(reference(exercise))}</span></div>${exercise.analysis ? `<div><strong>解析</strong>${paragraphs(exercise.analysis)}</div>` : ''}
      ${short ? `<div class="self-rating"><button class="button" type="button" data-rate="correct" aria-pressed="${result.correct === true}">自评达标</button><button class="button" type="button" data-rate="review" aria-pressed="${result.correct === false}">还需巩固</button></div>` : ''}
      ${point ? (currentQuiz.chapter ? `<a class="button point-link" href="${escapeHtml(lessonUrl(lesson.id, point.id))}">${pointLink}</a>` : `<button class="button point-link" type="button" data-point="${escapeHtml(point.id)}">${pointLink}</button>`) : ''}
    </div>`;
  }

  function answerNotice(form, message) {
    form.querySelector('.question-feedback').innerHTML = `<p class="feedback feedback-title">${icon('alert')}${escapeHtml(message)}</p>`;
  }

  function renderQuestion(entry, index) {
    const { exercise, lesson } = entry;
    const result = state.answers[currentQuiz.scope]?.[entry.key];
    const multiple = exercise.type === '多选';
    const short = exercise.type === '简答';
    let controls;
    if (homeworkTypes.has(exercise.type)) {
      controls = `<div class="choices" role="group" aria-labelledby="question-${escapeHtml(index)}">${choiceOptions(exercise).map((option, index) => {
        const checked = multiple ? result?.value?.includes(index) : result?.value === index;
        const prefix = exercise.type !== '判断' && !optionToken(option) ? `<span class="option-letter">${escapeHtml(String.fromCharCode(65 + index))}</span>` : '';
        return `<label class="choice"><input type="${multiple ? 'checkbox' : 'radio'}" name="choice" value="${escapeHtml(index)}"${checked ? ' checked' : ''}>${prefix}<span>${inline(option)}</span></label>`;
      }).join('')}</div>${multiple ? '<button class="button primary" type="submit">提交答案</button>' : ''}`;
    } else if (short) {
      controls = `<button class="button" type="button" data-reveal aria-expanded="${Boolean(result)}" aria-controls="feedback-${escapeHtml(index)}">${result ? '收起参考答案' : '展开参考答案'}</button>`;
    } else if (isMultiBlank(exercise)) {
      const saved = Array.isArray(result?.value) ? result.value : [];
      controls = `<div class="blank-grid">${exercise.answer.map((_, blankIndex) => {
        const inputId = `answer-${index}-${blankIndex}`;
        return `<label class="blank-field" for="${escapeHtml(inputId)}"><span>第 ${blankIndex + 1} 空</span><input id="${escapeHtml(inputId)}" name="answer" type="text" required autocomplete="off" spellcheck="false" value="${escapeHtml(saved[blankIndex] || '')}"></label>`;
      }).join('')}</div><button class="button primary" type="submit">提交答案</button>`;
    } else {
      const inputId = `answer-${index}`;
      const attributes = `id="${escapeHtml(inputId)}" name="answer" required autocomplete="off" spellcheck="false"`;
      controls = `<label class="answer-label" for="${escapeHtml(inputId)}">你的答案</label><div class="answer-input">${exercise.type === '代码补全' ? `<textarea ${attributes} rows="2">${escapeHtml(result?.value)}</textarea>` : `<input ${attributes} type="text" value="${escapeHtml(result?.value)}">`}<button class="button primary" type="submit">提交答案</button></div>`;
    }
    return `<form class="card question" data-question="${escapeHtml(index)}"><div class="question-meta"><span class="meta-pill">${escapeHtml(exercise.type)}</span>${exercise.difficulty ? `<span>${escapeHtml(exercise.difficulty)}</span>` : ''}${currentQuiz.chapter ? `<span>${escapeHtml(lesson.title)}</span>` : ''}</div>
      <h3 id="question-${escapeHtml(index)}">${escapeHtml(index + 1)}. ${inline(exercise.stem)}</h3>${exercise.code_snippet ? codeBlock(exercise.code_snippet) : ''}${controls}
      <div class="question-feedback" id="feedback-${escapeHtml(index)}" aria-live="polite">${feedback(entry, result)}</div></form>`;
  }

  function normalized(value) {
    return String(value ?? '').trim().toLowerCase();
  }

  function optionToken(value) {
    return normalized(value).normalize('NFKC').match(/^([a-z])(?:$|\s*[.、:)]|\s+)/)?.[1];
  }

  function truthValue(value) {
    const key = normalized(value);
    if (['正确', '对', '是', 'true', 't', '\u221a', '\u2713', '\u2714'].includes(key)) return true;
    if (['错误', '错', '否', 'false', 'f', '\u00d7', '\u2717', '\u2718'].includes(key)) return false;
    return undefined;
  }

  function optionIndex(exercise, answer) {
    const options = choiceOptions(exercise);
    const key = String(answer ?? '').trim();
    const exact = options.findIndex(option => String(option).trim() === key);
    if (exact >= 0) return exact;
    const truth = exercise.type === '判断' ? truthValue(answer) : undefined;
    if (truth !== undefined) {
      return options.findIndex(option => truthValue(option) === truth || truthValue(String(option).replace(/^\s*[A-ZＡ-Ｚ][.．、:：)）]\s*/i, '')) === truth);
    }
    const token = optionToken(answer);
    if (!token) return -1;
    const labeled = options.findIndex(option => optionToken(option) === token);
    return labeled >= 0 ? labeled : token.charCodeAt(0) - 97;
  }

  function matchBlank(expected, actual) {
    const clean = value => normalized(value).replace(/\s+/g, ' ');
    const exp = clean(expected);
    const act = clean(actual);
    if (exp === act) return true;
    const compact = value => clean(value).replace(/\s*\/\s*>/g, '>').replace(/\s+/g, '');
    return compact(expected) === compact(actual);
  }

  function grade(exercise, value) {
    const expected = Array.isArray(exercise.answer) ? exercise.answer : [exercise.answer];
    if (exercise.type === '多选') {
      const indices = new Set(expected.map(answer => optionIndex(exercise, answer)));
      return value.length === indices.size && value.every(index => indices.has(index));
    }
    if (homeworkTypes.has(exercise.type)) {
      return expected.some(answer => optionIndex(exercise, answer) === value);
    }
    if (isMultiBlank(exercise)) {
      return Array.isArray(value) && value.length === expected.length && expected.every((answer, index) => matchBlank(answer, value[index]));
    }
    return expected.some(answer => matchBlank(answer, value));
  }

  function updateQuestion(form, value, correct) {
    const entry = currentQuiz.entries[Number(form.dataset.question)];
    const answers = state.answers[currentQuiz.scope] || (state.answers[currentQuiz.scope] = {});
    const result = { value, correct };
    answers[entry.key] = result;
    save();
    form.querySelector('.question-feedback').innerHTML = feedback(entry, result);
    const reveal = form.querySelector('[data-reveal]');
    if (reveal) {
      reveal.setAttribute('aria-expanded', 'true');
      reveal.textContent = '收起参考答案';
    }
    main.querySelector('.quiz-stats').textContent = quizStats();
    renderSidebar();
  }

  function renderQuizOnly() {
    const quiz = main.querySelector('#quiz');
    const title = quiz.querySelector('h2').textContent;
    const reset = quiz.querySelector('[data-quiz-reset]').textContent;
    quiz.outerHTML = quizSection(title, reset);
  }

  function showPoint(id) {
    const point = document.getElementById(`point-${id}`);
    if (!point) return;
    highlightedPoint?.classList.remove('highlighted');
    highlightedPoint = point;
    point.classList.add('highlighted');
    jumpTo(point);
  }

  function jumpTo(target) {
    if (!target) return;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
  }

  function scheduleReadingProgress() {
    if (readingProgress.hidden || readingFrame) return;
    readingFrame = requestAnimationFrame(() => {
      readingFrame = 0;
      if (readingProgress.hidden) return;
      const page = document.scrollingElement;
      const range = page.scrollHeight - page.clientHeight;
      const ratio = range > 0 ? Math.min(1, Math.max(0, page.scrollTop / range)) : 0;
      readingProgress.style.transform = `scaleX(${ratio})`;
    });
  }

  function setDrawer(open) {
    const visible = open && narrow.matches;
    document.body.classList.toggle('drawer-open', visible);
    menu.setAttribute('aria-expanded', String(visible));
    overlay.hidden = !visible;
    sidebar.inert = narrow.matches && !visible;
    main.inert = visible;
    if (visible) nav.querySelector('a')?.focus();
  }

  function applyProjection() {
    document.body.classList.toggle('presentation-mode', state.projection);
    projection.setAttribute('aria-checked', String(Boolean(state.projection)));
  }

  let returnToOutline = false;

  function renderRoute(focus = false) {
    clearTimeout(previewTimer);
    route = readRoute();
    document.body.dataset.view=route.page;
    document.querySelectorAll('.major a').forEach(a=>{
      if(a.dataset.page===route.page||(a.dataset.page==='path'&&route.chapter))a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    currentQuiz = null;
    highlightedPoint = null;
    if (route.chapter) openChapters.set(route.chapter, true);
    setDrawer(false);
    renderSidebar();
    if (route.page === 'lesson') main.innerHTML = renderLesson(lessonMap[route.id]);
    else if (route.page === 'chapter') main.innerHTML = renderChapter(chapterMap[route.id]);
    else if (route.page === 'home'||route.page === 'path') main.innerHTML = renderHome();
    else if (route.page === 'works') main.innerHTML=studio.gallery();
    else main.innerHTML = `<section class="card missing"><h1 id="page-title">页面尚未载入</h1><p>${route.id ? `课时 ${escapeHtml(route.id)} 尚未载入，请从目录查看已载入内容。` : '请从课程首页选择章节或课时。'}</p><a class="button primary" href="#/">返回课程首页</a></section>`;
    studio.mount(main);
    if(route.page==='lesson')LabTools.mount(main,route.id,escapeHtml);
    document.title = route.page === 'home' ? 'HTML 创意实验室' : `${main.querySelector('h1').textContent} · HTML 创意实验室`;
    if (returnToOutline && route.page === 'home') {
      const outline = document.getElementById('course-outline');
      outline.focus({ preventScroll: true });
      outline.scrollIntoView();
    } else if (route.point) {
      showPoint(route.point);
    } else {
      window.scrollTo(0, 0);
      if (focus) main.focus({ preventScroll: true });
    }
    readingProgress.hidden = route.page !== 'lesson' && route.page !== 'chapter';
    readingProgress.style.transform = 'scaleX(0)';
    scheduleReadingProgress();
    returnToOutline = false;
  }

  async function copyCode(button) {
    const code = button.closest('.code-block, .editor-pane');
    const text = code.querySelector('textarea')?.value ?? code.querySelector('code').textContent;
    const label = button.querySelector('span');
    try {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const temporary = document.createElement('textarea');
        const focused = document.activeElement;
        temporary.className = 'clipboard-buffer';
        temporary.tabIndex = -1;
        temporary.readOnly = true;
        temporary.value = text;
        document.body.append(temporary);
        try {
          temporary.focus({ preventScroll: true });
          temporary.select();
          if (!document.execCommand('copy')) throw new Error('Clipboard unavailable');
        } finally {
          temporary.remove();
          focused?.focus({ preventScroll: true });
        }
      }
      label.textContent = '已复制';
      announce('代码已复制');
    } catch {
      label.textContent = '请手动复制';
      announce('请选中代码后手动复制');
    }
    setTimeout(() => { label.textContent = '复制代码'; }, 2000);
  }

  function selectExample(selected) {
    for (const tab of selected.parentElement.querySelectorAll('[role="tab"]')) {
      const active = tab === selected;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      panel.hidden = !active;
      if (active) {
        const frame = panel.querySelector('iframe');
        if (!frame.hasAttribute('srcdoc')) frame.srcdoc = previewDocument(homeExamples[Number(tab.dataset.example)].code);
      }
    }
  }

  function updatePreview(editor) {
    const { demo } = lessonMap[route.id];
    const studio = editor.closest('.lesson-studio');
    const code = editor.value;
    studio.querySelector('iframe').srcdoc = previewDocument(code === demo.code ? demo.preview_html ?? code : code);
    studio.querySelector('[data-sync-status]').textContent = '实时同步';
  }

  main.addEventListener('click', event => {
    const control = event.target.closest('button, a');
    if (!control) return;
    if(control.hasAttribute('data-unit-filter')){
      for(const b of main.querySelectorAll('[data-unit-filter]'))b.setAttribute('aria-pressed',String(b===control));
      const filter=control.dataset.unitFilter;
      for(const card of main.querySelectorAll('.stop'))card.hidden=filter!=='all'&&card.dataset.unit!==filter;
    }else if(control.dataset.edit||control.dataset.export||control.dataset.source){
      if(studio.handle(control)===false)event.preventDefault();
    }else if (control.hasAttribute('data-jump')) {
      event.preventDefault();
      jumpTo(document.getElementById(control.hash.slice(1)));
    } else if (control.hasAttribute('data-return-outline')) {
      returnToOutline = !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
    } else if (control.hasAttribute('data-example')) {
      selectExample(control);
    } else if (control.hasAttribute('data-copy')) {
      copyCode(control);
    } else if (control.hasAttribute('data-demo-reset')) {
      clearTimeout(previewTimer);
      const editor = main.querySelector('[data-demo-editor]');
      editor.value = lessonMap[route.id].demo.code;
      updatePreview(editor);
      editor.focus({ preventScroll: true });
      control.disabled = true;
      announce('已恢复本课示例代码');
    } else if (control.hasAttribute('data-learned')) {
      const learned = !state.learned[route.id];
      state.learned[route.id] = learned;
      save();
      control.innerHTML = learnedLabel(learned);
      control.setAttribute('aria-pressed', String(learned));
      renderSidebar();
    } else if (control.hasAttribute('data-quiz-reset')) {
      const answers = state.answers[currentQuiz.scope] || {};
      for (const { key } of currentQuiz.entries) delete answers[key];
      save();
      renderQuizOnly();
      main.querySelector('[data-quiz-reset]').focus({ preventScroll: true });
      renderSidebar();
      announce('当前练习作答已重置');
    } else if (control.dataset.point) {
      showPoint(control.dataset.point);
    } else if (control.hasAttribute('data-reveal')) {
      const form = control.closest('.question');
      const panel = form.querySelector('.question-feedback');
      const entry = currentQuiz.entries[Number(form.dataset.question)];
      const result = state.answers[currentQuiz.scope]?.[entry.key];
      if (control.getAttribute('aria-expanded') === 'true') {
        control.setAttribute('aria-expanded', 'false');
        control.textContent = '展开参考答案';
        panel.hidden = true;
      } else if (result) {
        control.setAttribute('aria-expanded', 'true');
        control.textContent = '收起参考答案';
        panel.hidden = false;
      } else {
        updateQuestion(form, null, null);
      }
    } else if (control.dataset.rate) {
      const form = control.closest('.question');
      const rating = control.dataset.rate;
      updateQuestion(form, null, rating === 'correct');
      form.querySelector(`[data-rate="${rating === 'correct' ? 'correct' : 'review'}"]`).focus();
    }
  });

  main.addEventListener('keydown', event => {
    const tab = event.target.closest('[data-example]');
    if (!tab) return;
    const tabs = [...tab.parentElement.querySelectorAll('[role="tab"]')];
    let index = tabs.indexOf(tab);
    if (event.key === 'ArrowLeft') index = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'ArrowRight') index = (index + 1) % tabs.length;
    else if (event.key === 'Home') index = 0;
    else if (event.key === 'End') index = tabs.length - 1;
    else return;
    event.preventDefault();
    selectExample(tabs[index]);
    tabs[index].focus();
  });

  main.addEventListener('input', event => {
    const editor = event.target;
    if (!editor.hasAttribute('data-demo-editor')) return;
    const studio = editor.closest('.lesson-studio');
    studio.querySelector('[data-demo-reset]').disabled = editor.value === lessonMap[route.id].demo.code;
    studio.querySelector('[data-sync-status]').textContent = '正在同步';
    clearTimeout(previewTimer);
    previewTimer = setTimeout(() => updatePreview(editor), 180);
  });

  main.addEventListener('change', event => {
    const input = event.target;
    if (input.hasAttribute('data-goal')) {
      const goals = state.goals[route.id] || (state.goals[route.id] = {});
      goals[input.dataset.goal] = input.checked;
      save();
    } else if (input.id === 'chapter-mode') {
      state.chapterMode[route.id] = input.value;
      save();
      setChapterQuiz(chapterMap[route.id]);
      renderQuizOnly();
    } else if (input.type === 'radio' && input.form?.matches('.question')) {
      const exercise = currentQuiz.entries[Number(input.form.dataset.question)].exercise;
      updateQuestion(input.form, Number(input.value), grade(exercise, Number(input.value)));
    }
  });

  main.addEventListener('submit', event => {
    if (!event.target.matches('.question')) return;
    event.preventDefault();
    const form = event.target;
    const exercise = currentQuiz.entries[Number(form.dataset.question)].exercise;
    const data = new FormData(form);
    if (exercise.type === '多选') {
      const selected = data.getAll('choice').map(Number);
      if (selected.length) updateQuestion(form, selected, grade(exercise, selected));
      else answerNotice(form, '请至少选择一项。');
    } else if (!homeworkTypes.has(exercise.type) && exercise.type !== '简答') {
      if (isMultiBlank(exercise)) {
        const values = data.getAll('answer').map(item => String(item));
        if (values.every(item => item.trim())) updateQuestion(form, values, grade(exercise, values));
        else answerNotice(form, '请将所有空位填写完整后再提交。');
      } else {
        const value = String(data.get('answer') || '');
        if (value.trim()) updateQuestion(form, value, grade(exercise, value));
        else answerNotice(form, '请输入答案后再提交。');
      }
    }
  });

  nav.addEventListener('toggle', event => {
    const id = event.target.dataset.chapter;
    if (id && event.target.isConnected) openChapters.set(id, event.target.open);
  }, true);

  nav.addEventListener('click', event => {
    if (event.target.closest('a') && narrow.matches) {
      setDrawer(false);
      main.focus({ preventScroll: true });
    }
  });

  projection.addEventListener('click', () => {
    state.projection = !state.projection;
    save();
    applyProjection();
  });
  menu.addEventListener('click', () => setDrawer(overlay.hidden));
  overlay.addEventListener('click', () => { setDrawer(false); menu.focus(); });
  narrow.addEventListener('change', () => setDrawer(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !overlay.hidden) {
      setDrawer(false);
      menu.focus();
    }
  });
  document.getElementById('skip-link').addEventListener('click', event => {
    event.preventDefault();
    setDrawer(false);
    main.focus();
  });
  window.addEventListener('hashchange', () => renderRoute(true));
  window.addEventListener('scroll', scheduleReadingProgress, { passive: true });
  window.addEventListener('resize', scheduleReadingProgress);
  new ResizeObserver(scheduleReadingProgress).observe(main);

  document.querySelector('.brand-mark').innerHTML = icon('code');
  menu.insertAdjacentHTML('afterbegin', icon('menu'));
  applyProjection();
  renderRoute();
})();

