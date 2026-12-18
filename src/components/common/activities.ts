import type {Lesson} from './courses';
import type {Difficulty, InterviewQuestion, PracticeProblem} from './types';

// Authored programs use positive IDs. The two activities for a lesson share its
// position in the full course, even in filtered lists and the C++ shortcut.
export function activityIds(index: number) {
  return {build: -2 * index - 1, quiz: -2 * index - 2};
}

export function lessonPractice(
  lesson: Lesson,
  index: number,
): PracticeProblem[] {
  const ids = activityIds(index);
  const meta = {
    topic: lesson.title,
    difficulty: lesson.difficulty,
    category: lesson.section,
  };
  const {quiz} = lesson;
  return [
    {
      ...meta,
      id: ids.build,
      kind: 'Build',
      title: lesson.title,
      description: lesson.challenge,
      solution: lesson.example,
      expected: lesson.output,
      explanation: lesson.explanation,
    },
    {
      ...meta,
      id: ids.quiz,
      kind: 'Quiz',
      title: lesson.title,
      description: quiz.statement,
      solution: quiz.answer,
      explanation: lesson.description,
      quiz,
    },
  ];
}

export function lessonInterview(
  lesson: Lesson,
  index: number,
): InterviewQuestion[] {
  const {build, quiz} = activityIds(index);
  const difficulty: Difficulty = lesson.difficulty === 'hard' || lesson.difficulty === 'medium' ? lesson.difficulty : 'easy';
  const meta = {
    topic: lesson.title,
    difficulty,
    code: lesson.example,
  };
  return [
    {
      ...meta,
      id: build,
      kind: 'Concept',
      question: lesson.question,
      answer: [lesson.description, lesson.explanation, lesson.notes].join(
        '\n\n',
      ),
    },
    {
      ...meta,
      id: quiz,
      kind: 'Predict',
      question: lesson.prediction,
      answer: lesson.explanation,
      output: lesson.output,
    },
  ];
}
