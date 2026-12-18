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
  {
    id: 11,
    question: 'Why can typeof null give a misleading result?',
    answer:
      'For historical reasons typeof null returns "object". Check value === null explicitly before reading properties or treating an unknown value as an object.',
    difficulty: 'easy',
  },
  {
    id: 12,
    question: 'How can you tell whether a value is actually an array?',
    answer:
      'Use Array.isArray(value). The typeof operator reports "object" for arrays and many other values. Array.isArray also works for arrays created in another browser frame.',
    difficulty: 'easy',
  },
  {
    id: 13,
    question: 'Why does NaN fail an equality check against itself?',
    answer:
      'Numeric equality defines NaN as unequal to every number, including itself. Number.isNaN(value) detects a numeric NaN without converting strings or other inputs first.',
    difficulty: 'easy',
  },
  {
    id: 14,
    question:
      'What does a function default parameter do when the argument is null?',
    answer:
      'The default applies to an omitted argument or an explicit undefined value. Passing null supplies a real value, so the function receives null.',
    difficulty: 'easy',
  },
  {
    id: 15,
    question: 'How do slice and splice differ when editing a list?',
    answer:
      'slice returns a shallow copy of a selected range. splice removes or inserts elements in the source array and returns an array of the removed elements.',
    difficulty: 'easy',
  },
  {
    id: 16,
    question: 'When should you use find rather than filter?',
    answer:
      'find stops at the first matching element and returns undefined if none qualifies. filter collects all matches into a new array, which can be empty.',
    difficulty: 'easy',
  },
  {
    id: 17,
    question: 'Why might a for-in loop be surprising when used on an array?',
    answer:
      'It visits enumerable string property names, including inherited enumerable properties. A for-of loop reads the array values through its iterator and ignores unrelated named properties.',
    difficulty: 'easy',
  },
  {
    id: 18,
    question: 'Why can 0.1 + 0.2 differ slightly from 0.3?',
    answer:
      'JavaScript numbers use binary floating point. These decimal fractions have no finite binary representation, so tiny rounding differences appear. For measurements, compare using a tolerance appropriate to the scale.',
    difficulty: 'easy',
  },
  {
    id: 19,
    question: 'Why does [1, 2, 3].map(parseInt) produce unexpected values?',
    answer:
      'map passes each value, index and array. parseInt interprets the index as the radix, so the second and third conversions fail here. Use map(value => parseInt(value, 10)) for decimal parsing.',
    difficulty: 'medium',
  },
  {
    id: 20,
    question: 'Why can Array(3).map(callback) skip every callback?',
    answer:
      'The array has length three but contains empty slots. map skips absent indices. Use Array.from({ length: 3 }, callback) to initialize every position.',
    difficulty: 'medium',
  },
  {
    id: 21,
    question:
      'What happens when reduce receives an empty array without an initial value?',
    answer:
      'There is no first element available to seed the accumulator, so reduce throws TypeError. Supply an appropriate identity such as zero for sums or one for products.',
    difficulty: 'medium',
  },
  {
    id: 22,
    question:
      'How does Object.is differ from strict equality for unusual numbers?',
    answer:
      'Object.is treats two NaN values as the same and distinguishes positive zero from negative zero. Strict equality gives the opposite answer in both cases.',
    difficulty: 'medium',
  },
  {
    id: 23,
    question: 'Why can two objects with identical fields survive in one Set?',
    answer:
      'Object entries are compared by reference identity. Distinct instances remain separate entries. To deduplicate records by an ID, store the IDs in a Set or use a Map keyed by ID.',
    difficulty: 'medium',
  },
  {
    id: 24,
    question:
      'How do you distinguish a missing property from an own property set to undefined?',
    answer:
      'Object.hasOwn(obj, key) checks whether the object itself defines that property. The in operator also checks the prototype chain. Reading the value alone gives undefined in both cases.',
    difficulty: 'medium',
  },
  {
    id: 25,
    question: 'Why might optional chaining still throw in user?.profile.name?',
    answer:
      'The optional access protects against a missing user. When user exists but profile is null or undefined, reading name still fails. Write user?.profile?.name to guard both levels.',
    difficulty: 'medium',
  },
  {
    id: 26,
    question: 'Does Object.freeze prevent changes to nested values?',
    answer:
      'Freezing restricts changes to the object’s own properties. Objects reached through those properties can still change unless they are separately frozen or replaced with immutable values.',
    difficulty: 'medium',
  },
  {
    id: 27,
    question:
      'Why can a return statement followed by a line break produce undefined?',
    answer:
      'Automatic semicolon insertion can terminate return at the line break. Put the expression or its opening parenthesis on the same line as return.',
    difficulty: 'medium',
  },
  {
    id: 28,
    question:
      'Why does removing a listener with an identical-looking arrow function fail?',
    answer:
      'Each arrow expression creates a new function object. Keep the original reference and use the same event type and capture setting when calling removeEventListener.',
    difficulty: 'medium',
  },
  {
    id: 29,
    question:
      'When should you choose debounce over throttle for an input handler?',
    answer:
      'Debounce waits for a quiet period after the last event, which suits search suggestions after typing. Throttle limits execution frequency while events continue, which suits ongoing scroll updates.',
    difficulty: 'medium',
  },
  {
    id: 30,
    question: 'How do preventDefault and stopPropagation differ?',
    answer:
      'preventDefault requests cancellation of a cancelable browser action such as form navigation. stopPropagation limits further event travel through the DOM. A call to one does not imply the other.',
    difficulty: 'medium',
  },
  {
    id: 31,
    question: 'How can a delayed search response overwrite newer results?',
    answer:
      'Overlapping requests may finish out of order. Associate each request with a sequence number and apply its result only if it is still current. Abort earlier requests when practical to save work.',
    difficulty: 'hard',
  },
  {
    id: 32,
    question:
      'What changes when a catch handler returns a value instead of throwing?',
    answer:
      'Returning an ordinary value recovers the chain and fulfills the next promise with that value. Throwing keeps the chain rejected until another handler recovers it.',
    difficulty: 'hard',
  },
  {
    id: 33,
    question:
      'Why might a try block in an async function fail to catch a rejected promise it returns?',
    answer:
      'Returning a promise directly can leave the try block before rejection. Using return await inside that block turns a later rejection into an exception at the await expression, where the local catch can handle it.',
    difficulty: 'hard',
  },
  {
    id: 34,
    question: 'Can Promise.race with a timeout stop the original request?',
    answer:
      'The race settles when one participant settles. The other work can continue independently. To stop a fetch, supply an AbortController signal and call abort when the deadline expires.',
    difficulty: 'hard',
  },
  {
    id: 35,
    question: 'What is the difference between Promise.any and Promise.race?',
    answer:
      'any fulfills with the first successful result and rejects with an AggregateError if every input rejects. race adopts the first settlement, even if it is a rejection.',
    difficulty: 'hard',
  },
  {
    id: 36,
    question:
      'Why can repeating queueMicrotask indefinitely make a page unresponsive?',
    answer:
      'Browsers drain the microtask queue before moving to the next task. A microtask that continually adds another can starve input and rendering. Split long work across tasks or use a worker.',
    difficulty: 'hard',
  },
  {
    id: 37,
    question: 'What does it mean for an imported ES module binding to be live?',
    answer:
      'An importer observes updates made by the exporting module to that binding. The importer cannot reassign the binding directly. A separate local variable assigned its current primitive value is a snapshot.',
    difficulty: 'hard',
  },
  {
    id: 38,
    question:
      'When would a WeakMap be preferable to a Map for object metadata?',
    answer:
      'A WeakMap lets metadata follow the lifetime of its object key without keeping that key alive on its own. Its entries cannot be enumerated, so use a Map when iteration is required.',
    difficulty: 'hard',
  },
  {
    id: 39,
    question:
      'Why can a JSON round trip be a poor substitute for a deep clone?',
    answer:
      'Dates can become strings, some values disappear and cyclic objects cause an error. structuredClone supports cycles and many built-in data types, though it also rejects unsupported values such as functions.',
    difficulty: 'hard',
  },
  {
    id: 40,
    question:
      'Why can a regular expression with the global flag alternate between success and failure on the same input?',
    answer:
      'A successful test updates lastIndex, so the next search starts later. A failed global search resets it. Omit the global flag for independent boolean checks or reset lastIndex explicitly.',
    difficulty: 'hard',
  },
];

export default function JavaScriptInterview() {
  return <InterviewView courseId="JavaScript" questions={questions} />;
}
