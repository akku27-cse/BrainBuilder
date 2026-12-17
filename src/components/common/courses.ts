import CData from '../C-Tutorial/cTutorialData.json';
import CPractice from '../C-Tutorial/practicePrograms.json';
import CppData from '../cpp/cppTutorialData.json';
import {cppPracticeProblems as CppPractice} from '../cpp/cppPracticeData';
import JavaData from '../Java-Tutorial/javaTutorialData.json';
import JavaPractice from '../Java-Tutorial/practicePrograms.json';
import PythonData from '../Python-Tutorial/pythonTutorialData.json';
import PythonPractice from '../Python-Tutorial/practicePrograms.json';
import JavaScriptData from '../JavaScript-Tutorial/javascriptTutorialData.json';
import JavaScriptPractice from '../JavaScript-Tutorial/practicePrograms.json';
import HTMLData from '../HTML-Tutorial/htmlTutorialData.json';
import HTMLPractice from '../HTML-Tutorial/practicePrograms.json';
import CSSData from '../CSS-Tutorial/cssTutorialData.json';
import CSSPractice from '../CSS-Tutorial/practicePrograms.json';
import SQLData from '../SQL-Tutorial/sqlTutorialData.json';
import SQLPractice from '../SQL-Tutorial/practicePrograms.json';
import ReactJSData from '../ReactJS-Tutorial/reactJSTutorialData.json';
import ReactJSPractice from '../ReactJS-Tutorial/practicePrograms.json';
import ReactNativeData from '../ReactNative-Tutorial/reactNativeTutorialData.json';
import ReactNativePractice from '../ReactNative-Tutorial/practicePrograms.json';
import type {PracticeProblem, TopicData} from './types';

export interface Lesson extends TopicData {
  title: string;
  key: string;
  section: string;
  sectionSummary?: string;
  stlOrOop?: boolean;
}

interface Course {
  name: string;
  icon: string;
  color: string;
  summary: string;
  lessons: Lesson[];
  problems: PracticeProblem[];
}

// The topic list, search, bookmarks and the reader all use the same records.
function makeLessons(id: string, data: Record<string, TopicData>): Lesson[] {
  return Object.entries(data).map(([title, topic]) => ({
    ...topic,
    title,
    key: id + '/' + title,
    section: topic.section ?? 'Basics',
  }));
}

const cppLessons: Lesson[] = CppData.sections.flatMap(section =>
  section.content.map(item => ({
    key: 'Cpp/' + item.id,
    title: item.title,
    section: section.title,
    sectionSummary: section.description,
    description: item.description,
    example: item.code,
    explanation: item.explanation,
    stlOrOop: section.id === 3 || [4.4, 4.5, 4.7, 4.9].includes(item.id),
  })),
);

export const courses = {
  C: {
    name: 'C',
    icon: 'language-c',
    color: '#3664D0',
    summary: 'From variables and loops to pointers, memory and files.',
    lessons: makeLessons('C', CData),
    problems: CPractice,
  },
  Cpp: {
    name: 'C++',
    icon: 'language-cpp',
    color: '#205695',
    summary:
      'Build on the basics with classes, templates and the standard library.',
    lessons: cppLessons,
    problems: CppPractice,
  },
  Java: {
    name: 'Java',
    icon: 'language-java',
    color: '#C04821',
    summary: 'Explore classes, interfaces, collections and exception handling.',
    lessons: makeLessons('Java', JavaData),
    problems: JavaPractice,
  },
  Python: {
    name: 'Python',
    icon: 'language-python',
    color: '#2565A4',
    summary: 'Use collections, write functions and organize code into modules.',
    lessons: makeLessons('Python', PythonData),
    problems: PythonPractice,
  },
  JavaScript: {
    name: 'JavaScript',
    icon: 'language-javascript',
    color: '#A35D00',
    summary:
      'Work with functions, objects, browser events and asynchronous code.',
    lessons: makeLessons('JavaScript', JavaScriptData),
    problems: JavaScriptPractice,
  },
  HTML: {
    name: 'HTML',
    icon: 'language-html5',
    color: '#CA411B',
    summary: 'Use semantic markup to structure pages, media and forms.',
    lessons: makeLessons('HTML', HTMLData),
    problems: HTMLPractice,
  },
  CSS: {
    name: 'CSS',
    icon: 'language-css3',
    color: '#1963B4',
    summary:
      'Control the box model and build layouts that adapt to screen size.',
    lessons: makeLessons('CSS', CSSData),
    problems: CSSPractice,
  },
  SQL: {
    name: 'SQL',
    icon: 'database-outline',
    color: '#6742BB',
    summary: 'Filter records, join tables and turn rows of data into answers.',
    lessons: makeLessons('SQL', SQLData),
    problems: SQLPractice,
  },
  ReactJS: {
    name: 'React JS',
    icon: 'react',
    color: '#007693',
    summary: 'Build interactive interfaces with components, state and hooks.',
    lessons: makeLessons('ReactJS', ReactJSData),
    problems: ReactJSPractice,
  },
  ReactNative: {
    name: 'React Native',
    icon: 'cellphone',
    color: '#6446C8',
    summary:
      'Build mobile screens, navigate between them and store data locally.',
    lessons: makeLessons('ReactNative', ReactNativeData),
    problems: ReactNativePractice,
  },
} satisfies Record<string, Course>;

export type CourseId = keyof typeof courses;
export interface CourseProps {
  courseId: CourseId;
}
export const courseIds = Object.keys(courses) as CourseId[];

export const libraryLessons = courseIds.flatMap(courseId =>
  courses[courseId].lessons.map(lesson => ({courseId, lesson})),
);

export const lessonsByKey = new Map(
  libraryLessons.map(entry => [entry.lesson.key, entry]),
);

export function matches(query: string, ...fields: string[]) {
  const text = fields.join(' ').toLowerCase();
  return query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .every(word => text.includes(word));
}
