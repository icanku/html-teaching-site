/* 第 3 章 HTML 常用标签（本篇：3.3.1 列表 ~ 3.4.8 文本域，教材 p35–p42）
 * 说明：本文件为纯经典脚本，依赖 index.html 中先加载 meta.js、本文件，后加载 lessons.js。
 * 依赖图解（js/diagrams.js）：d-list-types、d-table-structure、d-table-span、d-form-basic、d-form-controls。
 */
window.COURSE_PARTS = window.COURSE_PARTS || [];
window.COURSE_PARTS.push(
  {
    id: "l09",
    chapter: "ch3",
    section: "3.3.1 列表",
    page: "p35",
    duration: "1 课时（45分钟）",
    title: "列表：无序列表、有序列表与描述列表",
    objectives: [
      "能根据内容的有无先后顺序，正确选用无序列表 `<ul>`、有序列表 `<ol>` 或描述列表 `<dl>`。",
      "能写出三种列表的完整结构，并规范地把子列表嵌套在 `<li>` 内部。",
      "能找出 `<li>` 写在列表之外、嵌套位置错误等问题并改正。"
    ],
    knowledge: [
      {
        id: "k09-1",
        title: "无序列表 ul 与列表项 li",
        explanation:
          "列表是把若干条同类内容按顺序排在一起的写法。无序列表表示「这些项目之间没有先后顺序」，例如菜单、新闻条目、商品卖点，换一种顺序说意思不变。它由外层容器 `<ul>`（unordered list，无序列表）和一串列表项 `<li>`（list item，列表项）组成：每个 `<li>` 就是列表里的一条，`<li>` 只能写在 `<ul>`（或 `<ol>`）内部，文字内容写在 `<li>` 与 `</li>` 之间。浏览器渲染时会自动给每个 `<li>` 前面加上一个圆点符号（项目符号），并在上下增加一点间距，提示这是一组并列的项目。项目符号的样式属于外观，按教材安排在第 5 章的 CSS 列表样式中设置，现阶段不用管，HTML 只管把「这是一组条目」的结构表达清楚。",
        syntax:
          "<ul>\n  <li>第一条内容</li>\n  <li>第二条内容</li>\n  <li>第三条内容</li>\n</ul>",
        diagram: {
          id: "d-list-types",
          caption: "三种列表效果对照：无序列表显示圆点、有序列表显示编号、描述列表显示「术语—解释」的错行结构"
        },
        code_example:
          "<!-- 无序列表：网页导航菜单的常见写法 -->\n<ul>\n  <li><a href=\"#\">首页</a></li>\n  <li><a href=\"#\">课程介绍</a></li>\n  <li><a href=\"#\">联系我们</a></li>\n</ul>",
        key_points: [
          "`<ul>` 是无序列表容器，内部只能直接放 `<li>`，不能直接写普通文字。",
          "一条内容一个 `<li>`，每条 `<li>` 都要成对闭合。",
          "浏览器默认给 `<ul>` 的每个列表项加圆点符号，样式改动留给 CSS。"
        ],
        pitfalls: [
          {
            wrong: "<li>首页</li>\n<li>课程介绍</li>",
            right: "<ul>\n  <li>首页</li>\n  <li>课程介绍</li>\n</ul>",
            note: "`<li>` 直接写在页面里、没有被 `<ul>`（或 `<ol>`）包住，脱离了列表结构，浏览器只会把文字当成普通段落显示，列表符号和层级都会丢失。"
          }
        ]
      },
      {
        id: "k09-2",
        title: "有序列表 ol 与 type、start 属性",
        explanation:
          "有序列表表示「这些项目有先后顺序」，例如操作步骤、成绩排名、章的节次顺序，调换顺序意思就会改变。写法与无序列表几乎一样，只是外层容器换成 `<ol>`（ordered list，有序列表），里面同样是若干 `<li>`。浏览器会自动给每个 `<li>` 前加上序号 1、2、3……，序号由浏览器自动生成和维护，不需要手写数字，删掉中间一条时后面的序号会自动重排。`<ol>` 有两个常用属性：`type` 指定序号样式，取值 1（默认阿拉伯数字）、A（大写字母）、a（小写字母）、I（大写罗马数字）、i（小写罗马数字）；`start` 指定从几开始计数，例如 `start=\"3\"` 让第一项从 3 开始编号。",
        syntax: "<ol type=\"1 | A | a | I | i\" start=\"起始序号\">\n  <li>第一步</li>\n  <li>第二步</li>\n</ol>",
        code_example: "<!-- 有序列表：自上而下的操作步骤 -->\n<ol>\n  <li>新建记事本文件</li>\n  <li>输入 HTML 代码</li>\n  <li>保存为 UTF-8 编码的 .html 文件</li>\n</ol>",
        key_points: [
          "`<ol>` 用于有先后顺序的内容，`<li>` 仍是唯一的列表项标签。",
          "序号由浏览器自动生成，不要手写「1.」或「①」。",
          "`<ol type=\"A\" start=\"3\">` 的序号从大写字母 C 开始。"
        ],
        pitfalls: [
          {
            wrong: "<ol>\n  1. 新建文件\n  2. 输入代码\n</ol>",
            right: "<ol>\n  <li>新建文件</li>\n  <li>输入代码</li>\n</ol>",
            note: "有序列表的序号是浏览器生成的，手写数字既不是合法的列表项，还会和自动序号重复显示。"
          }
        ]
      },
      {
        id: "k09-3",
        title: "描述列表 dl、dt 与 dd",
        explanation:
          "描述列表（也叫定义列表）用来呈现「术语 — 解释」这一对多的说明关系，例如名词解释、常见问题与解答、商品的规格名与规格值。它不使用项目符号，外层容器是 `<dl>`（description list，描述列表），内部成对出现的是 `<dt>`（description term，描述项名称）和 `<dd>`（description description，详细描述）。一个 `<dt>` 后面可以跟一个或多个 `<dd>`；成对的两者会自动缩进错行显示，`<dt>` 顶格、`<dd>` 向右缩进，看上去就是「左边是名称、右边是解释」的效果。`<dl>` 内部应当只放 `<dt>` 和 `<dd>`，不要直接写普通文字。",
        syntax: "<dl>\n  <dt>术语或名称</dt>\n  <dd>对它的解释说明</dd>\n</dl>",
        code_example:
          "<!-- 描述列表：教材里的名词解释，一个术语配一条解释 -->\n<dl>\n  <dt>HTML</dt>\n  <dd>超文本标记语言，用来描述网页的结构与内容。</dd>\n  <dt>CSS</dt>\n  <dd>层叠样式表，用来控制网页的外观。</dd>\n</dl>",
        key_points: [
          "`<dl>` 是描述列表容器，`<dt>` 写名称，`<dd>` 写解释。",
          "一个 `<dt>` 可以对应一个或多个 `<dd>`，但顺序必须是先 `dt` 后 `dd`。",
          "描述列表默认没有项目符号，靠缩进体现「名称—解释」关系。"
        ],
        pitfalls: [
          {
            wrong: "<dl>\n  <dd>用来描述网页结构。</dd>\n  <dt>HTML</dt>\n</dl>",
            right: "<dl>\n  <dt>HTML</dt>\n  <dd>用来描述网页结构。</dd>\n</dl>",
            note: "解释写在名称前面没有描述对象，正确的顺序是先 `<dt>` 后 `<dd>`。"
          }
        ],
        confusions: [
          {
            a: "<dt>",
            b: "<dd>",
            diff: "`<dt>` 是「要解释的那一项」的名称/术语，写在上方且不缩进；`<dd>` 是对它的详细描述，显示在下方并向右缩进。"
          }
        ]
      },
      {
        id: "k09-4",
        title: "列表嵌套与常见结构错误",
        explanation:
          "列表可以嵌套，用来表达「条目下的子条目」，例如大纲、多层菜单、分类目录。嵌套的硬性规定只有一条：子列表必须完整地写在某一项的 `<li>` 内部，也就是写在 `<li>` 与 `</li>` 之间，放在某个 `<li>` 内容之后，而不是放在 `<ul>` 和第一个 `<li>` 之间，更不能放到外层列表之外。同理，`<ul>` 的直接子元素只能是 `<li>`，普通文字必须包在 `<li>` 里。写完后按缩进检查一遍：外层 `<li>` 的开始与结束标签要包住整块子列表，形成层层递进的树形结构，浏览器才会把子项显示为缩进的下级项目。",
        syntax: "<ul>\n  <li>第一项\n    <ul>\n      <li>子项 1</li>\n      <li>子项 2</li>\n    </ul>\n  </li>\n  <li>第二项</li>\n</ul>",
        code_example:
          "<!-- 嵌套列表：子列表写在父级 li 的内部，关闭后父级 li 再结束 -->\n<ul>\n  <li>第3章 HTML 常用标签\n    <ul>\n      <li>3.3 列表、表格</li>\n      <li>3.4 表单</li>\n    </ul>\n  </li>\n  <li>第4章 CSS 语法</li>\n</ul>",
        key_points: [
          "子列表写在父级 `<li>` 内部，父级 `<li>` 的最后才写 `</li>`。",
          "`<ul>`、`<ol>` 的直接子元素只应是 `<li>`，普通文字要包进 `<li>`。",
          "嵌套层次用缩进体现，缩进乱了嵌套多半也乱了。"
        ],
        pitfalls: [
          {
            wrong: "<ul>\n  <ul>\n    <li>子项</li>\n  </ul>\n  <li>第一项</li>\n</ul>",
            right: "<ul>\n  <li>第一项\n    <ul>\n      <li>子项</li>\n    </ul>\n  </li>\n</ul>",
            note: "子列表没有放进任何 `<li>` 里，成了外层 `<ul>` 的直接子元素，既不属于哪一项，也会造成列表结构错乱。"
          },
          {
            wrong: "<ul>\n  <li>第一项</li>\n  <ul>\n    <li>子项</li>\n  </ul>\n</ul>",
            right: "<ul>\n  <li>第一项\n    <ul>\n      <li>子项</li>\n    </ul>\n  </li>\n</ul>",
            note: "先把父级 `<li>` 关掉了，子列表才出现，此时它挂在 `<ul>` 上而不是某一项之下，语义上不再是从属关系。"
          }
        ],
        confusions: [
          {
            a: "同级列表项",
            b: "嵌套子列表",
            diff: "同级项是并列的 `<li>`，前一个 `<li>` 关闭后才出现下一个；子列表则写在前一个 `<li>` 的内部、`</li>` 之前，需要多包一层 `<ul>` 或 `<ol>`。"
          }
        ],
        memory_tip: "列表三层套：「外层容器 `<ul>`/`<ol>` 装格子，格子 `<li>` 装内容，子列表也住进格子」。"
      }
    ],
    demo: {
      title: "本节综合示例：同一页面里的三种列表与嵌套结构",
      code:
        "<!DOCTYPE html>\n<html lang=\"zh-CN\">\n  <head>\n    <meta charset=\"UTF-8\">\n    <title>3.3.1 列表示例</title>\n  </head>\n  <body>\n    <h2>第 3 章学习路线（无序列表）</h2>\n    <ul>\n      <li>文本与超链接</li>\n      <li>图像、音频、视频</li>\n      <li>列表与表格\n        <ul>\n          <li>3.3.1 列表</li>\n          <li>3.3.2 表格</li>\n        </ul>\n      </li>\n      <li>表单</li>\n    </ul>\n\n    <h2>制作网页的三个步骤（有序列表）</h2>\n    <ol>\n      <li>新建 HTML 文件并写入骨架</li>\n      <li>在 body 中填写内容标签</li>\n      <li>用浏览器打开并检查效果</li>\n    </ol>\n\n    <h2>本章术语（描述列表）</h2>\n    <dl>\n      <dt>列表</dt>\n      <dd>把若干条同类内容按顺序排列的结构。</dd>\n      <dt>表格</dt>\n      <dd>按行和列组织数据的结构。</dd>\n    </dl>\n  </body>\n</html>",
      effect_note:
        "用浏览器打开后，页面自上而下出现三组内容：第一组的每个条目前有一个圆点，其中「列表与表格」下面还有缩进一级的圆点子项；第二组的条目自动编号 1、2、3；第三组的「列表」「表格」顶格显示，各自的解释文字在下方并向右缩进。整页没有用到任何样式代码，所有排版效果都来自标签本身。"
    },
    exercises: [
      {
        id: "e09-1",
        type: "单选",
        difficulty: "基础",
        stem: "表示「有先后顺序」的一组内容，应使用下列哪组标签？",
        options: ["<ul> 与 <li>", "<ol> 与 <li>", "<dl> 与 <dt>、<dd>", "<table> 与 <td>"],
        answer: "<ol> 与 <li>",
        analysis: "`<ol>` 是有序列表，浏览器会自动加上 1、2、3 的序号，适合步骤、排名等有顺序要求的内容；`<ul>` 用于没有先后顺序的并列条目。",
        point_ref: "k09-2"
      },
      {
        id: "e09-2",
        type: "单选",
        difficulty: "基础",
        stem: "下列代码中，结构正确的是（ ）。",
        options: [
          "<ul>\n  <li>苹果</li>\n  <li>香蕉</li>\n</ul>",
          "<li>苹果</li>\n<li>香蕉</li>",
          "<ul>\n  苹果\n  香蕉\n</ul>",
          "<ol>\n  <ul>苹果</ul>\n  <ul>香蕉</ul>\n</ol>"
        ],
        answer: "<ul>\n  <li>苹果</li>\n  <li>香蕉</li>\n</ul>",
        analysis: "A 项外层 `<ul>` 包裹，每条内容一个 `<li>`，完全规范；B 项 `<li>` 没有列表容器；C 项普通文字直接写在 `<ul>` 中、没有 `<li>`；D 项用 `<ul>` 充当列表项，也不合法。",
        point_ref: "k09-1"
      },
      {
        id: "e09-3",
        type: "判断",
        difficulty: "基础",
        stem: "有序列表的序号 1、2、3 需要作者自己写在 <li> 里，否则浏览器不会显示。",
        options: ["正确", "错误"],
        answer: "错误",
        analysis: "有序列表的序号由浏览器根据 `<li>` 的先后自动产生；手写「1.」「2.」只会得到重复的数字，属于错误习惯。",
        point_ref: "k09-2"
      },
      {
        id: "e09-4",
        type: "多选",
        difficulty: "基础",
        stem: "关于列表标签，下列选项中正确的有（ ）。",
        options: [
          "<ul> 中只能直接包含 <li>",
          "一个 <dt> 可以对应多个 <dd>",
          "<ol type=\"A\"> 显示大写字母序号",
          "<li> 只能用于 <ol>，不能用于 <ul>"
        ],
        answer: ["<ul> 中只能直接包含 <li>", "一个 <dt> 可以对应多个 <dd>", "<ol type=\"A\"> 显示大写字母序号"],
        analysis: "A、B、C 均正确；D 错误，`<li>` 是 `<ul>` 与 `<ol>` 共用的列表项标签，两种列表都要用它。",
        point_ref: "k09-3"
      },
      {
        id: "e09-5",
        type: "填空",
        difficulty: "基础",
        stem: "在下面的描述列表中填入标签，使「HTML」与其解释正确配对。",
        code_snippet: "<____>\n  <____>HTML</dt>\n  <dd>超文本标记语言</dd>\n</dl>",
        answer: ["dl", "dt"],
        analysis: "描述列表的外层容器是 `<dl>`，每一项的名称用 `<dt>`、解释用 `<dd>`；从行尾已有的 `</dt>` 和 `</dl>` 也能反推出对应的开始标签。",
        point_ref: "k09-3"
      },
      {
        id: "e09-6",
        type: "代码补全",
        difficulty: "基础",
        stem: "把「第1章」作为父项，「1.1 概述」「1.2 网站与网页」作为它的子项补全，要求嵌套位置正确。",
        code_snippet: "<ul>\n  <li>第1章 Web前端开发基础\n    ____\n      <li>1.1 概述</li>\n      <li>1.2 网站与网页</li>\n    </ul>\n  ________\n  <li>第2章 HTML 语法</li>\n</ul>",
        answer: ["<ul>", "</li>"],
        analysis: "子列表需要多包一层 `<ul>` 容器；子列表结束后，父项「第1章」的 `<li>` 必须用 `</li>` 关闭，父项的关闭标签写在整个子列表之后。",
        point_ref: "k09-4"
      }
    ],
    summary: [
      "无序列表用 `<ul>` 包住若干个 `<li>`，浏览器自动加圆点，适合无先后顺序的并列条目。",
      "有序列表用 `<ol>`，序号由浏览器自动生成，可用 `type`、`start` 调整样式和起始值。",
      "描述列表用 `<dl>`，`<dt>` 写名称、`<dd>` 写解释，呈现「术语—说明」关系。",
      "`<ul>`、`<ol>` 的直接子元素只能是 `<li>`；嵌套的子列表必须写在父级 `<li>` 内部。",
      "列表符号、缩进等外观效果属于 CSS 的工作，HTML 只负责表达结构。"
    ],
    next_hint: "列表擅长把内容「排成一列」，遇到需要按行和列对照的数据，就要用下一节的表格：先有行 `<tr>`，再有格 `<th>`、`<td>`。",
    prev: "l08",
    next: "l10"
  },
  {
    id: "l10",
    chapter: "ch3",
    section: "3.3.2 表格",
    page: "p37",
    duration: "1 课时（45分钟）",
    title: "表格：用行列组织数据，用 colspan 与 rowspan 合并单元格",
    objectives: [
      "能说出 `<table>`、`<caption>`、`<tr>`、`<th>`、`<td>` 的作用，并按「表 → 行 → 格」的顺序写出完整表格。",
      "能用 `colspan` 横向合并、用 `rowspan` 纵向合并单元格，并删去被占用的多余单元格。",
      "能找出漏写 `<tr>`、合并后列数错位等结构问题并改正。"
    ],
    knowledge: [
      {
        id: "k10-1",
        title: "表格的基本结构：table、tr、th、td",
        explanation:
          "表格用于把数据按行和列组织起来，便于对照阅读，例如成绩单、价目表、排班表。一张表由四个层次组成：最外层是表格容器 `<table>`（table，表格）；里面一行一个 `<tr>`（table row，表格行）；行里面一个格一个单元格，其中 `<th>`（table header，表头单元格）用于列标题或行标题，浏览器默认把其中的文字加粗居中；`<td>`（table data，数据单元格）用于存放普通数据。表格的书写顺序永远是「表格 → 行 → 格」：`<tr>` 是 `<table>` 的直接子元素，`<th>`、`<td>` 只能写在 `<tr>` 内部，普通文字也要放进单元格。教材中用 `border=\"1\"` 属性给表格加上一格一格的边框，是为了让初学者看清行列结构；边框的粗细、颜色属于外观，后续交由 CSS 控制（第 5 章表格样式）。",
        syntax:
          "<table border=\"1\">\n  <tr>\n    <th>表头1</th>\n    <th>表头2</th>\n  </tr>\n  <tr>\n    <td>数据1</td>\n    <td>数据2</td>\n  </tr>\n</table>",
        diagram: {
          id: "d-table-structure",
          caption: "表格层级解剖：`<table>` 包含若干 `<tr>` 行，每行包含若干 `<th>`/`<td>` 单元格"
        },
        code_example:
          "<!-- 两行三列的成绩表：第一行用 th 做表头，数据行用 td -->\n<table border=\"1\">\n  <tr>\n    <th>姓名</th>\n    <th>课程</th>\n    <th>成绩</th>\n  </tr>\n  <tr>\n    <td>张三</td>\n    <td>HTML</td>\n    <td>92</td>\n  </tr>\n</table>",
        key_points: [
          "结构顺序：`<table>` → `<tr>` 行 → `<th>`/`<td>` 格。",
          "`<th>` 放表头，文字默认加粗居中；`<td>` 放普通数据。",
          "`<tr>` 只能直接写在 `<table>` 里，`<td>` 只能写在 `<tr>` 里。",
          "每一行的单元格个数相同，表格才不会歪；`border=\"1\"` 只为看清结构。"
        ],
        pitfalls: [
          {
            wrong: "<table border=\"1\">\n  <td>张三</td>\n  <td>92</td>\n</table>",
            right: "<table border=\"1\">\n  <tr>\n    <td>张三</td>\n    <td>92</td>\n  </tr>\n</table>",
            note: "漏掉 `<tr>` 直接把 `<td>` 写进 `<table>`，单元格没有所属的行，浏览器会自行纠正，但行列关系已不可控。"
          },
          {
            wrong: "<tr>\n  <th>姓名</th>\n  <td>李四</td>\n</tr>",
            right: "<tr>\n  <th>姓名</th>\n  <th>分数</th>\n</tr>\n<tr>\n  <td>李四</td>\n  <td>88</td>\n</tr>",
            note: "表头与数据混在同一行，表头行应只放 `<th>`，数据行放 `<td>`。"
          }
        ],
        memory_tip: "表格三步走：「先有表 `<table>`，再切行 `<tr>`，最后填格 `<th>`/`<td>`」——格子永远长在行里。"
      },
      {
        id: "k10-2",
        title: "表格标题 caption 与语义分组 thead、tbody、tfoot",
        explanation:
          "`<caption>` 是表格标题，写在 `<table>` 开始标签之后、第一行 `<tr>` 之前，每个 `<table>` 最多一个，浏览器会把它居中显示在表格正上方。它是表格的标题而不是页面的标题，所以不该用 `<h2>` 去代替。当表格较长时，还可以用 `<thead>`、`<tbody>`、`<tfoot>` 把表格行按语义分成三组：表头区、主体数据区、表尾汇总区（例如合计行）。这三个标签要包住整组 `<tr>`，顺序是先 `<thead>`、再 `<tbody>`、最后 `<tfoot>`，且一个表格里 `<tbody>` 可以出现多次（用于分段），而 `<thead>` 与 `<tfoot>` 各一个。初学者先掌握 `caption` 和 `thead`、`tbody` 的写法即可，它们不改变表格的行列结构，主要是让结构更清晰、便于后续样式与脚本处理。",
        syntax:
          "<table border=\"1\">\n  <caption>订单列表</caption>\n  <thead>\n    <tr><th>订单号</th><th>商品</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>001</td><td>鼠标</td></tr>\n  </tbody>\n  <tfoot>\n    <tr><td>合计</td><td>1 件</td></tr>\n  </tfoot>\n</table>",
        code_example:
          "<!-- caption 写标题，thead 包表头行，tbody 包数据行 -->\n<table border=\"1\">\n  <caption>2021 级课程表</caption>\n  <thead>\n    <tr>\n      <th>时间</th>\n      <th>课程</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>周一 1-2 节</td>\n      <td>Web 前端开发</td>\n    </tr>\n  </tbody>\n</table>",
        key_points: [
          "`<caption>` 紧跟在 `<table>` 之后，是表格标题，居中显示在表格上方。",
          "`<thead>`、`<tbody>`、`<tfoot>` 包住的是一整组 `<tr>`，不能只包一部分单元格。",
          "分组只改变结构的语义，表格的行列数量与显示效果不变。"
        ],
        pitfalls: [
          {
            wrong: "<table border=\"1\">\n  <tr>\n    <th>姓名</th>\n  </tr>\n  <caption>成绩表</caption>\n</table>",
            right: "<table border=\"1\">\n  <caption>成绩表</caption>\n  <tr>\n    <th>姓名</th>\n  </tr>\n</table>",
            note: "`<caption>` 必须写在第一行之前，写在行后面既不规范，显示位置也可能不符合预期。"
          }
        ],
        confusions: [
          {
            a: "<caption> 表格标题",
            b: "<h2> 页面标题",
            diff: "`<caption>` 只描述这一张表格，固定出现在表格上方，属于表格的一部分；`<h2>` 描述的是页面中的一段内容，出现在正文的任意位置。"
          }
        ]
      },
      {
        id: "k10-3",
        title: "合并单元格：colspan 跨列、rowspan 跨行",
        explanation:
          "有时一个单元格要占好几列或好几行，例如表头的「联系方式」横跨「电话」和「邮箱」两列，或「备注」纵向占三行。这时用合并属性写在目标单元格 `<th>` 或 `<td>` 的开始标签里：`colspan=\"n\"` 表示横跨 n 列（column 是列，横向合并），`rowspan=\"n\"` 表示纵跨 n 行（row 是行，纵向合并）。合并的关键是「删去被占用的单元格」：一个格跨了 2 列，就相当于替身后的格子占位，后面那一行里对应的 `<td>` 必须删掉；跨 2 行，下面那一行就少写一个格。如果只加属性不删多余单元格，那一行就会多出格子，出现整列错位、表格歪斜。检查办法是数一数每一行的格子宽度之和（跨列数相加），各行应当相等。",
        syntax:
          "<tr>\n  <td colspan=\"2\">横向占两列</td>\n</tr>\n<tr>\n  <td rowspan=\"2\">纵向占两行</td>\n  <td>右侧数据</td>\n</tr>\n<tr>\n  <td>右侧下一行数据</td>\n</tr>",
        diagram: {
          id: "d-table-span",
          caption: "合并示意：`colspan=\"2\"` 让一个格横向并掉两列；`rowspan=\"2\"` 让一个格纵向并掉两行，被占位置不再重复写单元格"
        },
        code_example:
          "<!-- 第一行「联系方式」横跨两列；左列「张三」纵跨两行 -->\n<table border=\"1\">\n  <tr>\n    <th rowspan=\"2\">姓名</th>\n    <th colspan=\"2\">联系方式</th>\n  </tr>\n  <tr>\n    <th>电话</th>\n    <th>邮箱</th>\n  </tr>\n  <tr>\n    <td rowspan=\"2\">张三</td>\n    <td>1234567</td>\n    <td>zs@example.com</td>\n  </tr>\n  <tr>\n    <td>7654321</td>\n    <td>zs2@example.com</td>\n  </tr>\n</table>",
        key_points: [
          "`colspan` 管列（横向），`rowspan` 管行（纵向），属性值是要占的格数。",
          "合并后必须删掉被占位置上的多余 `<td>`/`<th>`，否则整行错位。",
          "每行的宽度之和（跨列数相加）应相等，可用它自检表格是否对齐。"
        ],
        pitfalls: [
          {
            wrong: "<tr>\n  <td colspan=\"2\">A</td>\n  <td>B</td>\n</tr>",
            right: "<tr>\n  <td colspan=\"2\">A</td>\n</tr>",
            note: "第一格已经占了两列，再写 `<td>B</td>` 就变成三列，与其它行对不齐，B 会被挤到表格外。"
          },
          {
            wrong: "rowspan=\"2\" 写在下一行的 <td> 上",
            right: "rowspan=\"2\" 写在要向下合并的那个起始单元格上",
            note: "`rowspan` 写在要占位的那个格上，并且只写一次，被它覆盖的下面那一行对应格要删掉。"
          }
        ],
        confusions: [
          {
            a: "colspan（跨列）",
            b: "rowspan（跨行）",
            diff: "`col` 是「列」，`colspan=\"2\"` 让这个格向右横着并掉两列；`row` 是「行」，`rowspan=\"2\"` 让这个格向下竖着占两行。"
          }
        ],
        memory_tip: "「col 是列横着并，row 是行竖着并」——并完了记得把被占的那个格删掉。"
      },
      {
        id: "k10-4",
        title: "表格的常见结构错误与检查方法",
        explanation:
          "表格出错往往不是标签写错，而是层次乱了。最常见的三种情况：一是漏写 `<tr>`，把 `<td>` 直接放进 `<table>`；二是结束标签缺失或位置错误，例如 `</tr>` 写到了内层 `<td>` 之前；三是合并单元格后忘记删去多余的格，导致某一行比别的行多出几列。检查时可以这样核对：同一张表里每个 `<tr>` 中 `<td>` 与 `<th>` 的个数（连同 `colspan` 的跨列数）应当一致；`<tbody>`、`<thead>` 内应当是完整的 `<tr>` 而不是零散的 `<td>`；表格数据格内可以再放列表、段落、图像，但不能再直接放 `<tr>`。用浏览器打开对照 `border=\"1\"` 显示的格子，逐行数格，是初学者最有效的排查方式。",
        code_example:
          "<!-- 正确的嵌套：tr 里放 td；单元格内可以再放列表等其它元素 -->\n<table border=\"1\">\n  <tr>\n    <th>课程</th>\n    <th>内容要点</th>\n  </tr>\n  <tr>\n    <td>第3章</td>\n    <td>\n      <ul>\n        <li>列表与表格</li>\n        <li>表单</li>\n      </ul>\n    </td>\n  </tr>\n</table>",
        key_points: [
          "每个 `<tr>` 的格子数（含跨列数）应完全相等。",
          "单元格里可以放段落、列表、图像等元素，但不能再直接放 `<tr>`。",
          "用 `border=\"1\"` 让边框显现，逐行数格子是最快的排查方法。"
        ],
        pitfalls: [
          {
            wrong: "<tr>\n  <td>甲</td>\n  <td>乙</td>\n  </tr>\n  <td>丙</td>\n</tr>",
            right: "<tr>\n  <td>甲</td>\n  <td>乙</td>\n</tr>\n<tr>\n  <td>丙</td>\n  <td>丁</td>\n</tr>",
            note: "结束标签位置写错、把下一行的数据挤进上一行，会直接破坏行列对应关系。"
          }
        ],
        links: [
          {
            text: "表格里的单元格可以内含列表，回顾上一节的列表结构",
            targetLesson: "l09"
          }
        ]
      }
    ],
    demo: {
      title: "本节综合示例：带标题、表头与合并单元格的课程信息表",
      code:
        "<!DOCTYPE html>\n<html lang=\"zh-CN\">\n  <head>\n    <meta charset=\"UTF-8\">\n    <title>3.3.2 表格示例</title>\n  </head>\n  <body>\n    <h2>本学期前端课程安排</h2>\n    <!-- border=\"1\" 只为看清行列，边框外观后续交由 CSS 控制 -->\n    <table border=\"1\">\n      <caption>2021 级前端课程信息表</caption>\n      <thead>\n        <tr>\n          <th rowspan=\"2\">周次</th>\n          <th colspan=\"2\">课程内容</th>\n        </tr>\n        <tr>\n          <th>章节</th>\n          <th>课时</th>\n        </tr>\n      </thead>\n      <tbody>\n        <tr>\n          <td rowspan=\"2\">第 3 周</td>\n          <td>3.3 列表、表格</td>\n          <td>2</td>\n        </tr>\n        <tr>\n          <td>3.4 表单</td>\n          <td>2</td>\n        </tr>\n        <tr>\n          <td>第 4 周</td>\n          <td>4.1 CSS 概述</td>\n          <td>2</td>\n        </tr>\n      </tbody>\n      <tfoot>\n        <tr>\n          <td colspan=\"3\">合计：6 课时</td>\n        </tr>\n      </tfoot>\n    </table>\n  </body>\n</html>",
      effect_note:
        "浏览器打开后：表格上方居中显示标题「2021 级前端课程信息表」；第一行中「周次」竖向占两行，「课程内容」横向横跨两列；第二行是「章节」「课时」两个表头；数据区里「第 3 周」纵跨两行，对应两门内容；最后一行「合计：6 课时」横跨三列。因为是 `border=\"1\"`，每个格子都有细边框，可以数一数：每行的跨列数相加都是 3 列。若某一列突然变宽或数据跑到表格外，基本就是合并后多写或少写了单元格。"
    },
    exercises: [
      {
        id: "e10-1",
        type: "单选",
        difficulty: "基础",
        stem: "在表格中，用于容纳一列列标题（表头）的单元格标签是（ ）。",
        options: ["<td>", "<th>", "<tr>", "<caption>"],
        answer: "<th>",
        analysis: "`<th>` 是表头单元格，内容默认加粗居中；`<td>` 是数据单元格；`<tr>` 是行；`<caption>` 是表格标题。",
        point_ref: "k10-1"
      },
      {
        id: "e10-2",
        type: "单选",
        difficulty: "基础",
        stem: "要让一个单元格横向占两列，应给它添加的属性是（ ）。",
        options: ["rowspan=\"2\"", "colspan=\"2\"", "span=\"2\"", "col=\"2\""],
        answer: "colspan=\"2\"",
        analysis: "横向合并用 `colspan`（column，列），属性值 2 表示这一格占两列；`rowspan` 是纵向跨行，`span`、`col` 都不是合并属性。",
        point_ref: "k10-3"
      },
      {
        id: "e10-3",
        type: "判断",
        difficulty: "基础",
        stem: "表格中一行内的 <td>、<th> 可以直接写在 <table> 内部，不必包在 <tr> 里。",
        options: ["正确", "错误"],
        answer: "错误",
        analysis: "`<td>`、`<th>` 必须写在 `<tr>` 内部，`<tr>` 才是 `<table>` 的直接子元素。漏写 `<tr>` 会让单元格没有所属的行，行列结构被破坏。",
        point_ref: "k10-1"
      },
      {
        id: "e10-4",
        type: "多选",
        difficulty: "基础",
        stem: "关于表格标签，下列选项中正确的有（ ）。",
        options: [
          "caption 写在 table 之后、第一行之前",
          "thead、tbody、tfoot 包住的是一整组 tr",
          "一个表格里只能有一个 caption",
          "每一行里必须同时出现 th 和 td"
        ],
        answer: ["caption 写在 table 之后、第一行之前", "thead、tbody、tfoot 包住的是一整组 tr", "一个表格里只能有一个 caption"],
        analysis: "A、B、C 正确；D 错误，表头行可以只含 `<th>`、数据行可以只含 `<td>`，并不要求同时出现。",
        point_ref: "k10-2"
      },
      {
        id: "e10-5",
        type: "填空",
        difficulty: "基础",
        stem: "补全下面的表格代码，使它成为「一行表头 + 一行数据」的两行两列结构。",
        code_snippet: "<table border=\"1\">\n  <____>\n    <th>课程</th>\n    <th>成绩</th>\n  </tr>\n  <tr>\n    <____>HTML</td>\n    <td>95</td>\n  </tr>\n</table>",
        answer: ["tr", "td"],
        analysis: "从行尾的 `</tr>` 反推出行的开始标签 `<tr>`；数据行中的普通数据用 `<td>`，与已有的 `</td>` 配对。",
        point_ref: "k10-1"
      },
      {
        id: "e10-6",
        type: "简答",
        difficulty: "基础",
        stem: "已知表格每行都是 3 列。某行代码写成 `<tr><td colspan=\"2\">A</td><td>B</td><td>C</td></tr>`，页面会出现什么问题？应如何改正？",
        answer:
          "这一行的实际列数是 2 + 1 + 1 = 4 列，比其它行的 3 列多出一列，整行会被撑宽、后面的列与上方的表头错位。原因是第一个单元格已经用 `colspan=\"2\"` 占了两列，它右侧的 B、C 又被正常占用。改正有两种：若确实要让 A 占两列，则删去一个多余单元格，写成 `<tr><td colspan=\"2\">A</td><td>B</td></tr>`；若只是普通数据行，则去掉 `colspan` 属性，写三个 `<td>`。",
        analysis: "合并单元格的核心是「占位后删格」，检查办法是数每行的跨列数之和是否与其它行一致。",
        point_ref: "k10-3"
      }
    ],
    summary: [
      "表格结构分层：`<table>` 装行 `<tr>`，行里装格 `<th>`（表头）与 `<td>`（数据）。",
      "`<caption>` 是表格标题，写在 `<table>` 之后、第一行之前；`<thead>`、`<tbody>`、`<tfoot>` 用于把行按语义分组。",
      "`colspan` 横向跨列、`rowspan` 纵向跨行，合并后必须删去被占用的多余单元格。",
      "每行的跨列数之和应相等，用 `border=\"1\"` 逐行数格子是最快的检查方法。",
      "`border` 只为看清结构，边框、对齐等外观效果由 CSS 完成。"
    ],
    next_hint: "表格用来「展示数据」，如果反过来要「收集用户填写的资料」——注册、登录、报名、留言，就该用到下一节的表单了。",
    prev: "l09",
    next: "l11"
  },
  {
    id: "l11",
    chapter: "ch3",
    section: "3.4.1 表单域、表单元素 / 3.4.2 文本框、密码框 / 3.4.3 提交按钮、重置按钮",
    page: "p38–40",
    duration: "1 课时（45分钟）",
    title: "表单入门：表单域、文本框、密码框与提交、重置按钮",
    objectives: [
      "能说出 `<form>` 表单域的作用，并正确书写 `action`、`method` 两个属性。",
      "能用 `<input type=\"text\">` 和 `<input type=\"password\">` 做出输入框，并写出它们的 `name`、`value`、`placeholder`、`maxlength`。",
      "能用 `type=\"submit\"` 与 `type=\"reset\"` 制作提交按钮和重置按钮，并把所有控件放进同一个表单域。"
    ],
    knowledge: [
      {
        id: "k11-1",
        title: "表单与表单域 form",
        explanation:
          "前面学的标签都是「把信息给别人看」，表单正好相反，用来「收集用户填写的信息」——登录、注册、搜索、问卷、留言都用表单完成。表单最外层是表单域 `<form>`（form，表单），它像一个大箱子，把要一起提交的控件全部装在里面，并规定这些数据「送到哪里、用什么方式送」。`<form>` 的两个核心属性是：`action`，指定提交地址（数据交给哪个页面或程序处理）；`method`，指定提交方式，常用 `get` 和 `post`。`get` 会把填写的数据直接拼在地址栏的 URL 后面，长度有限、内容可见，适合搜索这类不敏感、数据量小的场合；`post` 把数据放在请求正文里发送，不出现在地址栏，适合登录、注册等有敏感信息或数据较多的场合。教材 3.4.1 节把 `<form>` 内的各类控件统称为表单元素，`<input>` 是最常用的一种。",
        syntax: "<form action=\"提交地址\" method=\"get|post\">\n  ...表单元素（输入框、按钮等）...\n</form>",
        diagram: {
          id: "d-form-basic",
          caption: "表单基本结构：`<form>` 表单域把文本框、密码框、提交与重置按钮包在一起，提交时按 `action`、`method` 送往服务器"
        },
        code_example:
          "<!-- 一个最小的表单：表单域 + 一个文本框 -->\n<form action=\"register.php\" method=\"post\">\n  <label for=\"username\">用户名：</label>\n  <input type=\"text\" id=\"username\" name=\"username\">\n</form>",
        key_points: [
          "`<form>` 是表单域，负责「包住控件 + 规定提交地址和方式」。",
          "`action` 写提交到哪个地址，`method` 写 `get` 还是 `post`。",
          "`get` 把数据拼在 URL 后（可见、长度有限），`post` 放在请求正文里（不可见、容量更大）。",
          "表单控件必须写在 `<form>` 与 `</form>` 之间，否则提交时不会被带上。"
        ],
        pitfalls: [
          {
            wrong: "<form action=\"login.php\">\n</form>\n<input type=\"text\" name=\"user\">",
            right: "<form action=\"login.php\" method=\"post\">\n  <input type=\"text\" name=\"user\">\n</form>",
            note: "输入框写在表单域外面，点提交时这个数据不属于任何表单，不会被提交，服务器也就收不到。"
          },
          {
            wrong: "<form action=\"login.php\" method=\"Get\">",
            right: "<form action=\"login.php\" method=\"get\">",
            note: "属性值建议统一小写，`get`、`post` 都按小写书写，避免养成大小写混用的习惯。"
          }
        ],
        confusions: [
          {
            a: "表单 form",
            b: "表单域",
            diff: "日常说「表单」指的是用户在页面上看到的整组填写区域（输入框、按钮合起来）；「表单域」特指用 `<form>` 标签圈定的那块范围，是提交数据的边界。"
          }
        ]
      },
      {
        id: "k11-2",
        title: "单行文本框 input type=\"text\"",
        explanation:
          "文本框用来让用户输入一行文字，例如用户名、搜索关键词、电话。写法是 `<input type=\"text\">`：`<input>` 是空元素，没有结束标签，所有信息都靠属性描述。`type` 决定控件类型，`type=\"text\"` 就是单行文本框，不写 `type` 时默认也是 text。其余常用属性有：`name`，控件的名字，提交时服务器靠它识别这份数据属于哪个字段（没有 `name` 的数据不会被提交）；`value`，输入框里预填的内容，用户可以直接修改；`placeholder`，输入框为空时显示的灰色提示文字，输入后自动消失，它只是提示、不作为数据提交；`maxlength`，允许输入的最大字符数，到达上限后无法继续输入。输入框的宽度属于外观，可以先用 `size` 属性给个大概值，精细控制由 CSS 完成。",
        syntax: "<input type=\"text\" name=\"字段名\" value=\"预填内容\" placeholder=\"提示文字\" maxlength=\"最大字符数\">",
        code_example:
          "<!-- 用户名输入框：name 决定提交的字段名，placeholder 作灰色提示，限制最多 12 个字符 -->\n<input type=\"text\" name=\"username\" placeholder=\"请输入用户名\" maxlength=\"12\">",
        key_points: [
          "`<input>` 是空元素，没有结束标签，用属性描述一切。",
          "`type=\"text\"` 是单行文本框，`name` 是提交时的字段名。",
          "`value` 预填内容（会提交），`placeholder` 只是灰字提示（不提交）。",
          "`maxlength` 限制可输入的最大字符数。"
        ],
        pitfalls: [
          {
            wrong: "<input type=\"text\" name=\"username\">用户名</input>",
            right: "<label for=\"username\">用户名</label>\n<input type=\"text\" id=\"username\" name=\"username\">",
            note: "`<input>` 是空元素，不能有内容和结束标签；要让「用户名」这几个字显示在输入框旁，应该写在输入框外面的普通文字或 `<label>` 中。"
          },
          {
            wrong: "<input type=\"txet\" name=\"user\">",
            right: "<input type=\"text\" name=\"user\">",
            note: "`type` 属性值一旦拼错，浏览器不认识，就会把它当作普通文本框处理（默认值即 text）。看着和第 1 项「差不多」，其实密码框、单选框等其它取值同样会失效，必须逐字核对拼写。"
          }
        ],
        confusions: [
          {
            a: "placeholder",
            b: "value",
            diff: "`placeholder` 是没输入时显示的灰色提示，用户开始输入就消失，且不会被提交；`value` 是输入框里的实际内容，会随表单一起提交。"
          }
        ]
      },
      {
        id: "k11-3",
        title: "密码框 input type=\"password\"",
        explanation:
          "密码框的外观和用法与文本框几乎一样，区别只在于 `type=\"password\"`：用户输入的内容会显示为一串圆点（或星号），旁人看不到具体写的是什么，适合密码、身份证号等不宜显示的内容。它与文本框共用同一批属性：`name`、`value`、`placeholder`、`maxlength` 的写法完全相同。需要特别说明的是，密码框把人输入的内容遮挡起来，只是「防止旁观者看到」，并不等于数据安全：密码在提交时仍是明文（除非站点启用了加密传输），所以密码框不能代替真正的加密措施。另外，密码框只能输入一行，不能换行、不能看多行内容。",
        syntax: "<input type=\"password\" name=\"pwd\" placeholder=\"请输入密码\" maxlength=\"16\">",
        code_example:
          "<!-- 密码框：输入内容以圆点显示，属性写法与文本框一致 -->\n<input type=\"password\" name=\"pwd\" placeholder=\"请输入密码\" maxlength=\"16\">",
        key_points: [
          "`type=\"password\"` 让输入内容显示为圆点，属性写法与文本框完全相同。",
          "遮挡只防旁人偷看，不代表数据本身已加密。",
          "`maxlength` 可以限制密码最长长度，具体规则由网站规定。"
        ],
        pitfalls: [
          {
            wrong: "用 <input type=\"text\"> 接收密码，理由是「这样用户能看清自己有没有输错」。",
            right: "用 <input type=\"password\"> 接收密码。",
            note: "明文显示密码会被附近的人看到，正式页面一律使用密码框。"
          }
        ],
        confusions: [
          {
            a: "type=\"text\" 文本框",
            b: "type=\"password\" 密码框",
            diff: "标签写法相同，只是 `type` 值不同：文本框正常显示输入的文字，密码框把文字显示成圆点；两者提交的数据格式一样。"
          }
        ],
        memory_tip: "「文本框看得见，密码框打圆点，写法只差一个 type 值」。"
      },
      {
        id: "k11-4",
        title: "提交按钮与重置按钮",
        explanation:
          "填写完成后需要按钮触发动作。两种按钮都用 `<input>` 的 `type` 属性来声明：`type=\"submit\"` 是提交按钮，点击后浏览器把表单区域内所有带 `name` 的控件数据按 `method` 指定的方式发送到 `action` 指定的地址；`type=\"reset\"` 是重置按钮，点击后把表单内的控件恢复到页面打开时的初始值（即 HTML 中写的 `value` 和默认选中状态），它不会清除到「空白」——如果输入框本来写了 `value=\"\"` 或预填了默认值，重置后回到的就是那个默认值。两种按钮上显示的文字都由 `value` 属性给出，例如 `value=\"登录\"`。`button` 上也可以写 `name`，但一般用不到。需要提醒的是：重置只是把页面上的输入恢复初始状态，提交与否、数据如何处理属于服务器程序的工作，不在本课范围内。",
        syntax: "<input type=\"submit\" value=\"提交\">\n<input type=\"reset\" value=\"重置\">",
        code_example:
          "<!-- 两个按钮：都靠 value 显示文字，没有 name 也不影响点击 -->\n<input type=\"submit\" value=\"登录\">\n<input type=\"reset\" value=\"重新填写\">",
        key_points: [
          "`type=\"submit\"` 提交表单数据，`type=\"reset\"` 把控件恢复为初始值。",
          "按钮上显示的文字用 `value` 属性设置，按钮没有内容、也没有结束标签。",
          "重置恢复的是初始值，不是「清空成空白」。",
          "按钮要写在 `<form>` 内部，提交按钮才会提交所在表单的数据。"
        ],
        pitfalls: [
          {
            wrong: "<input type=\"submit\">登录</input>",
            right: "<input type=\"submit\" value=\"登录\">",
            note: "`<input>` 是空元素，按钮上的文字只能通过 `value` 属性提供，写在标签外面会成为普通文本，不能点击。"
          },
          {
            wrong: "<input type=\"button\" value=\"提交\">",
            right: "<input type=\"submit\" value=\"提交\">",
            note: "`type=\"button\"` 生成的是普通按钮，点击后不会提交表单，只有 `submit` 才有提交行为。"
          }
        ],
        confusions: [
          {
            a: "type=\"submit\"",
            b: "type=\"reset\"",
            diff: "`submit` 把表单数据发送到服务器（提交）；`reset` 把表单内的输入恢复成初始值（撤销修改），不发送任何数据。"
          }
        ]
      }
    ],
    demo: {
      title: "本节综合示例：一个最小的登录表单",
      code:
        "<!DOCTYPE html>\n<html lang=\"zh-CN\">\n  <head>\n    <meta charset=\"UTF-8\">\n    <title>3.4.1 ~ 3.4.3 表单基础</title>\n  </head>\n  <body>\n    <h2>用户登录</h2>\n    <!-- method 为 get 时，提交后数据会拼接在地址栏的 URL 后面 -->\n    <form action=\"login.php\" method=\"get\">\n      <p>\n        <label for=\"user\">用户名：</label>\n        <input type=\"text\" id=\"user\" name=\"user\" placeholder=\"请输入用户名\" maxlength=\"12\">\n      </p>\n      <p>\n        <label for=\"pwd\">密　码：</label>\n        <input type=\"password\" id=\"pwd\" name=\"pwd\" placeholder=\"请输入密码\" maxlength=\"16\">\n      </p>\n      <p>\n        <input type=\"submit\" value=\"登录\">\n        <input type=\"reset\" value=\"重新填写\">\n      </p>\n    </form>\n  </body>\n</html>",
      effect_note:
        "浏览器打开后看到标题「用户登录」和两行输入区：第一行是「用户名：」加一个单行输入框，框内灰色提示「请输入用户名」；第二行是「密码：」加一个输入框，输入时显示为圆点；下面并排两个按钮「登录」「重新填写」。点击「重新填写」，两行输入恢复为页面打开时的状态。点击「登录」时，因为 `method=\"get\"`，浏览器地址栏会变成 `login.php?user=填的用户名&pwd=填的密码`，密码就赤裸裸地出现在地址栏里——这正是正式登录页应当改用 `method=\"post\"` 的原因；本地打开时该地址不存在，页面会提示找不到文件，属正常现象。"
    },
    exercises: [
      {
        id: "e11-1",
        type: "单选",
        difficulty: "基础",
        stem: "在 <form> 标签中，用于指定提交地址的属性是（ ）。",
        options: ["action", "method", "name", "target"],
        answer: "action",
        analysis: "`action` 指定数据提交到哪个地址；`method` 指定提交方式（get/post）；`name` 是表单自身的名字；`target` 影响在哪个窗口打开结果。",
        point_ref: "k11-1"
      },
      {
        id: "e11-2",
        type: "单选",
        difficulty: "基础",
        stem: "要做一个输入时显示为圆点、内容被遮挡的输入框，应使用（ ）。",
        options: [
          "<input type=\"text\">",
          "<input type=\"password\">",
          "<input type=\"hidden\">",
          "<textarea></textarea>"
        ],
        answer: "<input type=\"password\">",
        analysis: "`type=\"password\"` 是密码框，输入内容以圆点显示；`text` 是明文文本框，`hidden` 是看不见的隐藏域，`textarea` 是多行文本域。",
        point_ref: "k11-3"
      },
      {
        id: "e11-3",
        type: "判断",
        difficulty: "基础",
        stem: "表单中的输入框只要写了 <input type=\"text\">，即使没有写在 <form> 里，点击提交按钮也会被一起提交。",
        options: ["正确", "错误"],
        answer: "错误",
        analysis: "表单控件必须位于同一个 `<form>` 表单域内部，提交时才会作为该表单的数据被发送；写在表单域外的输入框不属于任何表单，数据不会提交。",
        point_ref: "k11-1"
      },
      {
        id: "e11-4",
        type: "多选",
        difficulty: "基础",
        stem: "关于 <input> 的属性，下列选项中正确的有（ ）。",
        options: [
          "name 是提交时的字段名，没有 name 的数据不会被提交",
          "value 可以给输入框设置预填内容",
          "placeholder 的文字在用户输入后消失，且不会被提交",
          "maxlength 的取值表示输入框在页面上的像素宽度"
        ],
        answer: [
          "name 是提交时的字段名，没有 name 的数据不会被提交",
          "value 可以给输入框设置预填内容",
          "placeholder 的文字在用户输入后消失，且不会被提交"
        ],
        analysis: "A、B、C 正确；D 错误，`maxlength` 限制的是可输入的最大字符数，不是宽度，宽度可以用 `size` 或 CSS 控制。",
        point_ref: "k11-2"
      },
      {
        id: "e11-5",
        type: "填空",
        difficulty: "基础",
        stem: "补全下面的表单代码，使它把数据以 post 方式提交到 register.php。",
        code_snippet:
          "<form ____=\"register.php\" ____=\"post\">\n  <input type=\"text\" name=\"user\">\n  <input type=\"submit\" value=\"注册\">\n</form>",
        answer: ["action", "method"],
        analysis: "`action` 指定提交地址 register.php，`method` 指定提交方式 post，两者都要写成「属性名=\"属性值\"」的完整形式。属性名拼错或漏写引号，提交时就找不到目标地址、也不按预期方式发送。",
        point_ref: "k11-1"
      },
      {
        id: "e11-6",
        type: "代码补全",
        difficulty: "基础",
        stem: "补全下面的代码，要求：密码框的字段名为 pwd，提示文字为「请输入密码」，并加上一个文字为「登录」的提交按钮。",
        code_snippet:
          "<form action=\"login.php\" method=\"post\">\n  <input type=\"____\" name=\"pwd\" placeholder=\"请输入密码\">\n  <input type=\"____\" value=\"登录\">\n</form>",
        answer: ["password", "submit"],
        analysis: "密码框的 `type` 取值为 `password`；提交按钮的 `type` 取值为 `submit`，按钮上显示的文字由 `value` 提供。",
        point_ref: "k11-4"
      }
    ],
    summary: [
      "`<form>` 是表单域，负责包住所有控件，并用 `action` 指定提交地址、`method` 指定提交方式。",
      "`get` 把数据拼接在 URL 后，适用于搜索等非敏感、少量数据；`post` 把数据放在请求正文中，适用于登录注册等敏感场景。",
      "`<input>` 是空元素，`type=\"text\"` 生成文本框，`type=\"password\"` 生成密码框，属性写法相同。",
      "`name` 决定提交时的字段名，`value` 是预填内容，`placeholder` 只是灰色提示，`maxlength` 限制输入字符数。",
      "`type=\"submit\"` 提交表单，`type=\"reset\"` 恢复初始值，按钮文字用 `value` 设置。"
    ],
    next_hint: "文本框只能输入一行文字，也不能让用户从若干选项里挑选。下一节把表单控件补齐：单选框、复选框、关联文字的 `<label>`、下拉列表、按钮和文本域。",
    prev: "l10",
    next: "l12"
  },
  {
    id: "l12",
    chapter: "ch3",
    section: "3.4.4 单选框、复选框 / 3.4.5 标签 / 3.4.6 下拉列表 / 3.4.7 按钮 / 3.4.8 文本域",
    page: "p41–42",
    duration: "1 课时（45分钟）",
    title: "表单控件（续）：单选框、复选框、label、下拉列表、按钮与文本域",
    objectives: [
      "能区分单选与复选场景，正确写出同组单选框（相同的 `name`）和复选框。",
      "能用 `<label for=\"\">` 把说明文字与控件关联，实现点击文字即可选中。",
      "能写出 `<select><option>` 下拉列表、`<button>` 按钮与 `<textarea>` 多行文本域，并用 `selected`、`checked`、`rows`/`cols` 控制默认状态与大小。"
    ],
    knowledge: [
      {
        id: "k12-1",
        title: "单选框 radio 与复选框 checkbox",
        explanation:
          "单选框用于「多选一」，例如性别、学历、付款方式；复选框用于「多选多」，例如兴趣爱好、订阅的栏目。两者都用 `<input>` 实现：`type=\"radio\"` 是单选框，显示为圆形；`type=\"checkbox\"` 是复选框，显示为方形。单选框的关键规则是「同组必须使用相同的 `name`」：浏览器把 `name` 相同的单选框视为一组，点击其中一个时，同组其它选项会自动取消；若几个单选框的 `name` 各不相同，它们就各自成组，结果是可以同时选中多个，失去「多选一」的意义。每个选项还需要 `value` 属性，提交时服务器收到的就是被选中项的 `value`；`checked` 表示页面打开时默认选中，同组单选框里最多只能设置一个 `checked`。复选框彼此独立，同名的多个复选框可以同时选中，提交时会一并发送。（选项前面的圆形、方形标记是浏览器默认外观，样式调整属于 CSS 范畴。）",
        syntax:
          "<input type=\"radio\" name=\"同组名\" value=\"选项值\" checked>\n<input type=\"checkbox\" name=\"同组名\" value=\"选项值\">",
        diagram: {
          id: "d-form-controls",
          caption: "表单控件总览：单选框（圆形，多选一）、复选框（方形，多选多）、label、下拉列表、按钮与多行文本域"
        },
        code_example:
          "<!-- 性别：互斥的单选组；爱好：可多选的复选框 -->\n<p>性别：\n  <input type=\"radio\" name=\"sex\" value=\"male\" checked> 男\n  <input type=\"radio\" name=\"sex\" value=\"female\"> 女\n</p>\n<p>爱好：\n  <input type=\"checkbox\" name=\"hobby\" value=\"read\"> 阅读\n  <input type=\"checkbox\" name=\"hobby\" value=\"music\"> 音乐\n  <input type=\"checkbox\" name=\"hobby\" value=\"sport\"> 运动\n</p>",
        key_points: [
          "`radio` 是单选（多选一），`checkbox` 是复选（多选多）。",
          "同组单选框必须使用完全相同的 `name`，否则可以同时选中。",
          "`value` 是提交时代表该选项的数据，`checked` 表示默认选中。",
          "同组单选里只能有一个 `checked`，复选框可以多个 `checked`。"
        ],
        pitfalls: [
          {
            wrong: "<input type=\"radio\" name=\"sex1\" value=\"male\"> 男\n<input type=\"radio\" name=\"sex2\" value=\"female\"> 女",
            right: "<input type=\"radio\" name=\"sex\" value=\"male\"> 男\n<input type=\"radio\" name=\"sex\" value=\"female\"> 女",
            note: "`name` 不同，浏览器把它们当成两个独立的组，结果男女可以同时被选中，单选立刻失效。"
          },
          {
            wrong: "<input type=\"radio\" name=\"sex\" value=\"male\" checked>\n<input type=\"radio\" name=\"sex\" value=\"female\" checked>",
            right: "<input type=\"radio\" name=\"sex\" value=\"male\" checked>\n<input type=\"radio\" name=\"sex\" value=\"female\">",
            note: "同组单选只能有一个默认选中项，写两个 `checked` 时浏览器只会保留后一个，实际效果与代码意图不符。"
          }
        ],
        confusions: [
          {
            a: "radio 单选框",
            b: "checkbox 复选框",
            diff: "单选框同组互斥，选中一个会取消同组其它项，适合「只能选一个」的问题；复选框彼此独立，可以同时选中多个，适合「可以多选」的问题。"
          }
        ],
        memory_tip: "「同组单选靠同名」——要互斥就把 `name` 写成一样，要独立就各写各的。"
      },
      {
        id: "k12-2",
        title: "标签 label：点击文字即可选中",
        explanation:
          "单选框和复选框本身很小，只点那个圆圈很容易点不中。`<label>`（标签）可以把说明文字和表单控件关联起来，关联后点击文字也能选中控件。关联有 `for` 属性方式：在 `<label>` 上写 `for=\"控件的id\"`，同时在控件上写 `id=\"同样的值\"`，两者一一对应。例如 `<label for=\"cb1\">阅读</label><input type=\"checkbox\" id=\"cb1\" value=\"read\">`，这样点击「阅读」两个字就等价于点击那个方框。注意 `for` 对应的是控件的 `id`，不是 `name`，`id` 在一个页面里必须唯一，不能重复；写错或漏写 `id` 时文字就失去关联，点了没反应。在表单里，`<label>` 与控件的严格一一关联是最规范、最适合屏幕阅读器朗读的写法。",
        syntax: "<label for=\"控件id\">说明文字</label>\n<input type=\"radio\" id=\"控件id\" name=\"组名\" value=\"选项值\">",
        code_example:
          "<!-- for 的值等于控件的 id，点击文字也能选中 -->\n<label for=\"agree\">我已阅读并同意用户协议</label>\n<input type=\"checkbox\" id=\"agree\" name=\"agree\" value=\"yes\">",
        key_points: [
          "`<label for=\"X\">` 与控件的 `id=\"X\"` 对应，文字与控件才建立关联。",
          "`for` 关联的是 `id`，不是 `name`；`id` 在一个页面中必须唯一。",
          "关联后点文字即可选中/取消，单选框、复选框、文本框都适用。"
        ],
        pitfalls: [
          {
            wrong: "<label for=\"hobby\">阅读</label>\n<input type=\"checkbox\" name=\"hobby\" value=\"read\">",
            right: "<label for=\"hobby1\">阅读</label>\n<input type=\"checkbox\" id=\"hobby1\" name=\"hobby\" value=\"read\">",
            note: "控件没有对应的 `id`，`for` 指向了 `name`，两者匹配不上，点击文字毫无反应。"
          }
        ]
      },
      {
        id: "k12-3",
        title: "下拉列表 select 与 option",
        explanation:
          "当选项很多又只允许选择一个时（例如所在省份、出生年份），用下拉列表可以节省空间：平时只显示一项，点开才展开全部选项。下拉列表由 `<select>`（选择列表）和若干 `<option>`（选项）组成，一个 `<option>` 是一个选项，写在 `<option>` 与 `</option>` 之间的文字就是用户看到的选项文字。`<option>` 的 `value` 属性是提交给服务器的值，若省略 `value`，则提交 `<option>` 中的文字。要设置默认选中项，在那个 `<option>` 上加 `selected`。`<select>` 自身的 `name` 决定这一整体作为一个字段提交。`<select>` 只能直接包含 `<option>`（要分组时用 `<optgroup>` 包住成组 `<option>`），不能直接写普通文字。",
        syntax:
          "<select name=\"字段名\">\n  <option value=\"值1\">选项1</option>\n  <option value=\"值2\" selected>选项2（默认选中）</option>\n</select>",
        code_example:
          "<!-- 城市下拉列表，默认选中北京 -->\n<label for=\"city\">所在城市：</label>\n<select id=\"city\" name=\"city\">\n  <option value=\"bj\" selected>北京</option>\n  <option value=\"sh\">上海</option>\n  <option value=\"gz\">广州</option>\n</select>",
        key_points: [
          "`<select>` 是下拉列表容器，`<option>` 是其中一项，都要成对闭合。",
          "`<option>` 的 `value` 是提交值，省略时提交选项文字。",
          "`selected` 写在某个 `<option>` 上表示默认选中。",
          "`<select>` 里只能直接包含 `<option>`（或 `<optgroup>`），不能直接写文字。"
        ],
        pitfalls: [
          {
            wrong: "<select name=\"city\">\n  <option value=\"bj\">北京\n  <option value=\"sh\">上海\n</select>",
            right: "<select name=\"city\">\n  <option value=\"bj\">北京</option>\n  <option value=\"sh\">上海</option>\n</select>",
            note: "`<option>` 漏了结束标签，浏览器很可能把「上海」当成「北京」的文字，选项内容与提交值都会乱掉。"
          },
          {
            wrong: "给 <select> 加 value=\"bj\" 来设置默认选中项",
            right: "在要默认选中的 <option value=\"bj\"> 上加 selected 属性",
            note: "`selected` 是 `<option>` 的属性；`<select>` 自身用 `name` 标识字段，用 `value` 不能达到默认选中的效果。"
          }
        ]
      },
      {
        id: "k12-4",
        title: "按钮 button 的三种类型",
        explanation:
          "除了 `<input type=\"submit\">`，`<button>` 也能做按钮，而且它是双标签：标签对之间的内容就是按钮上显示的文字，中间还可以放 `<img>` 这样的元素，比 `<input>` 的 `value` 写法更灵活。`<button>` 的 `type` 有三种取值：`submit`（默认值，提交表单）、`reset`（重置表单为初始值）、`button`（普通按钮，点击后本身什么也不做，需要脚本配合才有行为）。在表单里可写成 `<button type=\"submit\">注册</button>`。要特别注意：若在表单中省略 `type`，浏览器的默认行为是 submit，很多人本想做普通按钮，结果一点就把表单提交了。`<button>` 与 `<input type=\"submit\">` 的功能等价，选择哪种都能完成提交，`<button>` 的优势是内容更灵活。",
        syntax: "<button type=\"submit\">提交</button>\n<button type=\"reset\">重置</button>\n<button type=\"button\">普通按钮</button>",
        code_example:
          "<!-- button 是双标签，按钮文字写在标签之间 -->\n<button type=\"submit\">立即注册</button>\n<button type=\"reset\">重新填写</button>",
        key_points: [
          "`<button>` 是双标签，标签之间的内容就是按钮文字。",
          "`type=\"submit\"` 提交、`type=\"reset\"` 重置、`type=\"button\"` 普通按钮。",
          "在表单里省略 `type` 时默认按 submit 处理，需要普通按钮时务必写 `type=\"button\"`。"
        ],
        pitfalls: [
          {
            wrong: "<button>取消</button>（放在 form 内，本意只是普通按钮）",
            right: "<button type=\"button\">取消</button>",
            note: "表单内不写 `type` 的 `<button>` 默认是提交按钮，点「取消」反而把表单提交了。"
          }
        ],
        confusions: [
          {
            a: "<input type=\"submit\" value=\"提交\">",
            b: "<button type=\"submit\">提交</button>",
            diff: "功能相同，都是提交按钮；区别在写法——`<input>` 是空元素，文字靠 `value` 属性；`<button>` 是双标签，文字和内容直接写在标签之间，还能放图像等元素。"
          }
        ]
      },
      {
        id: "k12-5",
        title: "多行文本域 textarea",
        explanation:
          "文本框只能输入一行文字，写留言、意见、简介这类可能很长的内容时要用多行文本域 `<textarea>`。它是双标签元素，默认内容写在开始标签与结束标签之间，例如 `<textarea name=\"msg\">请在此留言</textarea>`；不能用 `value` 属性设置默认内容——`value` 对 `<textarea>` 无效，写了也不会显示。`rows` 设置显示的行数，`cols` 设置每行大约多少个字符宽，二者只决定初始的可见大小，不限制用户能输入多少字符（真正限制长度要用 `maxlength`）。需要特别提醒：`<textarea>` 标签之间的已有文字会显示在框里，所以开始标签和结束标签要紧凑书写，中间不要为了排版随意换行、缩进，否则缩进用的空白会成为文本域内容的一部分。",
        syntax: "<textarea name=\"字段名\" rows=\"行数\" cols=\"字符宽度\">默认文本</textarea>",
        code_example:
          "<!-- 默认内容写在标签之间；rows、cols 只决定初始可见大小 -->\n<textarea name=\"message\" rows=\"5\" cols=\"40\">请在这里写下您的建议</textarea>",
        key_points: [
          "`<textarea>` 是双标签，默认内容写在开始与结束标签之间。",
          "`value` 属性对 `<textarea>` 无效，不要用它设默认文本。",
          "`rows`、`cols` 只决定初始显示的行数和宽度，不限制输入长度。",
          "开始与结束标签之间不要随意换行缩进，否则空白会成为内容。"
        ],
        pitfalls: [
          {
            wrong: "<textarea name=\"msg\" value=\"请输入留言\"></textarea>",
            right: "<textarea name=\"msg\">请输入留言</textarea>",
            note: "`<textarea>` 不是空元素，内容必须写在标签之间；`value` 属性对它不起作用，框里会是空的。"
          },
          {
            wrong: "<textarea name=\"msg\">\n      请留言\n    </textarea>",
            right: "<textarea name=\"msg\">请留言</textarea>",
            note: "标签之间的换行和空格会原样显示在文本域里，造成开头莫名多出空白。"
          }
        ],
        confusions: [
          {
            a: "<input type=\"text\"> 文本框",
            b: "<textarea> 文本域",
            diff: "文本框是单行、空元素，用 `value` 设默认值；文本域是多行、双标签，默认内容写在标签之间，并用 `rows`/`cols` 设定可见大小。"
          }
        ]
      }
    ],
    demo: {
      title: "本节综合示例：包含全部常用控件的报名表单",
      code:
        "<!DOCTYPE html>\n<html lang=\"zh-CN\">\n  <head>\n    <meta charset=\"UTF-8\">\n    <title>3.4.4 ~ 3.4.8 表单控件</title>\n  </head>\n  <body>\n    <h2>前端开发课程报名</h2>\n    <form action=\"signup.php\" method=\"post\">\n      <p>\n        <label for=\"uname\">姓名：</label>\n        <input type=\"text\" id=\"uname\" name=\"uname\" placeholder=\"请输入真实姓名\">\n      </p>\n\n      <p>性别：\n        <label for=\"sex-m\">男</label>\n        <input type=\"radio\" id=\"sex-m\" name=\"sex\" value=\"male\" checked>\n        <label for=\"sex-f\">女</label>\n        <input type=\"radio\" id=\"sex-f\" name=\"sex\" value=\"female\">\n      </p>\n\n      <p>方向：\n        <label for=\"d1\">网页设计</label>\n        <input type=\"checkbox\" id=\"d1\" name=\"field\" value=\"design\">\n        <label for=\"d2\">前端开发</label>\n        <input type=\"checkbox\" id=\"d2\" name=\"field\" value=\"frontend\">\n        <label for=\"d3\">后台开发</label>\n        <input type=\"checkbox\" id=\"d3\" name=\"field\" value=\"backend\">\n      </p>\n\n      <p>\n        <label for=\"grade\">年级：</label>\n        <select id=\"grade\" name=\"grade\">\n          <option value=\"1\">大一</option>\n          <option value=\"2\" selected>大二</option>\n          <option value=\"3\">大三</option>\n        </select>\n      </p>\n\n      <p>\n        <label for=\"msg\">个人简介：</label><br>\n        <textarea id=\"msg\" name=\"msg\" rows=\"5\" cols=\"40\">请简单介绍一下自己</textarea>\n      </p>\n\n      <p>\n        <button type=\"submit\">提交报名</button>\n        <button type=\"reset\">重置</button>\n      </p>\n    </form>\n  </body>\n</html>",
      effect_note:
        "打开页面后从上往下依次看到：姓名文本框；性别一组两个圆形单选按钮（默认停在「男」，点「女」时「男」自动取消，点「女」两个字也能切换，说明 `label` 关联成功）；方向三个方形复选框，可以同时打勾多个；年级一个下拉框，默认显示「大二」，点开可见三行；个人简介是一个 5 行、40 字宽的多行框，框内已有「请简单介绍一下自己」；最后是两个按钮。点「重置」后所有控件回到初始状态（含默认选中的「男」「大二」和文本域里的原文字），点「提交报名」则以 post 方式提交。若点「女」两个字没反应，多半是 `for` 与 `id` 对不上；若男女能同时选中，则是 `name` 写得不一致。"
    },
    exercises: [
      {
        id: "e12-1",
        type: "单选",
        difficulty: "基础",
        stem: "要让一组「性别」单选框只能选一个，必须让这几个 <input> 具有相同的（ ）。",
        options: ["type 属性", "name 属性", "id 属性", "value 属性"],
        answer: "name 属性",
        analysis: "浏览器把 `name` 相同的单选框视为同一组，同组互斥；`id` 必须各不相同，`value` 是被选中时提交的数据，`type` 只是控件类型。",
        point_ref: "k12-1"
      },
      {
        id: "e12-2",
        type: "单选",
        difficulty: "基础",
        stem: "要使下拉列表的某个选项在页面打开时默认显示，应给该 <option> 添加的属性是（ ）。",
        options: ["checked", "selected", "default", "value"],
        answer: "selected",
        analysis: "`selected` 是 `<option>` 的属性，表示默认选中；`checked` 用于单选框和复选框；`value` 只是提交值。",
        point_ref: "k12-3"
      },
      {
        id: "e12-3",
        type: "判断",
        difficulty: "基础",
        stem: "可以用 <textarea value=\"请留言\"></textarea> 给文本域设置默认内容。",
        options: ["正确", "错误"],
        answer: "错误",
        analysis: "`<textarea>` 是双标签元素，默认内容必须写在开始标签与结束标签之间：`<textarea>请留言</textarea>`。`value` 属性对它无效，写了也不会显示。",
        point_ref: "k12-5"
      },
      {
        id: "e12-4",
        type: "多选",
        difficulty: "基础",
        stem: "关于表单控件，下列选项中正确的有（ ）。",
        options: [
          "<label> 的 for 值应与控件的 id 一致，点击文字即可选中控件",
          "复选框同组也可以同时选中多个",
          "<button> 的颜色和圆角需要用 CSS 设置",
          "在表单中省略 <button> 的 type 时，它会变成普通按钮"
        ],
        answer: [
          "<label> 的 for 值应与控件的 id 一致，点击文字即可选中控件",
          "复选框同组也可以同时选中多个",
          "<button> 的颜色和圆角需要用 CSS 设置"
        ],
        analysis: "A、B、C 正确；D 错误，表单内省略 `type` 的 `<button>` 默认按提交按钮（submit）处理，需要普通按钮时必须显式写 `type=\"button\"`。",
        point_ref: "k12-4"
      },
      {
        id: "e12-5",
        type: "填空",
        difficulty: "基础",
        stem: "补全下面的代码，使点击「阅读」这两个字也能勾选后面的复选框。",
        code_snippet: "<label ____=\"read\">阅读</label>\n<input type=\"checkbox\" ____=\"read\" name=\"hobby\" value=\"book\">",
        answer: ["for", "id"],
        analysis: "`<label>` 通过 `for` 属性指向控件的 `id`，两者取值相同才能建立关联；注意 `for` 对应的是 `id` 而不是 `name`。",
        point_ref: "k12-2"
      },
      {
        id: "e12-6",
        type: "代码补全",
        difficulty: "基础",
        stem: "补全下拉列表代码：容器用 select，选项用 option，并让「上海」成为默认选中项。",
        code_snippet:
          "<label for=\"city\">城市：</label>\n<____ id=\"city\" name=\"city\">\n  <____ value=\"bj\">北京</option>\n  <option value=\"sh\" ________>上海</option>\n</select>",
        answer: ["select", "option", "selected"],
        analysis: "外层容器是 `<select>`，每一项是 `<option>`；默认选中项在对应的 `<option>` 上添加 `selected` 属性。",
        point_ref: "k12-3"
      },
      {
        id: "e12-7",
        type: "简答",
        difficulty: "基础",
        stem: "分别说明应以哪种控件（<input type=\"radio\">、<input type=\"checkbox\">、<select>、<textarea>）收集下列信息，并简述理由。① 性别 ② 兴趣爱好（可多个） ③ 出生年份（选项多） ④ 对课程的建议",
        answer:
          "① 性别用 `<input type=\"radio\">`：只能选一个，需把同组选项的 `name` 写成相同值；② 兴趣爱好用 `<input type=\"checkbox\">`：可以同时勾选多个；③ 出生年份用 `<select>`：选项多而只能选一个，下拉列表最节省版面；④ 建议用 `<textarea>`：内容可能很长、需要多行输入，默认文字直接写在标签之间。",
        analysis: "选择控件的判断依据是两点：只能选一个还是可多选、选项数量与输入内容的长短。控件选择正确，页面才好用。",
        point_ref: "k12-1"
      }
    ],
    summary: [
      "单选框 `type=\"radio\"` 用于多选一，同组必须同名 `name`；复选框 `type=\"checkbox\"` 用于多选多。",
      "`checked` 设置默认选中（同组单选只设一个），`value` 是被选中时提交的数据。",
      "`<label for=\"控件的id\">` 让说明文字与控件关联，点击文字即可操作控件。",
      "下拉列表用 `<select>` 与成对闭合的 `<option>`，默认项用 `selected`。",
      "`<button>` 的 `type` 有 submit、reset、button 三种，表单内省略时默认为 submit；`<textarea>` 默认内容写在标签之间，大小用 `rows`、`cols`，不能用 `value`。"
    ],
    next_hint: "第 3 章的标签至此学完：文本与链接、图像音视频、列表表格、表单控件都会用了。把这些标签组合成一个完整页面后，接下来进入第 4 章 CSS 语法，开始学习如何控制页面的外观。",
    prev: "l11",
    next: null
  }
);
