(function () {
  'use strict';

  const blue = '#5441CF';
  const ink = '#211F36';
  const pale = '#F5F3FF';
  const white = '#FFFFFF';
  const line = '#BAB1EA';
  const light = '#C6F3DE';
  const red = '#9F321F';
  const warm = '#FFF2EA';
  const diagrams = Object.create(null);
  let titleId = 0;

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
  }

  function text(x, y, value, { size = 18, fill = ink, anchor = 'start', bold = false, mono = false } = {}) {
    return `<text x="${x}" y="${y}" fill="${fill}" text-anchor="${anchor}" font-size="${size}"${bold ? ' font-weight="700"' : ''}${mono ? ' class="svg-code"' : ''}>${escapeHtml(value)}</text>`;
  }

  function label(x, y, value, fill = blue) {
    return text(x, y, value, { fill, bold: true });
  }

  function code(x, y, value, size = 17) {
    return text(x, y, value, { size, mono: true });
  }

  function box(x, y, width, height, { fill = white, stroke = line, radius = 10 } = {}) {
    return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${fill}" stroke="${stroke}"/>`;
  }

  function path(d, stroke = blue, width = 2) {
    return `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  function circle(x, y, radius, fill = blue, stroke = fill) {
    return `<circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}" stroke="${stroke}"/>`;
  }

  function arrow(x1, y1, x2, y2) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const point = offset => `${x2 - 8 * Math.cos(angle + offset)} ${y2 - 8 * Math.sin(angle + offset)}`;
    return path(`M${x1} ${y1}L${x2} ${y2} M${point(0.6)}L${x2} ${y2}L${point(-0.6)}`);
  }

  function panel(x, y, width, height, title, warning = false) {
    return box(x, y, width, height, { fill: warning ? warm : white }) + label(x + 14, y + 27, title, warning ? red : blue);
  }

  function diagram(id, title, height, content) {
    diagrams[id] = { title, height, content };
  }

  diagram('d-html-render', '浏览器由 HTML 源码生成网页', 167,
    panel(12, 18, 130, 129, 'HTML 源码') + code(23, 96, '<h1>你好</h1>', 15) +
    arrow(149, 86, 169, 86) + panel(177, 18, 126, 129, '浏览器解析') +
    circle(240, 74, 6) + path('M240 80V95 M218 106V95H262V106') + circle(218, 111, 5) + circle(262, 111, 5) +
    text(240, 135, '文档结构', { size: 14, anchor: 'middle' }) + arrow(310, 86, 330, 86) +
    panel(338, 18, 130, 129, '呈现网页') + box(351, 61, 104, 69) + path('M351 76H455', line) + label(365, 107, '你好'));
  diagrams['d-browser-render'] = diagrams['d-html-render'];

  diagram('d-tag-anatomy', '开始标签、属性名、等号、带引号的属性值、内容与结束标签', 185,
    label(23, 34, '开始标签') + label(274, 34, '内容') + label(365, 34, '结束标签') +
    path('M24 53V48H249V53 M267 53V48H349V53 M365 53V48H456V53', blue) +
    box(16, 61, 448, 44) + box(56, 67, 52, 31, { fill: light, stroke: light }) +
    box(117, 67, 20, 31, { fill: light, stroke: light }) + box(147, 67, 84, 31, { fill: light, stroke: light }) +
    code(25, 89, '<a') + code(61, 89, 'href') + code(122, 89, '=') + code(152, 89, '"/help"') +
    code(234, 89, '>') + text(272, 89, '查看帮助') + code(370, 89, '</a>') +
    arrow(84, 106, 84, 128) + arrow(127, 106, 127, 128) + arrow(188, 106, 208, 128) +
    text(52, 150, '属性名', { size: 16 }) + text(111, 150, '等号', { size: 16 }) +
    text(181, 150, '带引号的属性值', { size: 16 }));

  diagram('d-element-nesting', '元素正确嵌套与交叉闭合对照', 196,
    panel(12, 16, 222, 163, '正确嵌套') + panel(246, 16, 222, 163, '交叉闭合', true) +
    box(26, 61, 194, 69, { fill: pale, stroke: blue }) + code(35, 101, '<p>') +
    box(71, 73, 94, 44, { fill: light, stroke: blue }) + code(78, 101, '<b>…</b>', 15) + code(173, 101, '</p>') +
    code(261, 101, '<p><b>…</p></b>', 17) + path('M263 86V69H375V86 M299 108V124H416V108', red) +
    text(26, 155, '先关闭内层，再关闭外层', { size: 15 }) + text(260, 155, '外层结束标签先出现', { size: 15, fill: red }));

  diagram('d-empty-element', '有内容的双标签元素与无结束标签的空元素', 174,
    panel(12, 16, 222, 140, '双标签元素') + panel(246, 16, 222, 140, '空元素') +
    box(26, 58, 194, 44, { fill: pale }) + code(37, 86, '<p>段落</p>') +
    box(260, 58, 194, 44, { fill: pale }) + code(271, 86, '<br>') +
    text(27, 129, '开始标签 · 内容 · 结束标签', { size: 14 }) + text(260, 129, '单个标签，无内容与结束标签', { size: 14 }));

  diagram('d-html-skeleton', 'HTML5 文档结构与 head、body 的分工', 244,
    box(14, 14, 452, 38) + code(28, 39, '<!DOCTYPE html>') + label(292, 39, 'HTML5 文档声明') +
    box(14, 65, 452, 161, { fill: light }) + code(28, 90, '<html>') + label(350, 90, '根元素') +
    box(42, 101, 397, 40) + code(55, 127, '<head>…</head>') + text(256, 127, '编码、标题等文档信息', { size: 16 }) +
    box(42, 149, 397, 40) + code(55, 175, '<body>…</body>') + text(256, 175, '网页主体内容', { size: 16 }) + code(28, 214, '</html>'));

  diagram('d-heading-scale', '从 h1 到 h6 的标题层级与典型字号', 280,
    box(14, 14, 452, 252) + [32, 27, 23, 20, 17, 15].map((size, index) => {
      const y = 53 + index * 38;
      const x = 90 + index * 32;
      return code(30, y, `<h${index + 1}>`, 15) + path(`M79 ${y + 5}H${x - 5}`, line) +
        text(x, y, index === 0 ? '文档主题' : `第 ${index + 1} 级标题`, { size, fill: blue, bold: true });
    }).join(''));

  diagram('d-block-inline', '默认布局中块级元素换行、行内元素同行排列', 191,
    panel(12, 16, 222, 158, '块级元素') + panel(246, 16, 222, 158, '行内元素') +
    box(26, 57, 194, 33, { fill: pale }) + code(38, 79, '<div>区块</div>', 15) +
    box(26, 98, 194, 33, { fill: pale }) + code(38, 120, '<p>段落</p>', 15) +
    box(260, 57, 194, 33, { fill: pale }) + text(268, 79, '文字', { size: 15 }) +
    box(303, 61, 75, 25, { fill: light, stroke: line, radius: 4 }) + code(312, 79, '<span>', 15) +
    text(389, 79, '文字', { size: 15 }) + text(26, 154, '从新行开始，占一行', { size: 15 }) +
    text(260, 154, '随文本同行排列', { size: 15 }));

  diagram('d-link-paths', '基于 index.html 的相对路径及完整 URL 对照', 245,
    panel(12, 15, 187, 215, '示例目录') + code(27, 72, 'site/') + code(48, 103, 'about.html', 15) +
    code(48, 135, 'docs/', 15) + label(63, 166, 'index.html') + code(63, 196, 'guide.html', 15) +
    code(63, 217, 'img/logo.png', 14) + path('M32 80V129H42 M32 98H42 M52 142V212H60 M52 160H60 M52 191H60', line) +
    panel(209, 15, 259, 215, '从 index.html 出发') +
    label(225, 75, '同级') + code(278, 75, 'guide.html', 15) + label(225, 105, '下级') + code(278, 105, 'img/logo.png', 15) +
    label(225, 135, '上级') + code(278, 135, '../about.html', 15) + path('M224 151H452', line) +
    label(225, 177, '绝对路径（完整 URL）') + code(225, 203, 'https://example.org/about.html', 12));

  diagram('d-anchor-jump', '页内链接 href 的片段值与目标 id 对应', 189,
    box(14, 15, 452, 159) + path('M14 39H466', line) + circle(30, 27, 3) + circle(42, 27, 3) + circle(54, 27, 3) +
    box(27, 50, 276, 40, { fill: pale }) + code(38, 76, '<a href="#sec">阅读正文</a>', 16) +
    arrow(165, 93, 165, 119) + label(189, 112, '#sec → sec') +
    box(27, 123, 406, 35, { fill: light }) + code(38, 146, '<h2 id="sec">正文</h2>', 16));

  diagram('d-img-box', '图像加载成功时显示图片，失败时使用 alt 替代文字', 207,
    panel(12, 16, 222, 173, 'src 加载成功') + panel(246, 16, 222, 173, 'src 加载失败', true) +
    box(26, 55, 194, 83, { fill: pale }) + circle(151, 78, 10, '#2563EB') + path('M46 124L82 84L110 114L130 96L169 124Z') +
    box(260, 55, 194, 83, { fill: warm, stroke: '#E6AF98' }) + path('M277 88L289 100 M289 88L277 100', red) +
    text(304, 101, '校园远景') + code(27, 164, 'src="campus.jpg"', 15) + code(261, 164, 'alt="校园远景"', 15));

  const player = (x, y, width) => box(x, y, width, 40, { fill: light }) +
    `<path d="M${x + 13} ${y + 11}l13 9-13 9z" fill="${blue}"/>` +
    path(`M${x + 41} ${y + 20}h${width - 95}`, '#7495C8', 3) + circle(x + 68, y + 20, 5) +
    path(`M${x + width - 38} ${y + 18}h5l6-6v16l-6-6h-5z M${x + width - 22} ${y + 15}q6 5 0 10`);
  diagram('d-media-player', '音频和视频控件包含播放、进度与音量，视频另有画面区域', 224,
    panel(12, 16, 222, 190, '音频') + panel(246, 16, 222, 190, '视频') +
    code(26, 71, '<audio controls>', 16) + code(260, 71, '<video controls>', 16) +
    player(26, 136, 194) + box(260, 84, 194, 65, { fill: ink, stroke: ink }) +
    text(357, 121, '视频画面', { anchor: 'middle', fill: white }) + player(260, 136, 194) +
    text(26, 195, '播放 · 进度 · 音量', { size: 14 }) + text(260, 195, '播放 · 进度 · 音量', { size: 14 }));

  diagram('d-list-types', '无序、有序和描述列表的浏览器显示结构对照', 188,
    panel(12, 16, 144, 154, '无序列表') + panel(168, 16, 144, 154, '有序列表') + panel(324, 16, 144, 154, '描述列表') +
    code(26, 74, '<ul> / <li>', 15) + code(182, 74, '<ol> / <li>', 15) + code(338, 74, '<dl>', 15) +
    circle(30, 103, 3) + text(44, 109, '茶') + circle(30, 135, 3) + text(44, 141, '咖啡') +
    text(182, 109, '1. 茶') + text(182, 141, '2. 咖啡') + text(338, 109, 'HTML') + text(356, 141, '标记语言', { size: 16 }));

  diagram('d-table-structure', '表格由行和单元格组成：表头 th、数据 td', 197,
    panel(12, 16, 456, 163, '<table>') + box(28, 55, 233, 102, { radius: 0 }) +
    box(28, 55, 233, 34, { fill: light, radius: 0 }) + path('M143 55V157 M28 123H261', line) +
    label(41, 79, '姓名') + label(156, 79, '分数') + text(41, 112, '小林') + text(156, 112, '96') +
    text(41, 146, '小周') + text(156, 146, '92') + arrow(281, 72, 264, 72) + arrow(281, 106, 264, 106) +
    code(291, 78, '<th>') + text(349, 78, '表头单元格', { size: 16 }) + code(291, 112, '<td>') +
    text(349, 112, '数据单元格', { size: 16 }) + code(291, 145, '<tr>') + text(349, 145, '一行单元格', { size: 16 }));

  diagram('d-table-span', 'colspan 沿水平方向跨列，rowspan 沿垂直方向跨行', 207,
    panel(12, 16, 222, 173, 'colspan="2"') + panel(246, 16, 222, 173, 'rowspan="2"') +
    box(27, 55, 192, 80, { radius: 0 }) + box(27, 55, 192, 40, { fill: light, radius: 0 }) +
    path('M123 95V135', line) + arrow(61, 75, 184, 75) +
    box(261, 55, 192, 80, { radius: 0 }) + box(261, 55, 96, 80, { fill: light, radius: 0 }) +
    path('M357 95H453', line) + arrow(309, 69, 309, 121) +
    text(28, 164, '一个单元格占两列', { size: 16 }) + text(262, 164, '一个单元格占两行', { size: 16 }));

  diagram('d-form-basic', '表单域包含文本框、密码框、提交与重置按钮', 217,
    panel(12, 16, 456, 183, '<form>') + label(28, 80, '文本框') + label(28, 124, '密码框') +
    box(110, 55, 146, 34, { fill: pale }) + text(127, 78, '小林', { size: 16 }) +
    box(110, 99, 146, 34, { fill: pale }) + text(127, 122, '••••••', { size: 16 }) +
    code(273, 78, 'type="text"', 15) + code(273, 122, 'type="password"', 15) +
    box(110, 147, 82, 35, { fill: blue, stroke: blue }) + text(151, 171, '提交', { fill: white, anchor: 'middle' }) +
    box(204, 147, 82, 35, { fill: pale }) + text(245, 171, '重置', { anchor: 'middle' }));

  diagram('d-form-controls', '单选框、复选框、关联标签、下拉列表与文本域的控件效果', 260,
    panel(12, 16, 222, 127, '单选框 radio') + panel(246, 16, 222, 127, '复选框 checkbox') +
    circle(38, 69, 8, white, blue) + circle(38, 69, 4) + text(55, 75, '上午', { size: 16 }) +
    circle(110, 69, 8, white, blue) + text(127, 75, '下午', { size: 16 }) +
    code(27, 108, 'for="am" → id="am"', 14) + text(27, 130, '点击 label 可选中控件', { size: 14 }) +
    box(261, 61, 16, 16, { fill: blue, stroke: blue, radius: 3 }) + path('M264 69L268 73L274 65', white) +
    text(285, 75, 'HTML', { size: 16 }) + box(261, 92, 16, 16, { fill: blue, stroke: blue, radius: 3 }) +
    path('M264 100L268 104L274 96', white) + text(285, 106, 'CSS', { size: 16 }) +
    panel(12, 153, 222, 91, '下拉列表 <select>') + panel(246, 153, 222, 91, '文本域 <textarea>') +
    box(26, 196, 194, 34, { fill: pale }) + text(38, 219, '请选择班级', { size: 15 }) + path('M191 209l7 7 7-7') +
    box(260, 196, 194, 34, { fill: pale }) + text(272, 219, '输入留言…', { size: 15 }) + path('M440 224l8-8 M445 225l4-4', line));

  window.DIAGRAMS = diagrams;
  function formatCaption(value) {
    return escapeHtml(value).replace(/`([^`\r\n]+)`/g, '<code class="inline-code">$1</code>');
  }

  window.renderDiagram = function (diagramValue) {
    const item = typeof diagramValue === 'string' ? { id: diagramValue } : diagramValue || {};
    const diagram = diagrams[item.id];
    const caption = item.caption || diagram?.title || item.id || '教学示意图';
    const id = `diagram-title-${++titleId}`;
    if (!diagram) {
      return `<figure class="diagram diagram-fallback"><svg viewBox="0 0 48 48" role="img" aria-labelledby="${id}"><title id="${id}">教学示意图</title>${box(4, 4, 40, 40, { fill: light })}${path('M14 29l8-9 6 6 6-8')}${circle(15, 16, 2)}</svg><figcaption>${formatCaption(caption)}</figcaption></figure>`;
    }
    return `<figure class="diagram"><svg viewBox="0 0 480 ${diagram.height}" role="img" aria-labelledby="${id}"><title id="${id}">${escapeHtml(diagram.title)}</title>${diagram.content}</svg><figcaption>${formatCaption(caption)}</figcaption></figure>`;
  };
})();
