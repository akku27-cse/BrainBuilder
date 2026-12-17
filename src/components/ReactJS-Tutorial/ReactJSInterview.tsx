import React from 'react';
import InterviewView from '../common/InterviewView';
import type {InterviewQuestion} from '../common/types';

const questions: InterviewQuestion[] = [
  {
    id: 1,
    question: 'What is React JS?',
    answer:
      'React is a JavaScript library for composing user interfaces from components. A component describes the UI for its current props and state, and a renderer such as React DOM applies the changes.',
    difficulty: 'easy',
  },
  {
    id: 2,
    question: 'What is JSX?',
    answer:
      'JSX is a syntax extension for JavaScript that looks similar to XML or HTML and is used with React to describe UI structure.',
    difficulty: 'easy',
  },
  {
    id: 3,
    question: 'What are hooks in React?',
    answer:
      'Hooks give function components and custom hooks access to features such as state, refs and effects. Call hooks such as useState and useEffect at the top level so their order stays consistent between renders.',
    difficulty: 'medium',
  },
  {
    id: 4,
    question: 'What is the Virtual DOM?',
    answer:
      'The term describes an in-memory representation of the UI produced during rendering. React reconciles a new description with the previous one and commits the necessary changes to the host environment.',
    difficulty: 'medium',
  },
  {
    id: 5,
    question: 'How do you pass data between components?',
    answer:
      'Pass data down through props and pass callbacks so children can notify a parent. If siblings need the same changing value, keep it in their nearest shared parent. Context can supply values to more distant descendants.',
    difficulty: 'easy',
  },
  {
    id: 6,
    question: 'What is a controlled input?',
    answer:
      'A controlled text field gets its value from React state. An onChange handler updates that state from the event. For example, <input value={name} onChange={e => setName(e.target.value)} /> keeps the displayed text in sync with name.',
    difficulty: 'easy',
  },
  {
    id: 7,
    question: 'Why should list keys stay stable when items move?',
    answer:
      'React uses keys to match siblings across renders. Stable item IDs let a row keep the correct local state when the list is reordered. An array index can associate an edited row with another record after insertion.',
    difficulty: 'medium',
  },
  {
    id: 8,
    question: 'When should a component use an effect?',
    answer:
      'Use an effect to synchronize with an external system such as a subscription, timer or browser API. Return a cleanup function to undo the work before the next relevant effect or on unmount. Compute values derived solely from props and state during rendering.',
    difficulty: 'medium',
  },
  {
    id: 9,
    question:
      'Why might two calls to setCount(count + 1) increase the counter only once?',
    answer:
      'Both calls read the same count captured by that render and request the same replacement value. Queue setCount(c => c + 1) twice so the second updater receives the result of the first.',
    difficulty: 'hard',
  },
  {
    id: 10,
    question:
      'How can a search component prevent an older response from overwriting a newer one?',
    answer:
      'Start a request in an effect keyed by the query. Have cleanup mark that request obsolete or abort it. Before updating either results or error state, ensure the response still belongs to the active query.',
    difficulty: 'hard',
  },
];

export default function ReactJSInterview() {
  return <InterviewView courseId="ReactJS" questions={questions} />;
}
