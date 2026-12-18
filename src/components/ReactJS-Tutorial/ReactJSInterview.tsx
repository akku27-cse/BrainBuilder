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
  {
    id: 11,
    question:
      'Why does a paragraph display 0 when the list is empty and its length is used with &&?',
    answer:
      'JavaScript returns the left operand when it is falsy. React displays the number zero as text. Check items.length > 0 before && to give React a boolean instead.',
    difficulty: 'easy',
  },
  {
    id: 12,
    question:
      'Why is an item ID available in the list but missing from props.key in a row?',
    answer:
      'React uses key internally to match elements. Pass a separate prop such as itemId when the component also needs to read the identifier.',
    difficulty: 'easy',
  },
  {
    id: 13,
    question: 'Can a component return a string or render nothing?',
    answer:
      'A string is valid render output and appears as text. Returning null deliberately leaves the component with no visible output for that render.',
    difficulty: 'easy',
  },
  {
    id: 14,
    question:
      'What happens when JSX tries to display an entire user object inside a paragraph?',
    answer:
      'A plain record is not a renderable child. Select a field such as user.name or map the fields to elements. For debugging, display a string produced by JSON.stringify.',
    difficulty: 'easy',
  },
  {
    id: 15,
    question:
      'Why does a form submit when someone clicks its Show password button?',
    answer:
      'A button inside a form defaults to submit when its type is omitted. Give secondary actions type="button" and reserve type="submit" for the intended submission.',
    difficulty: 'easy',
  },
  {
    id: 16,
    question:
      'How should a checkbox handler determine whether the box is selected?',
    answer:
      'Read event.target.checked, which is a boolean. The value property is the field value a form can submit and may stay constant through multiple toggles.',
    difficulty: 'easy',
  },
  {
    id: 17,
    question:
      'Why would a component receive the literal text count instead of a numeric value?',
    answer:
      'A quoted JSX attribute such as total="count" passes a string. Use total={count} to evaluate the variable or total={3} for a numeric literal.',
    difficulty: 'easy',
  },
  {
    id: 18,
    question:
      'Can the same component render two different counters without a shared store?',
    answer:
      'Each mounted counter has its own state. Rendering two instances gives them independent values unless their parent deliberately supplies shared state.',
    difficulty: 'easy',
  },
  {
    id: 19,
    question:
      'Why does a default name appear for undefined but disappear when the server sends null?',
    answer:
      'Destructuring defaults apply when the property is absent or undefined. Use name ?? "Guest" if null should receive the same fallback while allowing an empty string.',
    difficulty: 'medium',
  },
  {
    id: 20,
    question:
      'What causes an uncontrolled input to become controlled after data arrives?',
    answer:
      'Starting with an undefined value lets the browser manage the input. Supplying a string later changes ownership. Initialize state to an empty string or pass value={name ?? ""} from the first render.',
    difficulty: 'medium',
  },
  {
    id: 21,
    question:
      'Why might typing into a child editor lose focus whenever the parent renders?',
    answer:
      'Defining the editor component inside the parent creates a new component type on every render. Move the definition to module scope and check that its key is stable.',
    difficulty: 'medium',
  },
  {
    id: 22,
    question:
      'Should a shopping cart keep both its items and the sum of their prices in state?',
    answer:
      'Compute the total from the current items in render. Keeping a second editable total creates opportunities for disagreement after removal, discount changes or quantity updates.',
    difficulty: 'medium',
  },
  {
    id: 23,
    question:
      'Why might copying props into useState leave a profile form showing the previous user?',
    answer:
      'React uses the initial state argument when the component mounts. Later prop changes do not automatically replace edits. Decide whether to control the draft from above, reset on a user change or preserve work for each user.',
    difficulty: 'medium',
  },
  {
    id: 24,
    question:
      'What changes when a function component calls a state setter with a partial object?',
    answer:
      'A useState setter replaces the whole value. Preserve other fields by returning a new object that spreads the previous value and then applies the changed fields.',
    difficulty: 'medium',
  },
  {
    id: 25,
    question:
      'An effect reconnects to a chat server after every keystroke. What dependency would you inspect?',
    answer:
      'Look for an options object constructed during render. A fresh reference counts as a change. Construct it inside the effect and depend on the actual connection settings such as room ID and URL.',
    difficulty: 'medium',
  },
  {
    id: 26,
    question:
      'Why is an async function unsuitable as the callback passed directly to useEffect?',
    answer:
      'An async function returns a promise. React expects an optional cleanup function. Start an inner async operation from a synchronous effect and return cleanup that cancels or ignores obsolete work.',
    difficulty: 'medium',
  },
  {
    id: 27,
    question:
      'Why might a timeout display an earlier search term after the field has changed?',
    answer:
      'Its callback closes over the render in which the timer was scheduled. Cancel and reschedule the timer on changes for a debounce, or explicitly read the latest value through a ref when that is the intended behavior.',
    difficulty: 'medium',
  },
  {
    id: 28,
    question:
      'When is a lazy state initializer useful for a component that parses a large document?',
    answer:
      'Pass a function such as useState(() => parse(raw)) to defer parsing until state initialization. Keep it pure because development checks can invoke initializers more than once. Decide separately how later document changes should affect edits.',
    difficulty: 'medium',
  },
  {
    id: 29,
    question:
      'How can an application preserve user input when hiding and showing a settings panel?',
    answer:
      'Leaving the panel mounted and hiding its content preserves its local state. If it must unmount, store the draft in a stable parent and pass it back when the panel returns.',
    difficulty: 'medium',
  },
  {
    id: 30,
    question:
      'Why does a user click trigger an analytics event twice when tracking is placed in a state updater?',
    answer:
      'React may call an updater more than once to check purity in development. Keep the updater limited to computing state and record the user action directly in the event handler.',
    difficulty: 'medium',
  },
  {
    id: 31,
    question:
      'When is rendering a component with JSX preferable to calling it like an ordinary function?',
    answer:
      'Use JSX for components so React owns their identity, state and Hook ordering. A direct call executes as part of the current component and can disturb Hook order when the call is conditional.',
    difficulty: 'medium',
  },
  {
    id: 32,
    question:
      'What can make a memoized consumer update when its own props stay equal?',
    answer:
      'A context value it reads may have changed. A provider that builds a new object on every render can notify all consumers. Stabilize the value when appropriate or separate contexts with distinct update patterns.',
    difficulty: 'hard',
  },
  {
    id: 33,
    question:
      'Why might a custom memo comparison make a button display current text but perform an outdated action?',
    answer:
      'The comparison may ignore a changed callback that captured an older render. Compare every relevant prop, including functions, or remove the custom comparator and let React render the current callback.',
    difficulty: 'hard',
  },
  {
    id: 34,
    question:
      'A concurrent render is interrupted before commit. Which work can safely have run during that render?',
    answer:
      'Pure calculations and JSX construction can be repeated or abandoned. DOM mutations, subscriptions and analytics during render could outlive abandoned work. Use the appropriate event or effect for each external operation.',
    difficulty: 'hard',
  },
  {
    id: 35,
    question:
      'How does useDeferredValue differ from waiting 300 milliseconds before starting a search?',
    answer:
      'A deferred value lets React keep older content visible while preparing a lower-priority render. It has no fixed delay and does not limit request frequency. A debounce explicitly postpones work until input settles.',
    difficulty: 'hard',
  },
  {
    id: 36,
    question:
      'Why might a Suspense fallback never appear while an effect loads a JSON file?',
    answer:
      'A fetch started after commit inside an effect does not suspend the render. Use explicit loading state for that request or a data source integrated with Suspense by the framework.',
    difficulty: 'hard',
  },
  {
    id: 37,
    question:
      'What can cause a hydration warning when the server and browser render the same timestamp?',
    answer:
      'Their local time zones, languages or formatters may produce different text. Send a shared deterministic initial representation and apply browser-specific formatting after hydration.',
    difficulty: 'hard',
  },
  {
    id: 38,
    question:
      'Why can a component read the context default even though it returns a provider in its own JSX?',
    answer:
      'useContext searches upward from the component that calls it. The provider returned by that component is below the lookup. Move the read into a descendant or place the provider above the reader.',
    difficulty: 'hard',
  },
  {
    id: 39,
    question:
      'How can a parent expose only a focus operation from a child editor in React 18?',
    answer:
      'Use forwardRef to accept a ref and useImperativeHandle to expose an object with a focus method. Keep the actual input ref private so the parent depends on a small supported interface.',
    difficulty: 'hard',
  },
  {
    id: 40,
    question:
      'Why can rendering a large list remain slow even after every row is wrapped in memo?',
    answer:
      'The parent still creates and compares many elements, and the browser may have thousands of nodes to lay out. Measure render and layout costs separately. Windowing or pagination reduces the number of mounted rows.',
    difficulty: 'hard',
  },
];

export default function ReactJSInterview() {
  return <InterviewView courseId="ReactJS" questions={questions} />;
}
