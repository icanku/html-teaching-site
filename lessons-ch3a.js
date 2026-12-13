/* 第 3 章 HTML 常用标签（上篇：3.1.1 ~ 3.2.3，教材 p26–p35）
 * 说明：本文件为纯经典脚本，在 index.html 中位于 meta.js 之后、lessons.js 之前加载。
 * 只讲 HTML5 标签本身的语义与写法，不涉及 CSS 美化与 JavaScript 交互。
 */
window.COURSE_PARTS = window.COURSE_PARTS || [];
window.COURSE_PARTS.push(
  {
    id: "l05",
    chapter: "ch3",
    section: "3.1.1 文本标签",
    page: "p26",
    duration: "1 课时（45分钟）",
    title: "文本标签：让文字各就各位",
    objectives: [
      "能用 `<h1>` 至 `<h6>` 为文章划分六级标题，并说出「数字越大、字号越小、层级越低」的规律。",
      "能用 `<p>` 划分段落、用空元素 `<br>` 强制换行、用空元素 `<hr>` 画分隔线，并分清三者的使用场合。",
      "能区分 `<strong>` 与 `<b>`、`<em>` 与 `<i>` 的语义差异，能说出 `<div>`（块级）与 `<span>`（行内）在布局上的不同。"
    ],
    knowledge: [
      {
        id: "k05-1",
        title: "标题标签 `<h1>` 至 `<h6>`",
        explanation:
          "文档里总有主标题、章节标题、小节标题，HTML 用六个标题标签来表达这种层级：`<h1>`、`<h2>`、`<h3>`、`<h4>`、`<h5>`、`<h6>`。h 是 heading（标题）的首字母，后面的数字叫标题级别。级别数字越大，标题字号越小、重要程度越低：`<h1>` 字号最大，表示全文最高一级的标题；`<h6>` 字号最小，表示最末一级的标题。标题标签是双标签，必须写完开始标签、内容、结束标签三部分。浏览器默认把标题显示为加粗的大字，并自动独占一行，文字前后各空一段距离，这就是「块级元素」的表现。",
        syntax: "<h1>一级标题</h1>\n<h2>二级标题</h2>\n<!-- ……依次到 <h6>六 级标题</h6> -->",
        diagram: {
          id: "d-heading-scale",
          caption: "h1 到 h6 的字号与层级关系：字号由大到小，语义层级由高到低"
        },
        code_example: "<!-- 同一篇文章的标题层级：一级 > 二级 > 三级，逐层递进不跳级 -->\n<h1>Web 前端开发</h1>\n<h2>第 3 章 HTML 常用标签</h2>\n<h3>3.1.1 文本标签</h3>\n<h6>本页最小的六级标题</h6>",
        key_points: [
          "`<h1>` 至 `<h6>` 共六级，数字越大字号越小、层级越低。",
          "标题必须成对书写，内容写在开始标签与结束标签之间。",
          "标题按语义层级递进使用（h1 → h2 → h3），不要为了「好看」跳过级别。",
          "一个页面通常只有一个 `<h1>`，充当整页的主标题。"
        ],
        pitfalls: [
          {
            wrong: "为了字号更大、更醒目，在同一段文字上随意使用 <h1>。",
            right: "按内容的实际层级选择 h1~h6，字号外观交给 CSS 处理。",
            note: "标题标签表达的是「这是几级标题」这一层含义，读屏软件和搜索引擎都依赖它理解页面结构；把标题当字号调节工具用，会破坏语义。"
          },
          {
            wrong: "<h1>主页</h1> 与 <h3>文章列表</h3> 之间直接跳到三级标题。",
            right: "<h1>主页</h1> → <h2>文章列表</h2>，下一级小节才用 <h3>。",
            note: "标题跳级会让页面失去清晰的层级关系，阅读器朗读和自动生成目录时都会出错。"
          }
        ],
        confusions: [
          {
            a: "`<h1>` 一级标题",
            b: "`<title>` 页面标题",
            diff: "`<title>` 写在 `<head>` 里，显示在浏览器标签页、收藏夹和搜索结果的标题上，不显示在页面上；`<h1>` 写在 `<body>` 里，是页面正文中最大的标题，会显示出来。"
          }
        ],
        memory_tip: "h 越大越小：h1 最大、h6 最小，数字与字号正好相反。"
      },
      {
        id: "k05-2",
        title: "段落 `<p>`、换行 `<br>` 与水平线 `<hr>`",
        explanation:
          "`<p>` 是 paragraph（段落）的缩写，用于把一段相对完整、独立成段的话包起来。浏览器默认让每个段落独占一行，段落与段落之间自动留出一段空白。HTML 源码里的空白并不等于页面上的空白：在 `<p>` 内连续敲再多个回车和空格，浏览器解析时都会合并成一个空格，所以想在段落内强制换行，必须使用换行标签 `<br>`（break 的缩写）。`<br>` 和 `<hr>` 都是空元素，没有内容和结束标签，写一个开始标签就完成了。`<hr>` 是 horizontal rule（水平线）的缩写，用来画一条横贯页面的水平分隔线，表达话题的转换或内容的分隔。",
        syntax: "<p>第一段内容，需要换行时插入 <br> 换行标签</p>\n<hr>\n<p>下一段内容</p>",
        code_example: "<!-- p 分段落；br 在段内换行；hr 画分隔线 -->\n<p>HTML 是超文本标记语言，用来描述网页的结构与内容。</p>\n<p>第一行<br>第二行</p>\n<hr>",
        key_points: [
          "`<p>` 是双标签，一段内容用一个 `<p>` 包裹，段落之间自动空开。",
          "源码中的多个空格、多个回车会被浏览器合并，段内换行必须用 `<br>`。",
          "`<br>`、`<hr>` 是空元素：没有内容，也没有结束标签。",
          "换行不等于分段：`<br>` 只是另起一行，不会在段落之间留出间隔。"
        ],
        pitfalls: [
          {
            wrong: "<p>第一段内容</p><br><br><p>第二段内容</p>",
            right: "<p>第一段内容</p>\n<p>第二段内容</p>",
            note: "用 `<br>` 硬凑段落间距是最常见的坏习惯：它只产生空行，不产生「段落」这层结构，而且很难统一调整。段与段之间的距离由 `<p>` 自身负责，不要靠 `<br>` 去挤。"
          },
          {
            wrong: "<p>第一段</p><p>第二段</p></br>",
            right: "<p>第一段</p><p>第二段</p>",
            note: "`<br>` 是空元素，写成 `</br>` 是错误的结束标签写法，浏览器会把它当作无效内容忽略或产生多余换行。"
          }
        ],
        confusions: [
          {
            a: "`<br>` 换行",
            b: "`<p>` 段落",
            diff: "`<br>` 只在段落内部另起一行，不产生新段落、不留间隔；`<p>` 创建一个独立的段落块，前后自动空开。"
          },
          {
            a: "`<p>` 段落",
            b: "`<div>` 块级容器",
            diff: "两者都独占一行，但 `<p>` 语义是「一段文字」，只能放文字、图片、链接等行内内容；`<div>` 是通用容器，可以包住标题、段落、图片等任意元素，用来划分页面区域。"
          }
        ]
      },
      {
        id: "k05-3",
        title: "文本修饰：`<strong>`/`<b>` 与 `<em>`/`<i>`",
        explanation:
          "为了突出句子中的某些词语，HTML 提供了文本修饰标签。加粗有两种写法：`<strong>` 和 `<b>`，浏览器里都显示为粗体，区别在语义——`<strong>` 表示「重要、需要重视」的内容，语气更强；`<b>` 只是把文字样式变为粗体，不附加重要性含义（英文 bold 即粗体）。斜体也有两种：`<em>` 和 `<i>`，`<em>` 是 emphasis（强调）的缩写，表示说话语气上的重读；`<i>` 只是倾斜显示，不表示强调。四者都是双标签，都是行内元素，可以嵌在段落内部，不会另起一行。初学阶段优先选用带语义的 `<strong>` 和 `<em>`，只有纯外观需要时才用 `<b>`、`<i>`。",
        syntax: "<strong>重要内容</strong>\n<b>仅加粗显示</b>\n<em>需要强调的词语</em>\n<i>仅倾斜显示</i>",
        code_example: "<!-- 段落内嵌行内标签：不会另起一行 -->\n<p>提交前请<strong>务必核对身份证号</strong>，系统会<em>自动校验</em>是否填写。</p>\n<p>产品名 <i>Blue Sky</i> 使用斜体，只是为了排版美观。</p>",
        key_points: [
          "`<strong>` 表示重要，`<b>` 只表示粗体外观，两者都显示为粗体。",
          "`<em>` 表示语气强调，`<i>` 只表示倾斜外观，两者都显示为斜体。",
          "四种标签都是行内元素，嵌在段落里也不会另起一行。",
          "优先用 `<strong>`、`<em>` 表达语义，`<b>`、`<i>` 只用于纯外观需要。"
        ],
        pitfalls: [
          {
            wrong: "<strong>注意</strong><strong>！</strong>",
            right: "<strong>注意！</strong>",
            note: "为了给某几个字加粗而把一句话拆成很多段标签，会让重要内容的范围变得零碎，读屏软件听起来也是断断续续的。需要突出的词用一个标签整体包住即可。"
          }
        ],
        confusions: [
          {
            a: "`<strong>` 重要",
            b: "`<b>` 粗体",
            diff: "浏览器显示效果一样，语义不同：`<strong>` 告诉浏览器「这段内容很重要」，`<b>` 只是换个字形。"
          }
        ]
      },
      {
        id: "k05-4",
        title: "布局容器：块级 `<div>` 与行内 `<span>`",
        explanation:
          "网页内容常常需要「分组」：把页头、正文、页脚各放在一块区域里，或者把一句话里的某几个字单独包起来。HTML 为此提供了两个没有特定语义的通用容器。`<div>` 是 division（区块）的缩写，属于块级元素：它会独占一行，前后都不允许其他内容并排，宽度默认为整行的宽度，常用来划分页面上的一大块区域。`<span>` 是行内元素：它不会另起一行，有多宽就占多宽，和周围的文字在同一行里排下去，常用来包住句子中的一小段文字。两者都常配合 `id`、`class` 属性使用，为以后用 CSS 设置样式、用 JavaScript 操作做好准备——本章只需掌握「块级独占一行、行内排在同一行」这条区别。",
        syntax: "<div>\n  <h2>区块标题</h2>\n  <p>一句话里的<span>这几个字</span>被单独包了起来。</p>\n</div>",
        diagram: {
          id: "d-block-inline",
          caption: "块级容器 div 独占一行、行内容器 span 与文字排在同一行的布局对比"
        },
        code_example: "<!-- div 划分区域：每块各占一行 -->\n<div id=\"header\">页头区域</div>\n<div id=\"content\">\n  <h2>正文标题</h2>\n  <!-- span 包住一句话中的几个字，不换行 -->\n  <p>本页共有 3 张图片，其中<span>2 张</span>可以点击放大。</p>\n</div>",
        key_points: [
          "`<div>` 是块级通用容器，独占一行，用来划分页面的大块区域。",
          "`<span>` 是行内通用容器，不换行，用来包住句子中的一小段内容。",
          "两者都含有 `div`/`span` 这一层「没有语义」的特点，分组本身由 `id`、`class` 标注。",
          "块级元素可以直接嵌套，行内元素不要用来包裹块级元素。"
        ],
        pitfalls: [
          {
            wrong: "<div>第一句</div><div>第二句</div>",
            right: "<p>第一句<span>第二句</span></p>",
            note: "如果想表达的是「同一段话里的两句话」，却用两个 `<div>`，结果会被强制拆成上下两行并各自成块，排版与预期完全不同。判断依据是内容的关系：并列的大块用 `div`，同一行里的一小段用 `span`。"
          }
        ],
        confusions: [
          {
            a: "<div> 块级元素",
            b: "<span> 行内元素",
            diff: "块级元素独占一行、可以设置宽高、可以包含块级与行内元素；行内元素与文字排在同一行、宽度由内容决定、一般只包含文字和其他行内元素。"
          }
        ]
      }
    ],
    demo: {
      title: "本节综合示例：一篇带层级的短文，含分隔线与重点标注",
      code: "<!DOCTYPE html>\n<html lang=\"zh-CN\">\n  <head>\n    <meta charset=\"UTF-8\">\n    <title>文本标签综合示例</title>\n  </head>\n  <body>\n    <!-- 一级标题：整页主标题 -->\n    <h1>HTML 常用文本标签</h1>\n\n    <!-- 二级标题下放正文段落 -->\n    <h2>一、标题与段落</h2>\n    <p>标题标签共有六级，数字越大字号越小；段落使用 p 标签划分。</p>\n    <p>这一行写完后<br>用 br 在段落内换行，再用 hr 与下方内容分隔。</p>\n    <hr>\n\n    <h2>二、文本修饰</h2>\n    <p>填写信息时请<strong>核对手机号码</strong>，出现错误系统会<em>自动提示</em>。</p>\n\n    <!-- div 划分区域，span 包住一句话中的几个字 -->\n    <div id=\"footer\">\n      <p>全文共 <span>2 个二级标题</span>，最后一行是页脚说明。</p>\n    </div>\n  </body>\n</html>",
      effect_note:
        "保存为 text.html（UTF-8）后用浏览器打开：最大号加粗的「HTML 常用文本标签」在最上方；下面依次是两个二级标题及其段落，字号逐级变小、块与块之间自动空开；第一组段落末尾在「用 br 在段落内换行」处断行，紧接着一条横贯页面的浅灰色水平线；「核对手机号码」「自动提示」显示为加粗与斜体；最后一句中的「2 个二级标题」与其他文字在同一行，没有被拆开成新的一行。"
    },
    exercises: [
      {
        id: "e05-1",
        type: "单选",
        difficulty: "基础",
        stem: "下列关于标题标签的说法，正确的是（ ）。",
        options: [
          "h1 到 h6 中，数字越大字号越大",
          "h1 到 h6 中，数字越大字号越小，语义层级也越低",
          "h1 到 h6 的字号相同，只是层级不同",
          "h1 到 h6 都是空元素，不需要结束标签"
        ],
        answer: "h1 到 h6 中，数字越大字号越小，语义层级也越低",
        analysis: "标题标签共六级，`<h1>` 字号最大、层级最高，`<h6>` 字号最小、层级最低，数字与字号大小正好相反。标题是双标签，必须成对书写。",
        point_ref: "k05-1"
      },
      {
        id: "e05-2",
        type: "单选",
        difficulty: "基础",
        stem: "在 `<p>` 段落内部插入 `<br>` 后，浏览器显示的效果是（ ）。",
        options: ["<br>", "<hr>", "<p>", "<div>"],
        answer: "<br>",
        analysis: "`<br>` 是换行标签，在当前位置另起一行，不产生新段落；`<hr>` 画水平线；`<p>` 自带「开始新段落」的含义，会先结束当前段落再另起一块；`<div>` 是块级容器，同样会断开成上下两行。只有 `<br>` 能在不产生新块的前提下换行。",
        point_ref: "k05-2"
      },
      {
        id: "e05-3",
        type: "单选",
        difficulty: "基础",
        stem: "想让一句话中的「立即报名」四个字单独成行显示，其余文字不变行，最适合使用的是（ ）。",
        options: ["<div>", "<span>", "<p>", "<h2>"],
        answer: "<div>",
        analysis: "`<div>` 是块级元素，会另起一行占据整行宽度，因此能在句子中间「截断」成上下两行；`<span>` 是行内元素，包住文字后依然和前后文字排在同一行，达不到本题提出的「独占一行」要求。`<p>`、`<h2>` 虽然也会换行，但它们是用来表达段落和小标题的，不应用来给句子强行分行。",
        point_ref: "k05-4"
      },
      {
        id: "e05-4",
        type: "多选",
        difficulty: "基础",
        stem: "下列标签中属于空元素（没有内容、没有结束标签）的是（ ）。",
        options: ["<br>", "<hr>", "<p>", "<em>"],
        answer: ["<br>", "<hr>"],
        analysis: "`<br>` 换行、`<hr>` 水平线都不需要内容，只写一个开始标签即可；`<p>`、`<em>` 都要成对书写，内容放在两标签之间。",
        point_ref: "k05-2"
      },
      {
        id: "e05-5",
        type: "填空",
        difficulty: "基础",
        stem: "在浏览器中，`<strong>` 与 `<b>` 的默认显示效果都是加粗，但 ____ 表示这段内容「重要」，带有语义。",
        answer: ["strong", "<strong>", "`<strong>`"],
        analysis: "`<strong>` 表达「重要」的语义，语气比 `<b>` 更强；`<b>` 只是把文字设为粗体外观，不附带重要性含义。同理 `<em>` 表示强调，`<i>` 只表示倾斜。",
        point_ref: "k05-3"
      },
      {
        id: "e05-6",
        type: "代码补全",
        difficulty: "基础",
        stem: "补全代码：把标题写成三级标题，并让「第一行」与「第二行」在同一个段落内换行显示。",
        code_snippet: "<____>操作步骤</h3>\n<p>第一行____第二行</p>",
        answer: ["h3", "<br>"],
        analysis: "第一个空对应下面的 `</h3>`，因此开始标签是 `<h3>`；段落内换行使用空元素 `<br>`，它没有结束标签。",
        point_ref: "k05-2"
      }
    ],
    summary: [
      "标题标签 `<h1>` 至 `<h6>` 共六级，数字越大字号越小、层级越低，使用时应逐级递进。",
      "`<p>` 划分段落，段落之间自动空开；源码中的空格和回车会被合并，段内换行要用 `<br>`。",
      "`<br>`、`<hr>` 是空元素，只需写一个标签，没有内容和结束标签。",
      "`<strong>`/`<em>` 带「重要」「强调」语义，`<b>`/`<i>` 只改变外观，初学优先用前者。",
      "`<div>` 是块级容器、独占一行，`<span>` 是行内容器、与文字同排，用来给内容分组。"
    ],
    next_hint: "文字能排版了，接下来给文字装上「传送门」：用 `<a>` 标签把页面与页面、文字与页面连成一张网，还要弄清 href 里那个路径到底该怎么写。",
    prev: "l04",
    next: "l06"
  },
  {
    id: "l06",
    chapter: "ch3",
    section: "3.1.2 超链接",
    page: "p29",
    duration: "1 课时（45分钟）",
    title: "超链接：让页面之间彼此相连",
    objectives: [
      "能写出 `<a href=\"目标地址\" target=\"打开方式\">链接内容</a>`，并说明 `href` 与 `target` 两个属性的作用。",
      "能区分绝对路径与相对路径，正确书写站内同级、下级、上级三种相对路径。",
      "能用 `id` 属性配合 `href=\"#id\"` 制作页内锚点跳转，并把图片作为链接内容。"
    ],
    knowledge: [
      {
        id: "k06-1",
        title: "超链接的基本语法：`<a>` 与 `href`",
        explanation:
          "超链接是网页与网页之间的桥梁，点击一段文字或一张图片，浏览器就会跳转到目标位置。负责这件事的标签是 `<a>`，a 是 anchor（锚）的缩写。它必须用 `href` 属性指明「目标地址」，href 是 Hypertext Reference（超文本引用）的缩写；开始标签与结束标签之间的内容，就是页面上可以点击的那部分。链接内容可以是文字，也可以是图片。如果漏写 `href`，`<a>` 就退化成一个普通的行内容器，既没有下划线也不能点击。点击后浏览器默认把目标显示在当前窗口；加 `target=\"_blank\"` 可以让它在新的标签页中打开。",
        syntax: "<a href=\"目标地址\" target=\"_self\">链接文字</a>\n<a href=\"目标地址\" target=\"_blank\">在新标签页打开</a>",
        code_example: "<!-- 站外链接：打开完整的网址 -->\n<a href=\"https://www.example.com\">访问示例网站</a>\n\n<!-- 站内页面：使用相对路径，与 index.html 同级 -->\n<a href=\"about.html\">关于我们</a>",
        key_points: [
          "`<a>` 是双标签，链接文字必须写在开始标签与结束标签之间。",
          "`href` 属性不可缺少，它指定跳转的目标地址。",
          "`target=\"_self\"` 在当前标签页打开（默认值），`target=\"_blank\"` 在新标签页打开。",
          "`<a>` 是行内元素，可以写在段落中，不会另起一行。"
        ],
        pitfalls: [
          {
            wrong: "<a>点击这里访问示例网站</a>",
            right: "<a href=\"https://www.example.com\">点击这里访问示例网站</a>",
            note: "漏写 `href`，浏览器不知道要跳到哪儿，这段文字就不会带下划线、点击也没有反应。"
          },
          {
            wrong: "<a>关于我们</a> href=\"about.html\"",
            right: "<a href=\"about.html\">关于我们</a>",
            note: "链接文字必须写在 `<a>` 与 `</a>` 之间，`href` 必须写在开始标签内部。写在标签外面的内容既不属于链接，也不会被点击。"
          }
        ],
        confusions: [
          {
            a: "`href`",
            b: "`target`",
            diff: "`href` 回答「跳到哪儿」，是必写属性；`target` 回答「用什么方式打开」，可选，`_blank` 表示新标签页、`_self` 表示当前标签页。"
          }
        ]
      },
      {
        id: "k06-2",
        title: "链接路径：绝对路径与相对路径",
        explanation:
          "`href` 里的地址其实就是一个路径，分绝对路径和相对路径两套写法。绝对路径是从一个完整的、明确的起点写起：站外链接直接复制完整网址，例如 `https://www.moe.gov.cn`，包含 `https://` 协议名、域名和具体页面，在任何位置都能定位到同一个页面；也可以写从站点根目录开始的路径，例如 `/html/index.html`，开头的斜杠代表网站根目录。相对路径则以「当前文件所在的位置」为起点去推算目标文件的位置，只写「怎么从我这走到那」，常用于站内页面之间互相链接——正因为不写死域名，网站整体搬家后链接依然有效。",
        syntax: "同级：<a href=\"about.html\">关于我们</a>\n下级：<a href=\"pages/about.html\">关于我们</a>\n上级：<a href=\"../index.html\">返回首页</a>\n站外：<a href=\"https://www.example.com\">示例网站</a>",
        diagram: {
          id: "d-link-paths",
          caption: "绝对路径与相对路径（同级、下级、上级 ../）目录树示意图"
        },
        code_example: "<!-- 假设目录结构：\n     site/\n       index.html      ← 当前页面\n       about.html\n       pages/\n         news.html\n         ../images/ -->\n<a href=\"about.html\">同级页面</a>\n<a href=\"pages/news.html\">下级页面</a>\n<a href=\"../index.html\">上一级目录中的页面</a>",
        key_points: [
          "绝对路径写完整地址（含 `https://` 域名或站点根目录 `/`），在任何页面中都能用。",
          "相对路径以当前文件为起点：同级直接写文件名，下级加 `文件夹名/`，上级用 `../`。",
          "`../` 表示「回到上一级目录」，多层上跳可连写 `../../`。",
          "站内链接推荐用相对路径，站点整体移动后链接不会失效。"
        ],
        pitfalls: [
          {
            wrong: "<a href=\"about.html\">关于我们</a>（about.html 实际在 pages 文件夹里）",
            right: "<a href=\"pages/about.html\">关于我们</a>",
            note: "相对路径少了中间的文件夹层级，浏览器会到当前目录里找 about.html，找不到就报 404 错误。写路径前先看清两个文件各在哪一层。"
          },
          {
            wrong: "<a href=\"https://../index.html\">返回首页</a>",
            right: "<a href=\"../index.html\">返回首页</a>",
            note: "`../` 是相对路径的专用记号，不能和 `https://` 混用；两套写法只能选一套。"
          }
        ],
        confusions: [
          {
            a: "绝对路径",
            b: "相对路径",
            diff: "绝对路径从协议、域名或根目录写起，地址唯一、不随当前文件位置变化；相对路径从当前文件位置推算，写法更短，但会随文件所在层级变化。"
          }
        ],
        memory_tip: "把「/」想成门：同级推门见文件，下级进子文件夹，`../` 是退回到上一层的楼梯口。"
      },
      {
        id: "k06-3",
        title: "页内锚点：`id` 与 `href=\"#id\"`",
        explanation:
          "篇幅较长的网页常需要一个目录，点击某个条目就跳到本页对应的位置，这叫页内锚点链接（书签链接）。做法分两步：第一步，给页面中要跳到的那个元素设置 `id` 属性，如 `<h2 id=\"intro\">产品简介</h2>`，`id` 是标识符，在同一页面中必须唯一；第二步，把链接的 `href` 写成「`#` 加对应 id」，如 `<a href=\"#intro\">跳到产品简介</a>`。点击后页面会滚动，让该元素出现在可视区域内。如果 `href` 只写一个 `#`（即 `href=\"#\"`），则表示回到页面顶部。`id` 名建议用小写英文和连字符，不能以数字开头，也不含空格。",
        syntax: "<!-- 第一步：给目标元素加 id -->\n<h2 id=\"catalog\">目录</h2>\n<!-- 第二步：链接写成井号 + id -->\n<a href=\"#catalog\">跳到目录</a>",
        diagram: {
          id: "d-anchor-jump",
          caption: "页内锚点跳转示意：点击 `<a href=\"#sec\">` 定位到 `id=\"sec\"` 的标题"
        },
        code_example: "<!-- 页内目录：点击每一项跳到本页对应标题 -->\n<h1 id=\"top\">旅游攻略</h1>\n<h2 id=\"day1\">第一天：城市漫步</h2>\n<h2 id=\"day2\">第二天：登高赏景</h2>\n\n<a href=\"#day1\">查看第一天安排</a>\n<a href=\"#day2\">查看第二天安排</a>\n<a href=\"#\">回到页首</a>",
        key_points: [
          "页内锚点由两部分配合完成：目标元素的 `id` 属性 + 链接的 `href=\"#id\"`。",
          "`id` 在同一页面内必须唯一，命名用英文、数字、连字符，不以数字开头。",
          "`href=\"#\"` 表示回到页面顶部。",
          "井号后面的名字必须与 `id` 值完全一致，大小写敏感。"
        ],
        pitfalls: [
          {
            wrong: "<h2 id=\"day1\">第一天</h2> …… <a href=\"day1\">查看第一天</a>",
            right: "<h2 id=\"day1\">第一天</h2> …… <a href=\"#day1\">查看第一天</a>",
            note: "漏写井号，浏览器会把 `day1` 当成一个相对路径去打开名为 day1 的文件，页面不会滚动，还会提示找不到文件。"
          }
        ],
        confusions: [
          {
            a: "`href=\"#day1\"`",
            b: "`href=\"day1.html\"`",
            diff: "前者带井号，指本页中 `id` 为 day1 的位置，只在当前页面中滚动；后者指向一个独立文件 day1.html，会卸载当前页面并加载新页面。"
          }
        ]
      },
      {
        id: "k06-4",
        title: "链接内容的扩展与规范",
        explanation:
          "`<a>` 的链接内容不只可以是文字：把 `<img>` 放进 `<a>` 里，这张图片就成了可点击的链接入口，例如让网站 logo 点击后回到首页。链接文字最好能独立说明去向，写「查看 2024 年招生简章」比笼统的「点击这里」更有用，读屏软件会把链接文字逐个朗读出来，笼统的文字让人无法判断该不该点。另外，用 `target=\"_blank\"` 打开新窗口时，建议同时加 `rel=\"noopener\"`，避免新页面通过脚本反向控制原页面（安全性细节后续章节再深入）。针对外部网站，`href` 里应写完整网址，包括 `http://` 或 `https://` 协议头，漏写协议头会被浏览器当成相对路径处理。",
        code_example: "<!-- 图片链接：点击校园风光图打开大图 -->\n<a href=\"images/campus.jpg\">\n  <img src=\"images/campus-small.jpg\" alt=\"校园全景缩略图\" width=\"240\">\n</a>\n\n<!-- 新标签页打开，并加 rel 属性 -->\n<a href=\"https://www.example.com\" target=\"_blank\" rel=\"noopener\">在新标签页访问示例网站</a>",
        key_points: [
          "`<a>` 内可以放图片，图片就变成可点击的链接内容。",
          "链接文字应说明去向，避免只有一个「点击这里」。",
          "外部网址写全 `http://` 或 `https://`，漏写会被当作相对路径。",
          "`target=\"_blank\"` 时建议加 `rel=\"noopener\"`。"
        ],
        pitfalls: [
          {
            wrong: "<a href=\"www.example.com\">示例网站</a>",
            right: "<a href=\"https://www.example.com\">示例网站</a>",
            note: "漏写协议头，浏览器会把整串内容当成站内的相对路径，去当前目录下找名为 www.example.com 的文件，结果是找不到页面。"
          }
        ],
        links: [
          {
            text: "下一节图像的 `src` 属性用的是同一套路径写法，可以对照理解",
            targetLesson: "l07"
          }
        ]
      }
    ],
    demo: {
      title: "本节综合示例：带目录的页面，含站内链接、站外链接与页内锚点",
      code: "<!DOCTYPE html>\n<html lang=\"zh-CN\">\n  <head>\n    <meta charset=\"UTF-8\">\n    <title>超链接综合示例</title>\n  </head>\n  <body>\n    <h1 id=\"top\">校园资讯</h1>\n\n    <!-- 页内目录：每条链接的 href 都是井号 + 下方标题的 id -->\n    <p>\n      <a href=\"#notice\">通知公告</a> |\n      <a href=\"#activity\">校园活动</a> |\n      <a href=\"#about\">关于本页</a>\n    </p>\n    <hr>\n\n    <h2 id=\"notice\">通知公告</h2>\n    <p>新学期选课系统将于 9 月 1 日开放，详情见<a href=\"https://www.example.com\" target=\"_blank\" rel=\"noopener\">教务系统公告页</a>。</p>\n\n    <h2 id=\"activity\">校园活动</h2>\n    <p>本周六在图书馆前广场举办社团招新，报名事宜参见<a href=\"contact.html\">联系方式页面</a>。</p>\n\n    <h2 id=\"about\">关于本页</h2>\n    <p>本页所有内容仅作教学演示，<a href=\"#top\">回到页首</a>。</p>\n  </body>\n</html>",
      effect_note:
        "保存为 links.html 后打开：顶部「校园资讯」下方一行有三个带下划线的链接，点击「校园活动」页面立刻滚动到同名标题处，浏览器地址栏末尾出现 `#activity`；点击「教务系统公告页」会在新标签页打开站外页面；点击「联系方式页面」会尝试打开与 links.html 同级的 contact.html，若该文件不存在则提示找不到页面——这正是相对路径要写对的原因；点击「回到页首」滚回页面顶部。"
    },
    exercises: [
      {
        id: "e06-1",
        type: "单选",
        difficulty: "基础",
        stem: "在超链接标签中，用来指定目标地址的属性是（ ）。",
        options: ["href", "src", "target", "alt"],
        answer: "href",
        analysis: "`href` 是 Hypertext Reference 的缩写，用来指定链接的目标地址；`src` 用于图像、音视频等外部资源，`target` 决定打开方式，`alt` 是图像的替代文字。",
        point_ref: "k06-1"
      },
      {
        id: "e06-2",
        type: "单选",
        difficulty: "基础",
        stem: "希望点击链接后在新标签页中打开目标页面，`target` 属性应写为（ ）。",
        options: ["target=\"_blank\"", "target=\"_self\"", "target=\"_new\"", "target=\"_top\""],
        answer: "target=\"_blank\"",
        analysis: "`_blank` 表示新建标签页（或新窗口）打开，`_self` 是默认值，表示在当前标签页打开；`_new` 不是标准取值。",
        point_ref: "k06-1"
      },
      {
        id: "e06-3",
        type: "判断",
        difficulty: "基础",
        stem: "给 `<a>` 标签漏写 href 属性时，其中的文字仍会显示为带下划线的可点击链接。",
        options: ["正确", "错误"],
        answer: "错误",
        analysis: "没有 `href`，浏览器就不知道目标地址，`<a>` 不再是可点击的链接，通常也不会加下划线，只是变成一段普通的行内文字。",
        point_ref: "k06-1"
      },
      {
        id: "e06-4",
        type: "多选",
        difficulty: "基础",
        stem: "当前文件是 `site/pages/news.html`，要链接到 `site/index.html`，下列写法中能正确跳转的有（ ）。",
        options: [
          "<a href=\"../index.html\">返回首页</a>",
          "<a href=\"../../index.html\">返回首页</a>",
          "<a href=\"index.html\">返回首页</a>",
          "<a href=\"./../index.html\">返回首页</a>"
        ],
        answer: ["<a href=\"../index.html\">返回首页</a>", "<a href=\"./../index.html\">返回首页</a>"],
        analysis: "news.html 在 pages 目录里，index.html 在上一层目录，因此要用 `../` 先回到上一级。`./` 表示当前目录，`./../index.html` 与 `../index.html` 等价，同样正确。`href=\"index.html\"` 会到 pages 里找（不存在），`../../index.html` 则多退了一层。",
        point_ref: "k06-2"
      },
      {
        id: "e06-5",
        type: "代码补全",
        difficulty: "基础",
        stem: "补全代码，实现站内锚点跳转：点击「跳到报名表」，滚动到 `id` 为 `form` 的标题。",
        code_snippet: "<h2 ____=\"form\">报名表</h2>\n……\n<a href=\"____form\">跳到报名表</a>",
        answer: ["id", "#"],
        analysis: "页内锚点需要两处配合：目标标题用 `id=\"form\"` 设置标识符，链接的 `href` 写成 `#form`（井号不能省）。",
        point_ref: "k06-3"
      },
      {
        id: "e06-6",
        type: "简答",
        difficulty: "基础",
        stem: "指出下面代码的错误并改正：`<a href=\"www.example.com\">示例网站</a>`",
        answer:
          "错误是漏写了协议头。没有 `https://`，浏览器会把 `www.example.com` 当作站内的相对路径，在当前目录下寻找这个文件，结果找不到页面。正确写法：`<a href=\"https://www.example.com\">示例网站</a>`。",
        analysis: "判断一个地址是绝对路径还是相对路径，关键看有没有协议头（或站点根目录的 `/`）。指向外部网站时必须写完整网址。",
        point_ref: "k06-2"
      }
    ],
    summary: [
      "超链接用 `<a>` 创建，`href` 指定目标地址，`target` 决定在当前页（`_self`）还是新标签页（`_blank`）打开。",
      "绝对路径写完整网址（含 `https://`），相对路径以当前文件为起点：同级直写文件名、下级加文件夹名、上级用 `../`。",
      "页内锚点由目标元素的 `id` 与 `href=\"#id\"` 配合完成，`href=\"#\"` 回到页面顶部。",
      "`<a>` 中放 `<img>` 可以让图片成为可点击的链接，链接文字要能说明去向。"
    ],
    next_hint: "链接解决了「跳到哪里」，接下来解决「看得见」：用 `<img>` 把照片、图标放进页面，同时弄清 `src` 与 `alt` 这两个最容易被忽略的属性。",
    prev: "l05",
    next: "l07"
  },
  {
    id: "l07",
    chapter: "ch3",
    section: "3.2.1 图像",
    page: "p32",
    duration: "1 课时（45分钟）",
    title: "图像标签：把图片放进网页",
    objectives: [
      "能写出 `<img src=\"…\" alt=\"…\">`，说明 `src` 与 `alt` 各自的用途。",
      "能说出 JPG、PNG、GIF、WebP 四种常用网页图片格式的特点与适用场景。",
      "能通过只设置一个方向的宽高实现等比缩放，并说出图像作为链接内容时的写法。"
    ],
    knowledge: [
      {
        id: "k07-1",
        title: "`<img>` 标签与 `src`、`alt` 属性",
        explanation:
          "网页中插入图片使用 `<img>` 标签，img 是 image（图像）的缩写。它与 `<br>`、`<hr>` 一样是空元素，没有结束标签，内容由属性提供，写法上直接用一个开始标签收尾（HTML5 写成 `<img>` 即可）。两个最常用的属性是：`src`，source（来源）的缩写，指定图片文件的路径，写法与上一节链接的 `href` 完全一致；`alt`，alternative（替代）的缩写，指定一段文字，在图片加载失败时显示出来，同时供屏幕阅读器朗读给视障用户听。`alt` 不是可有可无的装饰，任何一张有信息含义的图片都必须写。",
        syntax: "<img src=\"图片路径\" alt=\"图片的文字说明\">",
        diagram: {
          id: "d-img-box",
          caption: "图像正常显示与加载失败时显示 alt 替代文字的对比"
        },
        code_example: "<!-- 相对路径指向 images 文件夹中的图片，alt 说明图片内容 -->\n<img src=\"images/campus.jpg\" alt=\"校园主楼正门的全景照片\">\n\n<!-- 纯装饰性的分割图片，alt 留空表示读屏时跳过 -->\n<img src=\"images/divider.png\" alt=\"\">",
        key_points: [
          "`<img>` 是空元素，只写一个标签，不要写成 `<img></img>`。",
          "`src` 指定图片路径，写法与 `<a>` 的 `href` 相同，可用相对路径或绝对路径。",
          "`alt` 提供替代文字，图片加载失败时显示，同时被读屏软件朗读。",
          "纯装饰图片可将 `alt` 设为空字符串 `alt=\"\"`，有意义的内容图必须写清说明。"
        ],
        pitfalls: [
          {
            wrong: "<img src=\"images/campus.jpg\" alt=\"图片\"></img>",
            right: "<img src=\"images/campus.jpg\" alt=\"校园主楼正门的全景照片\">",
            note: "`<img>` 是空元素，多写的 `</img>` 不合法；`alt=\"图片\"` 这种没有信息的文字，对读屏用户和加载失败场景都毫无帮助。"
          },
          {
            wrong: "<img alt=\"校园主楼正门的全景照片\">",
            right: "<img src=\"images/campus.jpg\" alt=\"校园主楼正门的全景照片\">",
            note: "只写 `alt` 不写 `src`，浏览器不知道要显示哪张图，页面上只会出现一段替代文字。"
          }
        ],
        confusions: [
          {
            a: "`src`",
            b: "`alt`",
            diff: "`src` 是图片的地址，决定显示哪张图；`alt` 是图片的文字描述，图片显示不出来时顶替它，也供读屏软件朗读。"
          },
          {
            a: "`href`（`<a>` 的）",
            b: "`src`（`<img>` 的）",
            diff: "两者都填路径，但含义不同：`href` 表示「点击后去哪里」，`src` 表示「这个元素要嵌入什么资源」。"
          }
        ]
      },
      {
        id: "k07-2",
        title: "常用网页图片格式与选用",
        explanation:
          "浏览器能识别的图片格式不少，网页上最常见的是四种，选错格式会影响加载速度和显示效果。JPG（JPEG）擅长表现照片中丰富的色彩和渐变，体积小，但不支持透明背景，反复压缩会有噪点，适合风景照、人物照。PNG 支持透明背景和清晰的边缘，无损压缩，体积通常比 JPG 大，适合图标、logo、需要透明叠加的素材。GIF 只支持 256 色，最大特点是能存动画，适合简单的小动图和低色数图形，做照片会明显失真。WebP 是较新的格式，在同等画质下体积比 JPG、PNG 更小，并同时支持透明和动画，现代浏览器已广泛支持，是当前的优选格式。",
        code_example: "<!-- 同一张照片，按用途选择格式 -->\n<img src=\"images/campus.jpg\" alt=\"校园主楼全景照片\">\n<!-- 带透明背景的校徽 -->\n<img src=\"images/logo.png\" alt=\"学校校徽\">\n<!-- 简单的小动画图标 -->\n<img src=\"images/loading.gif\" alt=\"正在加载\">",
        key_points: [
          "JPG：色彩丰富、体积小，适合照片，不支持透明。",
          "PNG：支持透明、边缘清晰，适合图标与 logo，体积较大。",
          "GIF：最多 256 色，支持简单动画，不适合照片。",
          "WebP：体积更小，同时支持透明与动画，现代浏览器的优选格式。"
        ],
        pitfalls: [
          {
            wrong: "把手机拍的 3MB 大照片直接作为网页配图使用。",
            right: "先把长边缩小到实际显示尺寸，再按内容选 JPG 或 WebP 格式保存。",
            note: "浏览器会按原尺寸下载整张图片。图再大，显示区域也只有几百像素宽，白白拖慢页面加载。"
          }
        ]
      },
      {
        id: "k07-3",
        title: "尺寸控制：`width`、`height` 与等比缩放",
        explanation:
          "`<img>` 还常配三个属性。`width` 和 `height` 用来设置图片显示宽度和高度，单位默认是像素（px），只写数字不写单位，例如 `width=\"300\"`；也可以写百分比，如 `width=\"50%\"`，表示占父容器宽度的一半。保持原图比例很关键：只设置 `width` 或只设置 `height` 其中一个，浏览器会自动按原图比例算出另一个方向，图片不会变形；如果两个都写且比例与图片原始比例不一致，图片就会被拉伸或压扁。`title` 属性设置鼠标悬停在图片上时浮现的提示文字，它是补充说明，不能代替 `alt`。现代浏览器还会在图片下载前用 `width`、`height` 预留空间，减少页面跳动。",
        syntax: "<img src=\"图片路径\" alt=\"文字说明\" width=\"300\" title=\"悬停提示\">",
        code_example: "<!-- 只设置宽度，高度按原图比例自动计算，不会变形 -->\n<img src=\"images/campus.jpg\" alt=\"校园主楼全景照片\" width=\"480\">\n\n<!-- 百分比宽度：随父容器宽度自适应 -->\n<img src=\"images/logo.png\" alt=\"学校校徽\" width=\"30%\">",
        key_points: [
          "`width`、`height` 的单位默认是像素，只写数字，不写 `px`。",
          "只写宽或只写高，另一个方向会按原图比例自动换算，图片不变形。",
          "同时写宽和高且比例不符，会造成拉伸或压扁。",
          "`title` 是悬停提示，`alt` 是替代文字，二者作用不同、不能互换。"
        ],
        pitfalls: [
          {
            wrong: "<img src=\"images/campus.jpg\" alt=\"校园主楼全景照片\" width=\"300\" height=\"600\">（原图为 1200×800）",
            right: "<img src=\"images/campus.jpg\" alt=\"校园主楼全景照片\" width=\"300\">",
            note: "原图是 3:2 的横图，硬把显示尺寸改成 300×600 的竖图，画面会被明显压扁拉长。只设宽度，高度自动算成 200，比例就不会变。"
          }
        ]
      },
      {
        id: "k07-4",
        title: "图像的替代文字与可访问性",
        explanation:
          "`alt` 的价值有两层。第一层是「兜底」：图片文件路径写错、网络慢或在图片被关闭的浏览器环境中，图片区域会显示这段文字，用户至少能知道这里原本是什么内容。第二层是「无障碍」：视障用户借助屏幕阅读器上网，听到图片时读出的正是 `alt` 的内容，`alt` 写得清楚，他们才能获取图片承载的信息。因此 `alt` 应当描述图片的内容或用意，例如「2024 届毕业生全体合影」，而不是「图片」「照片1」这样空洞的文字；如果图片是一张带有文字信息的海报，`alt` 应把海报上的关键信息概括出来。当图片纯粹用于视觉装饰、不承载任何信息时，才写 `alt=\"\"`，让读屏软件直接跳过，避免念出一堆无意义的描述。",
        code_example: "<!-- 有信息含义的图片：alt 写清内容 -->\n<img src=\"images/graduate-2024.jpg\" alt=\"2024 届毕业生在图书馆前的全体合影\">\n\n<!-- 作为链接入口的图片：alt 说明点击后的去向 -->\n<a href=\"images/graduate-2024.jpg\">\n  <img src=\"images/graduate-2024-small.jpg\" alt=\"点击查看 2024 届毕业合影大图\" width=\"240\">\n</a>\n\n<!-- 纯装饰的分割线图案：alt 留空 -->\n<img src=\"images/divider.png\" alt=\"\">",
        key_points: [
          "`alt` 在图片加载失败时顶替图片显示，是排错时的重要线索。",
          "读屏软件朗读的是 `alt` 的内容，它决定了视障用户能否理解图片。",
          "`alt` 应描述图片的内容或用意，而不是「图片」「照片」这类空话。",
          "纯装饰图片写 `alt=\"\"`；图片作为链接时，`alt` 应说明点击后的去向。"
        ],
        pitfalls: [
          {
            wrong: "<img src=\"images/a.jpg\" alt=\"a\">",
            right: "<img src=\"images/a.jpg\" alt=\"学生在一楼大厅排队办理报到手续\">",
            note: "文件名、编号、单个字母都不是替代文字：读屏用户听到「a」仍不知道图中有什么，图片加载失败时用户也看不懂这里本来放的是什么。"
          }
        ],
        links: [
          {
            text: "图片既可以独立使用，也可以作为链接内容，回顾超链接的写法",
            targetLesson: "l06"
          }
        ]
      }
    ],
    demo: {
      title: "本节综合示例：图文混排的产品介绍卡片",
      code: "<!DOCTYPE html>\n<html lang=\"zh-CN\">\n  <head>\n    <meta charset=\"UTF-8\">\n    <title>图像综合示例</title>\n  </head>\n  <body>\n    <h1>校园纪念品</h1>\n\n    <div>\n      <h2>校徽徽章</h2>\n      <!-- 带透明背景的图标：PNG 格式，指定显示宽度 -->\n      <img src=\"images/badge.png\" alt=\"校徽徽章实物图，深蓝色圆形\" width=\"200\">\n      <p>直径 3 厘米，金属材质，背面别针式设计。</p>\n    </div>\n\n    <hr>\n\n    <div>\n      <h2>校园风景明信片</h2>\n      <!-- 照片类素材：JPG 格式；图片同时是链接入口 -->\n      <a href=\"images/postcard-big.jpg\" target=\"_blank\">\n        <img src=\"images/postcard-small.jpg\" alt=\"点击查看校园风景明信片大图\" width=\"320\" title=\"点击查看大图\">\n      </a>\n      <p>一套 6 张，取景自校园四季。</p>\n    </div>\n  </body>\n</html>",
      effect_note:
        "保存为 gallery.html，并在同级建立 images 文件夹放入 badge.png、postcard-small.jpg 后打开：两个商品各占一块区域，徽章图按宽度 200 等比显示，明信片缩略图宽 320，鼠标停在缩略图上会浮现「点击查看大图」提示，点击后在新标签页打开大图。可做一组对照实验：把徽章的 `src` 故意改错成 `badge.pnh`，刷新后图片位置上会出现蓝色的替代文字，说明 `alt` 在起作用；把删除 `alt` 与保留 `alt` 的两种情况对比，更能体会它的必要性。"
    },
    exercises: [
      {
        id: "e07-1",
        type: "单选",
        difficulty: "基础",
        stem: "在网页中插入图片，使用的标签是（ ）。",
        options: ["<img>", "<image>", "<pic>", "<a>"],
        answer: "<img>",
        analysis: "插入图片使用空元素 `<img>`，指定图片路径的属性是 `src`；`<image>` 不是标准标签，`<a>` 用来创建超链接。",
        point_ref: "k07-1"
      },
      {
        id: "e07-2",
        type: "单选",
        difficulty: "基础",
        stem: "哪张图最适合用 PNG 格式保存？（ ）",
        options: ["需要透明背景的校徽 logo", "手机拍摄的风景照片", "一段 3 秒的产品演示动画", "扫描版的多页合同"],
        answer: "需要透明背景的校徽 logo",
        analysis: "PNG 支持透明背景且边缘清晰，适合图标和 logo；风景照片更适合 JPG 或 WebP；简单动画可选 GIF；不宜用 PNG 存照片。",
        point_ref: "k07-2"
      },
      {
        id: "e07-3",
        type: "判断",
        difficulty: "基础",
        stem: "`<img>` 是空元素，写法应为单个 `<img src=\"…\" alt=\"…\">`，不能写成 `<img></img>`。",
        options: ["正确", "错误"],
        answer: "正确",
        analysis: "`<img>` 与 `<br>`、`<hr>` 一样没有内容和结束标签，图片内容通过属性指定。加上 `</img>` 是非法写法，虽然浏览器不会报错，但代码不规范。",
        point_ref: "k07-1"
      },
      {
        id: "e07-4",
        type: "多选",
        difficulty: "基础",
        stem: "关于图像的 alt 属性，下列说法正确的有（ ）。",
        options: [
          "图片加载失败时，alt 的文字会显示在图片的位置",
          "屏幕阅读器会把 alt 内容朗读给视障用户",
          "alt 应简单描述图片的内容或用意",
          "设置了 title 属性后就可以省略 alt"
        ],
        answer: [
          "图片加载失败时，alt 的文字会显示在图片的位置",
          "屏幕阅读器会把 alt 内容朗读给视障用户",
          "alt 应简单描述图片的内容或用意"
        ],
        analysis: "A、B、C 都是 `alt` 的作用与要求。D 错误：`title` 只是鼠标悬停时的提示，图片加载失败时不显示，也不被所有读屏软件朗读，不能替代 `alt`。",
        point_ref: "k07-4"
      },
      {
        id: "e07-5",
        type: "代码补全",
        difficulty: "基础",
        stem: "补全代码：插入 `images/campus.jpg`，图片加载失败时显示「校园主楼照片」，并按宽度 400 等比缩放。",
        code_snippet: "<img ____=\"images/campus.jpg\" ____=\"校园主楼照片\" width=\"400\">",
        answer: ["src", "alt"],
        analysis: "第一个空填 `src`，指定图片路径；第二个空填 `alt`，提供替代文字。只写 `width=\"400\"` 而不写 height，高度会按原图比例自动计算，图片不会变形。",
        point_ref: "k07-1"
      },
      {
        id: "e07-6",
        type: "简答",
        difficulty: "基础",
        stem: "原图尺寸是 1200×800 像素，写成 `<img src=\"images/campus.jpg\" alt=\"校园主楼照片\" width=\"300\" height=\"600\">` 显示会有什么问题？怎样修改？",
        answer:
          "原图宽高比是 3:2。同时指定 `width=\"300\"` 和 `height=\"600\"` 后比例变成 1:2，图片会被明显压扁、拉长变形。修改方法：只写 `width=\"300\"`（或只写 `height=\"200\"`），另一个方向由浏览器按原图比例自动计算，图片即可保持等比缩放。",
        analysis: "考查「只设一个方向保持比例」这一要点。判断是否变形的依据是显示宽高比与原图宽高比是否一致。",
        point_ref: "k07-3"
      }
    ],
    summary: [
      "`<img>` 是空元素，用 `src` 指定图片路径、`alt` 提供替代文字，路径写法与链接的 `href` 相同。",
      "按内容选格式：照片用 JPG 或 WebP，图标和透明素材用 PNG，简单动画用 GIF。",
      "尺寸用 `width`、`height` 控制，只设一个方向即可等比缩放，两个都设且比例不符会导致变形。",
      "`alt` 既是加载失败时的兜底文字，也是读屏软件朗读的内容，应描述图片内容而非写「图片」二字。"
    ],
    next_hint: "静态画面解决了，接下来让网页「动起来、响起来」：用 `<audio>` 和 `<video>` 嵌入音乐与视频，并记得给它们加上 controls，否则页面上什么控件都不会出现。",
    prev: "l06",
    next: "l08"
  },
  {
    id: "l08",
    chapter: "ch3",
    section: "3.2.2 音频 / 3.2.3 视频",
    page: "p34",
    duration: "1 课时（45分钟）",
    title: "音频与视频：给网页加上声音和影像",
    objectives: [
      "能写出 `<audio src=\"…\" controls></audio>` 与 `<video src=\"…\" controls></video>`，并说出两者与 `<img>` 的关键区别。",
      "能说明 `controls`、`loop`、`autoplay`、`muted`、`poster` 各属性的作用并正确组合使用。",
      "能用 `<source>` 为同一段音视频准备多种格式，理解浏览器如何从中挑选可播放的文件。"
    ],
    knowledge: [
      {
        id: "k08-1",
        title: "音频标签 `<audio>`",
        explanation:
          "HTML5 新增的 `<audio>` 标签用来在网页中嵌入音频（音乐、语音、音效）。音频没有画面可以看，必须依靠控件来播放，所以 `controls` 属性几乎是必写的：controls 意为「控件」，写上它浏览器才会显示播放/暂停按钮、进度条和音量控制条；不写它时，这段音频在页面上完全看不见，只能靠脚本或自动播放来播放。`<audio>` 是双标签，开始标签与结束标签之间可以写一段提示文字，当浏览器不支持 `<audio>` 时会显示这段文字。常用属性有 `controls`（显示控件）、`loop`（循环播放）、`autoplay`（自动播放）、`muted`（静音）和 `preload`（预加载策略）。",
        syntax: "<audio src=\"音频路径\" controls>您的浏览器不支持音频播放。</audio>",
        code_example: "<!-- 显示控件；循环播放；静音后自动播放（符合浏览器自动播放策略） -->\n<audio src=\"media/school-song.mp3\" controls loop muted autoplay>\n  您的浏览器不支持 audio 标签，请下载音频文件收听。\n</audio>",
        diagram: {
          id: "d-media-player",
          caption: "音频与视频标签在页面上呈现的播放器控件示意"
        },
        key_points: [
          "`<audio>` 是双标签，必须有结束标签 `</audio>`，不能写成空元素。",
          "`controls` 决定是否显示播放控件，不写时页面上看不到播放器。",
          "`loop` 循环播放，`autoplay` 自动播放，`muted` 静音，`preload` 控制预加载。",
          "开始与结束标签之间的文字是浏览器不支持该标签时的备用提示。"
        ],
        pitfalls: [
          {
            wrong: "<audio src=\"media/school-song.mp3\" autoplay>",
            right: "<audio src=\"media/school-song.mp3\" controls autoplay muted></audio>",
            note: "一是写成单标签漏了 `</audio>`，不合规范；二是只写 `autoplay` 不写 `controls`，页面上看不到播放器。另外新版浏览器会拦截带声音的自动播放，需配合 `muted` 才能自动播放。"
          }
        ],
        confusions: [
          {
            a: "`controls` 显示控件",
            b: "`autoplay` 自动播放",
            diff: "`controls` 控制「页面上是否显示播放按钮和进度条」；`autoplay` 控制「打开页面后是否自动开始播放」。两者互不替代：只写 `autoplay` 时用户看不到控件，也无法暂停。"
          }
        ]
      },
      {
        id: "k08-2",
        title: "视频标签 `<video>`",
        explanation:
          "`<video>` 标签用来在网页中嵌入视频，语法与 `<audio>` 基本相同：`src` 指定视频文件路径，`controls` 决定是否显示控件。视频特有的常用属性是 `poster`，用于指定一张封面图：视频尚未开始播放时，播放区域显示这张图片，而不是黑屏或第一帧，用户体验更好。`width`、`height` 可设置播放器的显示尺寸，同样只需指定一个方向即可按比例缩放。视频文件体积通常较大，`preload=\"none\"` 可以让浏览器先只加载必要信息、等用户点击播放再下载内容，适合页面上有多个视频的情况。`<video>` 同样是双标签。",
        syntax: "<video src=\"视频路径\" controls width=\"640\" poster=\"封面图路径\">\n  您的浏览器不支持视频播放。\n</video>",
        code_example: "<!-- 显示控件；宽度 640；未播放时显示封面图 -->\n<video src=\"media/intro.mp4\" controls width=\"640\" poster=\"images/intro-cover.jpg\">\n  您的浏览器不支持 video 标签，请下载视频文件观看。\n</video>",
        key_points: [
          "`<video>` 是双标签，`src` 指定视频路径，`controls` 显示播放控件。",
          "`poster` 指定播放前的封面图，视频未播放时显示。",
          "`width` 设置播放器宽度，只写一个方向可保持画面比例。",
          "`preload=\"none\"` 可避免打开页面就下载整段视频。"
        ],
        pitfalls: [
          {
            wrong: "<video src=\"media/intro.mp4\" width=\"640\">",
            right: "<video src=\"media/intro.mp4\" controls width=\"640\"></video>",
            note: "漏写 `controls` 时页面上只出现一块视频显示区域和可能的第一帧画面，没有任何按钮，用户既不能播放也不能暂停；同时漏了结束标签，写法不合规范。"
          }
        ]
      },
      {
        id: "k08-3",
        title: "多媒体属性：`controls`、`autoplay`、`loop`、`muted`",
        explanation:
          "`<audio>` 与 `<video>` 共用一套属性，理解每个属性的作用就能自由组合。`controls`：显示浏览器自带的播放控件，是用户能操作播放器的前提。`autoplay`：页面加载完成后自动播放。`loop`：播放到结尾后自动从头重播。`muted`：以静音状态播放。`preload`：预加载策略，`auto` 尽量加载、`metadata` 只加载时长等基本信息、`none` 不预加载，默认通常为 `metadata`。需要注意的是，现代浏览器普遍限制「带声音的自动播放」：只写 `autoplay` 往往不会生效，必须搭配 `muted`；这是浏览器为避免网页突然发声打扰用户所做的限制。`controls`、`autoplay`、`loop`、`muted` 这类不需要取值的属性称为布尔属性，写上即表示「开启」，不需要写成 `controls=\"true\"`。",
        syntax: "<video src=\"视频路径\" controls autoplay muted loop preload=\"metadata\"></video>",
        code_example: "<!-- 背景视频：静音自动播放并循环，带控件以便用户关闭声音 -->\n<video src=\"media/bg.mp4\" controls autoplay muted loop width=\"480\"></video>\n\n<!-- 用户主动播放的讲解视频：不自动播放，点击前只加载基本信息 -->\n<video src=\"media/lesson.mp4\" controls preload=\"metadata\" poster=\"images/lesson-cover.jpg\"></video>",
        key_points: [
          "`controls` 是能用鼠标操作播放器的前提，几乎总是要写。",
          "`autoplay` 自动播放、`loop` 循环、`muted` 静音，可组合使用。",
          "浏览器通常拦截带声音的自动播放，自动播放需配合 `muted`。",
          "`controls`、`loop`、`autoplay`、`muted` 是布尔属性，写上即生效，不必写属性值。"
        ],
        pitfalls: [
          {
            wrong: "<audio src=\"media/music.mp3\" autoplay></audio>（期待打开页面自动响起音乐）",
            right: "<audio src=\"media/music.mp3\" controls autoplay muted></audio>",
            note: "新版浏览器默认拦截有声音的自动播放，仅有 `autoplay` 时页面依然静默；想让用户能自行播放，必须提供 `controls`，需要自动播放则应加 `muted`。"
          }
        ],
        confusions: [
          {
            a: "`loop` 循环播放",
            b: "`autoplay` 自动播放",
            diff: "`autoplay` 决定「打开页面就播」，只影响开始；`loop` 决定「播完以后是否重头再来」，只影响结束之后的行为。"
          }
        ]
      },
      {
        id: "k08-4",
        title: "`<source>` 多格式兼容与标签对照",
        explanation:
          "不同浏览器支持的音视频格式并不完全一致，例如 Safari 对某些音频格式支持有限。稳妥的做法是不在 `<audio>`、`<video>` 上用 `src`，而是把它们写成容器，内部放多个 `<source>`，每个 `<source>` 用 `src` 指定一种格式的文件，并可以用 `type` 声明 MIME 类型。浏览器会自上而下检查，选第一个能播放的格式来用，都不支持时再显示容器中的提示文字。`<source>` 是空元素，没有结束标签。学到这里可以把三个媒体标签放在一起对照：`<img>` 是空元素、只有单标签；`<audio>`、`<video>` 是双标签，需要成对闭合；但三者都用 `src` 指向外部资源、都按路径规则找文件，路径写错的表现也一致——图片位置出现替代文字，音视频则完全不出现播放器。",
        syntax: "<video controls>\n  <source src=\"media/clip.mp4\" type=\"video/mp4\">\n  <source src=\"media/clip.webm\" type=\"video/webm\">\n  您的浏览器不支持视频播放。\n</video>",
        code_example: "<!-- 用 source 提供多种格式，浏览器自动挑一个能播的 -->\n<audio controls>\n  <source src=\"media/school-song.mp3\" type=\"audio/mpeg\">\n  <source src=\"media/school-song.ogg\" type=\"audio/ogg\">\n  您的浏览器不支持音频播放，请下载后收听。\n</audio>",
        key_points: [
          "`<audio>`、`<video>` 内可放多个 `<source>`，浏览器选择第一个能播放的格式。",
          "`<source>` 用 `src` 指定文件、用 `type` 声明 MIME 类型，是空元素。",
          "三种媒体标签都用 `src` 找资源：`<img>` 是空元素，`<audio>`、`<video>` 是双标签。",
          "容器中排最后的一句提示文字，会在所有格式都不支持时显示。"
        ],
        pitfalls: [
          {
            wrong: "<video src=\"media/clip.mp4\" controls><source src=\"media/clip.webm\"></video>",
            right: "<video controls>\n  <source src=\"media/clip.mp4\" type=\"video/mp4\">\n  <source src=\"media/clip.webm\" type=\"video/webm\">\n</video>",
            note: "容器上写了 `src` 后，浏览器只认这一个源文件，内部的 `<source>` 会被忽略，多格式兼容就失去了意义。要使用 `<source>`，就不要在 `<video>`、`<audio>` 上再写 `src`。"
          },
          {
            wrong: "<video controls><source src=\"media/clip.mp4\" type=\"video/mp4\"></video>（写成单标签或漏写容器）",
            right: "<video controls>\n  <source src=\"media/clip.mp4\" type=\"video/mp4\">\n</video>",
            note: "`<source>` 必须在 `<video>` 的开始标签与结束标签之间；把 `<source>` 直接写在 `<video>` 之外，浏览器不会把它当作视频源。"
          }
        ],
        confusions: [
          {
            a: "`<img>`（单标签）",
            b: "`<audio>` / `<video>`（双标签）",
            diff: "`<img>` 没有内容和结束标签，一个标签放完即止；`<audio>`、`<video>` 需要结束标签，中间既可以写不支持时的提示文字，也可以放多个 `<source>`。"
          }
        ],
        links: [
          {
            text: "三种媒体标签的路径写法都与 `<img>` 的 `src` 一致，可回顾图像一课",
            targetLesson: "l07"
          }
        ]
      }
    ],
    demo: {
      title: "本节综合示例：校园广播页，含音频、封面视频与多格式兼容",
      code: "<!DOCTYPE html>\n<html lang=\"zh-CN\">\n  <head>\n    <meta charset=\"UTF-8\">\n    <title>音频与视频综合示例</title>\n  </head>\n  <body>\n    <h1>校园广播站</h1>\n\n    <h2>本周节目</h2>\n    <!-- 音频：双标签，必须有 controls 才能看到播放器 -->\n    <audio src=\"media/radio-week28.mp3\" controls preload=\"metadata\">\n      您的浏览器不支持音频播放，请下载节目录音收听。\n    </audio>\n\n    <hr>\n\n    <h2>校园宣传片</h2>\n    <!-- 视频：带封面图，未播放时显示封面 -->\n    <video src=\"media/intro.mp4\" controls width=\"560\" poster=\"images/intro-cover.jpg\" preload=\"metadata\">\n      您的浏览器不支持视频播放，请下载视频文件观看。\n    </video>\n\n    <hr>\n\n    <h2>多格式兼容的音频</h2>\n    <!-- 不在 audio 上写 src，改用多个 source，由浏览器挑选 -->\n    <audio controls>\n      <source src=\"media/school-song.mp3\" type=\"audio/mpeg\">\n      <source src=\"media/school-song.ogg\" type=\"audio/ogg\">\n      您的浏览器不支持任何提供的音频格式。\n    </audio>\n  </body>\n</html>",
      effect_note:
        "保存为 broadcast.html，并在同级建立 media 与 images 文件夹放入对应文件后打开：三段影音各自占据一块区域，音频下方是一条带播放按钮、进度条和音量图标的播放条，视频区域一开始显示封面图，点击播放才开始播放画面，第三个播放器同样带有控件。对照实验：把第一个 `<audio>` 中的 `controls` 删掉，刷新后这一块区域完全空白——这就是忘记写 `controls` 的典型现象。"
    },
    exercises: [
      {
        id: "e08-1",
        type: "单选",
        difficulty: "基础",
        stem: "希望在页面中显示音频的播放按钮和进度条，必须为 `<audio>` 添加的属性是（ ）。",
        options: ["controls", "autoplay", "loop", "preload"],
        answer: "controls",
        analysis: "`controls` 控制是否显示浏览器自带的播放控件；`autoplay`、`loop`、`preload` 分别管自动播放、循环和预加载，都不会让页面上出现播放按钮。",
        point_ref: "k08-1"
      },
      {
        id: "e08-2",
        type: "单选",
        difficulty: "基础",
        stem: "视频尚未开始播放时，`<video>` 用来指定一张显示图片的属性是（ ）。",
        options: ["poster", "src", "alt", "title"],
        answer: "poster",
        analysis: "`poster` 是海报、封面图的意思，用来指定视频未播放时显示的图片，避免出现黑屏；`src` 是视频文件路径，`alt` 属于 `<img>`。",
        point_ref: "k08-2"
      },
      {
        id: "e08-3",
        type: "判断",
        difficulty: "基础",
        stem: "`<audio>` 和 `<video>` 都是双标签，必须写上结束标签。",
        options: ["正确", "错误"],
        answer: "正确",
        analysis: "音视频标签需要在开始与结束标签之间放置不支持时的提示文字或 `<source>`，因此必须成对闭合。只有 `<img>`、`<br>`、`<hr>`、`<source>` 这类才是空元素。",
        point_ref: "k08-1"
      },
      {
        id: "e08-4",
        type: "多选",
        difficulty: "基础",
        stem: "关于音视频标签的属性，下列说法正确的有（ ）。",
        options: [
          "`loop` 表示播放结束后自动从头重新播放",
          "`muted` 表示以静音状态播放",
          "只写 `autoplay` 而不写 `muted`，新版浏览器可能拦截自动播放",
          "`controls`、`loop`、`autoplay` 必须写成 `controls=\"true\"` 才能生效"
        ],
        answer: [
          "`loop` 表示播放结束后自动从头重新播放",
          "`muted` 表示以静音状态播放",
          "只写 `autoplay` 而不写 `muted`，新版浏览器可能拦截自动播放"
        ],
        analysis: "A、B、C 正确。D 错误：`controls`、`loop`、`autoplay`、`muted` 都是布尔属性，只要出现在开始标签里就表示开启，不需要写属性值。",
        point_ref: "k08-3"
      },
      {
        id: "e08-5",
        type: "代码补全",
        difficulty: "基础",
        stem: "补全代码，用多格式兼容的方式嵌入音频，要求显示播放控件。",
        code_snippet: "<audio ____>\n  <____ src=\"media/song.mp3\" type=\"audio/mpeg\">\n  您的浏览器不支持音频播放。\n</audio>",
        answer: ["controls", "source"],
        analysis: "第一个空为 `controls`，让播放控件显示出来；第二个空是 `<source>`，用一个或多个 `<source>` 为容器提供不同格式的源文件，浏览器会选择第一个能播放的。",
        point_ref: "k08-4"
      },
      {
        id: "e08-6",
        type: "简答",
        difficulty: "基础",
        stem: "小明写的 `<audio src=\"media/song.mp3\"></audio>` 打开页面后什么也看不到，也说不出哪里错了。请说明原因和修改方法。",
        answer:
          "原因是漏写了 `controls` 属性。音频没有画面，播放器控件是由 `controls` 属性渲染出来的，不写时浏览器不会显示任何控件，页面上就只剩一片空白。修改为 `<audio src=\"media/song.mp3\" controls></audio>` 即可显示播放按钮和进度条。如果加上后仍然空白，再检查 `src` 的路径是否正确。",
        analysis: "考查 `controls` 的必要性。音视频与图片不同：图片即使加载失败也有替代文字占位，而不带控件的音频在页面上完全没有可见迹象，所以排错第一步是检查 `controls`。",
        point_ref: "k08-1"
      }
    ],
    summary: [
      "`<audio>`、`<video>` 用来嵌入声音与影像，都是双标签，`src` 指定资源路径。",
      "`controls` 让浏览器显示播放控件，缺少它时页面上看不到播放器；`autoplay` 自动播放、`loop` 循环、`muted` 静音。",
      "`<video>` 的 `poster` 可指定播放前显示的封面图，`width` 控制播放器宽度。",
      "要用 `<source>` 提供多种格式时，不要在 `<audio>`、`<video>` 上再写 `src`。",
      "`<img>` 是空元素，`<audio>`、`<video>` 是双标签，但三者都用 `src` 按同一套路径规则定位资源。"
    ],
    next_hint: "文本、链接、图片、音视频都能放了，但内容一多就乱。下一节用列表标签把「并列的几条」「有先后的几步」整理得井井有条。",
    prev: "l07",
    next: "l09"
  }
);
