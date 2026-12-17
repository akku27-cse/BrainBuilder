import React from 'react';
import InterviewView from '../common/InterviewView';
import type {InterviewQuestion} from '../common/types';

const questions: InterviewQuestion[] = [
  {
    id: 1,
    question: 'What are the key features of Python?',
    answer:
      'Python is interpreted, dynamically typed, high-level, object-oriented, and emphasizes readability through significant indentation and a rich standard library.',
    difficulty: 'easy',
  },
  {
    id: 2,
    question: 'What is the difference between a list and a tuple?',
    answer:
      'Lists are mutable sequences. A tuple keeps the same element references throughout its lifetime, though a list inside a tuple can still change. A tuple can be a dictionary key only when every element is hashable. A one-item tuple uses a trailing comma, as in (7,).',
    difficulty: 'easy',
  },
  {
    id: 3,
    question: 'What is a Python dictionary?',
    answer:
      'A dictionary maps unique hashable keys to values and preserves insertion order. Looking up a key usually takes constant time. Assigning an existing key replaces its value.',
    difficulty: 'easy',
  },
  {
    id: 4,
    question: 'What are *args and **kwargs in Python functions?',
    answer:
      '*args collects extra positional arguments into a tuple, while **kwargs collects extra keyword arguments into a dictionary.',
    difficulty: 'medium',
  },
  {
    id: 5,
    question: 'What is a list comprehension?',
    answer:
      'A concise syntax for creating a new list by applying an expression to items in an iterable, optionally filtering with an if clause, e.g. [x * x for x in nums if x > 0].',
    difficulty: 'easy',
  },
  {
    id: 6,
    question: 'What is a decorator in Python?',
    answer:
      'A decorator is a function (or callable) that takes another function and extends or modifies its behavior without permanently altering its source code, applied with the @decorator syntax.',
    difficulty: 'medium',
  },
  {
    id: 7,
    question: 'What is the difference between deep copy and shallow copy?',
    answer:
      'A shallow copy creates a new outer container that shares references to nested objects. copy.deepcopy recursively copies supported objects and tracks values already copied, preserving shared references within the new structure.',
    difficulty: 'medium',
  },
  {
    id: 8,
    question: 'What is the Global Interpreter Lock (GIL)?',
    answer:
      'In a GIL-enabled CPython interpreter, one thread executes Python bytecode at a time. Threads can still overlap I/O, and native extensions can release the lock. Separate processes can run CPU-heavy Python work in parallel.',
    difficulty: 'hard',
  },
  {
    id: 9,
    question: 'How does yield change a function?',
    answer:
      'A function containing yield normally returns a generator when called. Each next() request resumes the function until it yields another value or finishes. This allows a long input to be processed one item at a time.',
    difficulty: 'medium',
  },
  {
    id: 10,
    question:
      'Why can a list used as a default argument retain data from a previous call?',
    answer:
      'Python evaluates the default once when the function definition runs. Every call that omits the argument shares that same list. Use items=None and create a fresh list inside the function when items is None.',
    difficulty: 'hard',
  },
];

export default function PythonInterview() {
  return <InterviewView courseId="Python" questions={questions} />;
}
