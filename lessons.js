(function () {
  'use strict';

  const { textbook = {}, chapters = [] } = window.COURSE_META || {};
  const parts = new Map();
  for (const lesson of window.COURSE_PARTS || []) {
    if (lesson && typeof lesson.id === 'string' && !parts.has(lesson.id)) {
      parts.set(lesson.id, lesson);
    }
  }

  const lessons = [];
  const lessonMap = Object.create(null);
  const chapterMap = Object.create(null);
  for (const chapter of chapters) {
    chapterMap[chapter.id] = chapter;
    for (const id of chapter.lessons) {
      const lesson = parts.get(id);
      if (lesson && lesson.chapter === chapter.id && !lessonMap[id]) {
        lessons.push(lesson);
        lessonMap[id] = lesson;
      }
    }
  }

  window.COURSE = { textbook, chapters, lessons, lessonMap, chapterMap };
})();
