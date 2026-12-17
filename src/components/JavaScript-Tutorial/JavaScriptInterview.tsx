import React from 'react';
import InterviewView from '../common/InterviewView';
import type {InterviewQuestion} from '../common/types';

const questions: InterviewQuestion[] = [
  {
    id: 1,
    question: 'What is the difference between var, let, and const?',
    answer:
      'var in a function is scoped to that function. let and const are block scoped and accessing them before initialization throws a ReferenceError. A const binding prevents reassignment, but the properties of an object it refers to can still change.',
    difficulty: 'easy',
  },
  {
    id: 2,
    question: 'What is the difference between == and ===?',
    answer:
      'Strict equality (===) compares without converting types. Loose equality (==) may convert operands, so 5 == "5" is true and 5 === "5" is false. When comparing objects, two distinct objects with the same fields still have different identities.',
    difficulty: 'easy',
  },
  {
    id: 3,
    question: 'What is a closure in JavaScript?',
    answer:
      'A closure is a function bundled together with its lexical environment, allowing an inner function to access variables from its outer scope even after the outer function has returned.',
    difficulty: 'medium',
  },
  {
    id: 4,
    question: 'What is hoisting in JavaScript?',
    answer:
      'Declarations create bindings before the surrounding code runs. A function declaration can usually be called earlier in its scope. A var binding starts as undefined, and a let or const binding is inaccessible until it is initialized.',
    difficulty: 'easy',
  },
  {
    id: 5,
    question: 'Explain the JavaScript Event Loop.',
    answer:
      'In a browser, the current task runs to completion. The browser drains microtasks, including promise reactions, before taking the next task. Consequently a fulfilled promise callback queued from a script runs before a zero-delay timer scheduled in that same script.',
    difficulty: 'hard',
  },
  {
    id: 6,
    question: 'What is the difference between null and undefined?',
    answer:
      'undefined is the default value of an uninitialized var binding and the result of reading a missing property. null is commonly assigned to indicate deliberate absence. They are distinct values under strict equality.',
    difficulty: 'easy',
  },
  {
    id: 7,
    question: 'What are Promises and async/await?',
    answer:
      'A promise represents an eventual fulfillment or rejection. An async function returns a promise. Awaiting it suspends the enclosing async function and resumes it later with a result, or throws the rejection at the await expression.',
    difficulty: 'medium',
  },
  {
    id: 8,
    question: 'What is event bubbling and delegation?',
    answer:
      'Event bubbling propagates an event from the target element up through its ancestors. Event delegation attaches one listener to a parent element to handle events for multiple child elements.',
    difficulty: 'medium',
  },
  {
    id: 9,
    question: 'When should you use map instead of forEach?',
    answer:
      'Use map to produce an array of transformed values. For example, [1, 2].map(n => n * 2) produces [2, 4]. Use forEach for side effects where the callback return values are discarded.',
    difficulty: 'medium',
  },
  {
    id: 10,
    question:
      'Why can awaiting an array of async map results finish too early?',
    answer:
      'map returns an array of promises. Awaiting that array returns the array itself. Use await Promise.all(ids.map(loadItem)) to wait for all the results in input order. A rejection rejects the combined promise but does not cancel the other requests.',
    difficulty: 'hard',
  },
];

export default function JavaScriptInterview() {
  return <InterviewView courseId="JavaScript" questions={questions} />;
}
