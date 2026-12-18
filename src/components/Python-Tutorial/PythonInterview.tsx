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
  {
    id: 11,
    question: 'When should a comparison use is instead of ==?',
    answer:
      'Use is for identity, such as checking whether a value is None. Equality compares values according to the objects’ equality rules. Distinct lists can contain equal elements.',
    difficulty: 'easy',
  },
  {
    id: 12,
    question: 'When should a program use bytes instead of str?',
    answer:
      'Use bytes for binary data such as the contents of an image file. Use str for Unicode text. Encode text to bytes at an output boundary and decode incoming text bytes with the expected encoding.',
    difficulty: 'easy',
  },
  {
    id: 13,
    question:
      'How can removing one name leave an object available through another name?',
    answer:
      'del removes the selected binding. If a second name still refers to the object, the object remains accessible through that reference.',
    difficulty: 'easy',
  },
  {
    id: 14,
    question: 'What happens when you multiply a string by an integer?',
    answer:
      'The string is repeated that many times. A zero or negative multiplier produces an empty string. Convert numeric text to a number before multiplying when you need arithmetic.',
    difficulty: 'easy',
  },
  {
    id: 15,
    question: 'How do split() and split(" ") handle repeated spaces?',
    answer:
      'With no separator, split groups consecutive whitespace and ignores leading or trailing whitespace. A literal space separator splits at each space and can produce empty fields.',
    difficulty: 'easy',
  },
  {
    id: 16,
    question: 'Why use join to assemble a large number of text fragments?',
    answer:
      'join combines string elements with a chosen separator in one operation. Repeated concatenation can create many intermediate strings as the result grows.',
    difficulty: 'easy',
  },
  {
    id: 17,
    question: 'What is the purpose of an if __name__ == "__main__" guard?',
    answer:
      'The guard runs the enclosed code when the module serves as the entry point. Importing the module can expose its definitions without running that command-line workflow.',
    difficulty: 'easy',
  },
  {
    id: 18,
    question: 'How can a function return two results to separate variables?',
    answer:
      'A statement such as return minimum, maximum packs the values into a tuple. The caller can unpack it with low, high = bounds(values).',
    difficulty: 'easy',
  },
  {
    id: 19,
    question:
      'How do you distinguish a missing dictionary key from a key holding None?',
    answer:
      'Check key in mapping before reading, or pass a unique object as the default to get and compare by identity. A plain get call returns None for both cases.',
    difficulty: 'medium',
  },
  {
    id: 20,
    question:
      'Why does a dictionary sometimes keep just one entry for True, 1 and 1.0?',
    answer:
      'These keys compare equal and have equal hashes. Assigning any of them updates the same dictionary entry. Include an explicit type tag in the key if the application must distinguish them.',
    difficulty: 'medium',
  },
  {
    id: 21,
    question: 'What does dict.setdefault change that dict.get leaves alone?',
    answer:
      'For a missing key, setdefault inserts and returns the supplied default. get returns its fallback without modifying the dictionary. Both return the stored value when the key exists.',
    difficulty: 'medium',
  },
  {
    id: 22,
    question: 'How does zip handle input sequences with different lengths?',
    answer:
      'By default zip stops at the shortest sequence and ignores the remaining items. Use zip with strict=True when differing lengths should raise ValueError, or itertools.zip_longest to supply missing values.',
    difficulty: 'medium',
  },
  {
    id: 23,
    question: 'What makes a parameter positional-only or keyword-only?',
    answer:
      'Parameters before a slash in the signature are positional-only. Parameters after a bare star or a variable positional parameter are keyword-only. These markers can prevent ambiguous calls.',
    difficulty: 'medium',
  },
  {
    id: 24,
    question:
      'Why can printing a global name before a local assignment raise UnboundLocalError?',
    answer:
      'An assignment anywhere in the function usually makes that name local throughout its body. Reading it before the local assignment fails. Rename the local variable or pass the value in explicitly.',
    difficulty: 'medium',
  },
  {
    id: 25,
    question:
      'Why do several callbacks created inside one loop return the final loop value?',
    answer:
      'The functions look up the shared loop binding at call time. Capture each current value in a default parameter or create each callback through a factory with a separate local binding.',
    difficulty: 'medium',
  },
  {
    id: 26,
    question: 'How can changing one instance’s list affect another instance?',
    answer:
      'A mutable class attribute is shared by instances that have no overriding instance attribute. Initialize a fresh list on self inside __init__ when each instance owns its own data.',
    difficulty: 'medium',
  },
  {
    id: 27,
    question: 'When would you use a classmethod instead of a staticmethod?',
    answer:
      'A classmethod receives the class and can create instances of whichever subclass called it. A staticmethod receives no implicit class or instance, making it suitable for a related standalone calculation.',
    difficulty: 'medium',
  },
  {
    id: 28,
    question: 'How do __repr__ and __str__ serve different audiences?',
    answer:
      'repr gives a developer-facing representation useful for inspection. str gives a user-facing description. When a class has no custom __str__, the default generally falls back to its representation.',
    difficulty: 'medium',
  },
  {
    id: 29,
    question: 'Why can all([]) be true while any([]) is false?',
    answer:
      'all looks for a falsy element and finds none. any looks for a truthy element and also finds none. When validating a list that must contain at least one entry, check its length separately.',
    difficulty: 'medium',
  },
  {
    id: 30,
    question:
      'What is the difference between raise and raise error inside an exception handler?',
    answer:
      'A bare raise re-raises the active exception with its existing traceback. Explicitly raising the caught object again adds the new raise point to the traceback.',
    difficulty: 'medium',
  },
  {
    id: 31,
    question:
      'How can you expose a domain error while retaining the original parsing failure?',
    answer:
      'Catch the specific parsing exception and use raise InvalidRecord(...) from error. The new exception describes the domain failure and its __cause__ points to the original error.',
    difficulty: 'hard',
  },
  {
    id: 32,
    question:
      'When does a context manager suppress an exception from its with block?',
    answer:
      'Python passes exception details to __exit__. A truthy return suppresses the exception. Returning False or None allows it to propagate after cleanup.',
    difficulty: 'hard',
  },
  {
    id: 33,
    question:
      'What does the descriptor protocol have to do with bound methods?',
    answer:
      'A function in a class implements __get__. Access through an instance returns a bound method pairing that function with the instance. Calling it supplies the instance as the first argument.',
    difficulty: 'hard',
  },
  {
    id: 34,
    question:
      'Why should a custom __eq__ implementation also consider __hash__?',
    answer:
      'Equal hashable objects must have equal hashes. Defining equality alone usually makes instances unhashable. Only supply a hash based on equality fields that remain stable during use as keys.',
    difficulty: 'hard',
  },
  {
    id: 35,
    question:
      'How does a generator expression change the memory profile of sum?',
    answer:
      'A generator supplies each transformed value on demand. A list comprehension builds all transformed values before summation. The generator saves storage for the intermediate collection but still retains the input it needs.',
    difficulty: 'hard',
  },
  {
    id: 36,
    question: 'Why can adding an item while traversing a dictionary fail?',
    answer:
      'Dictionary iterators expect a stable key collection. Adding or deleting keys during traversal can raise RuntimeError or miss entries. Iterate over a snapshot of keys or build a replacement dictionary.',
    difficulty: 'hard',
  },
  {
    id: 37,
    question:
      'What causes a partially initialized module error during circular imports?',
    answer:
      'The first module begins executing and imports a second module that immediately requests a name the first has yet to define. Extract shared definitions into a third module or defer the dependency until needed.',
    difficulty: 'hard',
  },
  {
    id: 38,
    question:
      'Why can a blocking file operation stall unrelated asyncio tasks?',
    answer:
      'Synchronous I/O occupies the event-loop thread until it returns. For blocking I/O, await asyncio.to_thread with the blocking callable and arguments so other tasks can progress.',
    difficulty: 'hard',
  },
  {
    id: 39,
    question:
      'How should a coroutine handle cancellation while it owns a resource?',
    answer:
      'Use try and finally or an async context manager for cleanup. If handling asyncio.CancelledError directly, generally re-raise it after cleanup so callers and task groups can observe cancellation.',
    difficulty: 'hard',
  },
  {
    id: 40,
    question:
      'Why might a process pool be slower for thousands of tiny calculations?',
    answer:
      'Starting workers, serializing arguments and returning results all add overhead. Batch small inputs into larger chunks and measure the whole operation. Keep worker functions importable at module scope.',
    difficulty: 'hard',
  },
];

export default function PythonInterview() {
  return <InterviewView courseId="Python" questions={questions} />;
}
