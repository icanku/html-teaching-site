(function () {
  'use strict';

  window.COURSE_PARTS = window.COURSE_PARTS || [];
  window.COURSE_META = {
    textbook: {
      title: 'Web 前端开发',
      authors: '孙俏、祖明、王新阳',
      publisher: '高等教育出版社',
      edition: '2021年8月第1版',
      isbn: '978-7-04-056494-5',
      mooc: '中国大学 MOOC · 北京林业大学《Web前端开发》',
      moocUrl: 'https://www.icourse163.org/course/BFU-1003382003',
      publisherUrl: 'https://xuanshu.hep.com.cn/front/book/findBookDetails?bookId=60f71301adb85dae6a2f4497'
    },
    chapters: [
      {
        id: 'ch2',
        title: '第2章 HTML 语法',
        pageRange: 'p16–22',
        summaryPage: 'p22',
        exercisePage: 'p22',
        lessons: ['l01', 'l02', 'l03', 'l04'],
        summary: [
          'HTML 使用标记描述网页的结构和内容，浏览器解析源代码后呈现网页。',
          '在开始标签中用属性提供附加信息，属性值通常使用引号包裹。',
          '普通元素由开始标签、内容和结束标签组成，`<img>`、`<br>` 等空元素没有结束标签。',
          '元素嵌套时应成对闭合，先打开的元素后闭合。',
          'HTML5 文档以 `<!DOCTYPE html>` 开头，`<head>` 包含文档信息，`<body>` 包含页面主体内容。'
        ],
        reviewTips: '从空白文件写出 HTML5 文档骨架，用浏览器打开，对照源代码、标签页标题和页面正文。'
      },
      {
        id: 'ch3',
        title: '第3章 HTML 常用标签',
        pageRange: 'p26–44',
        summaryPage: 'p43',
        exercisePage: 'p44',
        lessons: ['l05', 'l06', 'l07', 'l08', 'l09', 'l10', 'l11', 'l12'],
        summary: [
          '用 `<h1>` 至 `<h6>` 表达标题层级，用 `<p>` 表达段落。',
          '用 `<a href="…">` 创建链接，页内片段由 `#` 和目标元素的 `id` 组成。',
          '用 `<img>` 的 `src` 指定图像路径，用 `alt` 提供文字替代。',
          '`<audio>` 和 `<video>` 可通过 `controls` 显示浏览器提供的播放控件。',
          '根据内容关系选用无序列表 `<ul>`、有序列表 `<ol>` 或描述列表 `<dl>`。',
          '用 `<tr>` 组织表格行，用 `<th>` 和 `<td>` 区分表头与数据，合并格分别使用 `colspan` 和 `rowspan`。',
          '用 `<form>` 组织表单控件，按用途选择文本框、密码框、单选框、复选框、下拉列表和文本域。',
          '`<label>` 的 `for` 与控件的 `id` 对应，提交时用控件的 `name` 标识数据。'
        ],
        reviewTips: '练习制作包含目录链接、图像、表格与报名表单的网页，逐项检查路径、表格结构和表单标签。'
      }
    ]
  };
})();
