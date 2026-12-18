import React from 'react';
import InterviewView from '../common/InterviewView';
import type {InterviewQuestion} from '../common/types';

const questions: InterviewQuestion[] = [
  {
    id: 1,
    question: 'What is Java and why is it platform-independent?',
    answer:
      'Java is a high-level language often compiled to bytecode. A compatible Java Virtual Machine runs that bytecode on different platforms. Native libraries and platform-specific file paths can still limit portability.',
    difficulty: 'easy',
  },
  {
    id: 2,
    question: 'What is the difference between JDK, JRE, and JVM?',
    answer:
      'The JVM executes bytecode. A Java Runtime Environment supplies the JVM and libraries needed to run programs. A Java Development Kit adds development tools such as the compiler javac and the debugger jdb.',
    difficulty: 'easy',
  },
  {
    id: 3,
    question: 'What is the difference between == and .equals() in Java?',
    answer:
      'For primitive operands, == compares values. Between two object references it checks whether they refer to the same object. Classes such as String override equals to compare content. Objects.equals(a, b) also handles null values.',
    difficulty: 'easy',
  },
  {
    id: 4,
    question: 'What are the four main pillars of OOP in Java?',
    answer:
      'Encapsulation (hiding state behind methods), Inheritance (reusing behavior via subclasses), Polymorphism (method overloading and overriding), and Abstraction (interfaces and abstract classes).',
    difficulty: 'easy',
  },
  {
    id: 5,
    question:
      'What is the difference between an interface and an abstract class?',
    answer:
      'An abstract class can have state (instance fields), constructors, and concrete methods, and a class can extend only one. An interface defines contracts (with default/static methods since Java 8), and a class can implement multiple interfaces.',
    difficulty: 'medium',
  },
  {
    id: 6,
    question:
      'What is the difference between checked and unchecked exceptions?',
    answer:
      'A checked exception must be caught or declared when it can escape a method. RuntimeException, Error and their subclasses are unchecked. IOException is checked, while IllegalArgumentException is unchecked.',
    difficulty: 'medium',
  },
  {
    id: 7,
    question: 'Why are Strings immutable in Java?',
    answer:
      'The contents of a String stay fixed after construction. Multiple callers can safely share the same instance, including pooled literals. Its hash stays consistent, which makes strings useful as map keys.',
    difficulty: 'medium',
  },
  {
    id: 8,
    question: 'How does HashMap work internally in Java?',
    answer:
      'HashMap derives a bucket from a key hash, then uses equality to identify the matching key. A collision can put multiple entries in one bucket. Large collision chains can become trees when the map has sufficient capacity. Keys that compare equal must have the same hash code.',
    difficulty: 'hard',
  },
  {
    id: 9,
    question: 'What does try-with-resources guarantee?',
    answer:
      'When control leaves a try-with-resources block, Java calls close on successfully initialized AutoCloseable resources in reverse order. If the block and close both throw, the original exception keeps the close failure as a suppressed exception.',
    difficulty: 'medium',
  },
  {
    id: 10,
    question:
      'Why can two threads lose an update with volatile int count and count++?',
    answer:
      'Volatile provides visibility for individual reads and writes. Incrementing is a read, an addition and a write, so two threads can read the same old value. Use AtomicInteger.incrementAndGet() for a single counter or protect related changes with the same lock.',
    difficulty: 'hard',
  },
  {
    id: 11,
    question:
      'Why can a method change a list but fail to replace the caller’s list?',
    answer:
      'Java passes a copy of the reference. Calling add through that copy changes the shared object. Assigning a new list to the parameter only replaces the local reference.',
    difficulty: 'easy',
  },
  {
    id: 12,
    question:
      'Why can an instance field be read before assignment while a local variable cannot?',
    answer:
      'Fields receive defaults such as zero, false or null during initialization. The compiler requires a local variable to be definitely assigned before any read.',
    difficulty: 'easy',
  },
  {
    id: 13,
    question: 'How does an empty string differ from a blank string?',
    answer:
      'isEmpty checks whether the length is zero. isBlank also accepts strings made entirely of whitespace. Both calls require a non-null receiver.',
    difficulty: 'easy',
  },
  {
    id: 14,
    question:
      'Why can adding one to Integer.MAX_VALUE produce a negative result?',
    answer:
      'Ordinary int arithmetic wraps when the signed range is exceeded. Math.addExact throws ArithmeticException on overflow. A long can represent the next value if the calculation is widened first.',
    difficulty: 'easy',
  },
  {
    id: 15,
    question: 'When would you prefer a StringBuilder for a report?',
    answer:
      'Use a builder to append many pieces in a loop and call toString once. This avoids constructing a succession of increasingly large intermediate strings.',
    difficulty: 'easy',
  },
  {
    id: 16,
    question: 'What exception can arise when assigning an Integer to an int?',
    answer:
      'A null Integer cannot be unboxed. Assigning it to int triggers NullPointerException. Validate the value or supply a deliberate fallback before conversion.',
    difficulty: 'easy',
  },
  {
    id: 17,
    question:
      'Why might a class lose its no-argument constructor after a change?',
    answer:
      'The compiler provides a default constructor only when a class declares no constructors. Adding a parameterized constructor removes that implicit option. Declare a no-argument constructor explicitly if callers need one.',
    difficulty: 'easy',
  },
  {
    id: 18,
    question:
      'Which members can another class in the same package access by default?',
    answer:
      'A member with no access modifier has package access. Other classes in the same package can use it. Public members have wider visibility, while private members are restricted to their enclosing top-level class and its nested classes.',
    difficulty: 'easy',
  },
  {
    id: 19,
    question:
      'Why can two Integer values compare differently with == after a number changes?',
    answer:
      'Boxing can reuse objects for some values, including small integer constants. Reference identity can therefore vary with the value and boxing context. Use Objects.equals for nullable wrappers.',
    difficulty: 'medium',
  },
  {
    id: 20,
    question:
      'How do hiding a static method and overriding an instance method differ?',
    answer:
      'A static call is selected using the compile-time type. Overridden instance methods are dispatched using the runtime object. Calling a static method through the class name makes that distinction clearer.',
    difficulty: 'medium',
  },
  {
    id: 21,
    question:
      'What if two unrelated interfaces provide the same default method?',
    answer:
      'An implementing class must resolve the conflict by overriding that method. Its implementation can call one direct parent implementation explicitly with InterfaceName.super.method().',
    difficulty: 'medium',
  },
  {
    id: 22,
    question:
      'Why avoid calling an overridable method inside a base constructor?',
    answer:
      'The call may reach a subclass override before subclass initializers and constructor code have run. It can observe default values or incomplete state. Defer the call or use a private helper.',
    difficulty: 'medium',
  },
  {
    id: 23,
    question: 'How can equal objects still appear twice in a HashSet?',
    answer:
      'If equals reports equality but hashCode returns different values, lookups can search different buckets. Override both methods using consistent fields and keep those fields stable while the objects are stored.',
    difficulty: 'medium',
  },
  {
    id: 24,
    question: 'When would you prefer ArrayList to LinkedList?',
    answer:
      'ArrayList gives constant-time indexed access and usually good traversal locality. LinkedList must follow links to reach an index. Inserting through an already positioned linked-list iterator can be inexpensive.',
    difficulty: 'medium',
  },
  {
    id: 25,
    question: 'What is the difference between Arrays.asList and List.of?',
    answer:
      'Arrays.asList returns a fixed-size view backed by the array. Replacing elements is allowed. List.of produces an unmodifiable list and rejects null elements. Neither list supports adding new entries.',
    difficulty: 'medium',
  },
  {
    id: 26,
    question: 'Why can removing an item during an enhanced for loop fail?',
    answer:
      'A structural change outside the iterator can invalidate its traversal and trigger ConcurrentModificationException. Use removeIf for predicate-based removal or the iterator’s own remove method when supported.',
    difficulty: 'medium',
  },
  {
    id: 27,
    question: 'Why is List<Integer> incompatible with List<Number>?',
    answer:
      'If the assignment were allowed, a caller could add a Double to a list intended for integers. Use List<? extends Number> to read numeric elements when the exact subtype can vary.',
    difficulty: 'medium',
  },
  {
    id: 28,
    question:
      'How can you distinguish a missing map key from a key mapped to null?',
    answer:
      'On a map that permits null values, get can return null in both cases. containsKey distinguishes them. A present null also prevents getOrDefault from substituting its fallback.',
    difficulty: 'medium',
  },
  {
    id: 29,
    question:
      'Why can Optional.orElse run a costly query even when a value is present?',
    answer:
      'Java evaluates method arguments before calling the method. orElse(load()) invokes load immediately. orElseGet(this::load) passes a supplier that runs only for an empty Optional.',
    difficulty: 'medium',
  },
  {
    id: 30,
    question: 'What happens when a method returns from its finally block?',
    answer:
      'The return replaces any pending result or exception from the try or catch block. This can hide failures. Keep cleanup in finally and return the result outside it.',
    difficulty: 'medium',
  },
  {
    id: 31,
    question:
      'How can subList retain a large list or reflect unexpected edits?',
    answer:
      'A subList is a backed view. Updates through the view affect the original, and the view can keep the original storage reachable. Copy the selected elements into a new ArrayList for an independent snapshot.',
    difficulty: 'hard',
  },
  {
    id: 32,
    question:
      'Why can a TreeSet discard entries that are distinct according to equals?',
    answer:
      'A TreeSet uses its ordering to decide uniqueness. A comparator based only on age treats people of equal age as the same entry. Include a stable distinguishing field when separate entries must survive.',
    difficulty: 'hard',
  },
  {
    id: 33,
    question:
      'Why does a method accepting List<String> conflict with one accepting List<Integer>?',
    answer:
      'Type erasure reduces both parameter types to List in the method signatures used by the JVM. The declarations clash. Use different names or signatures that remain distinguishable after erasure.',
    difficulty: 'hard',
  },
  {
    id: 34,
    question:
      'How can a parallel stream corrupt a result accumulated in an ArrayList?',
    answer:
      'Multiple workers can call add on the same unsynchronized list. Use a collector such as Collectors.toList() so workers can accumulate separate partial results and combine them safely.',
    difficulty: 'hard',
  },
  {
    id: 35,
    question:
      'What does a synchronized instance method lock, and why might two calls still overlap?',
    answer:
      'It locks the receiver object. Calls on distinct instances can run concurrently. Protect class-wide state with a shared lock, such as the class monitor used by a static synchronized method.',
    difficulty: 'hard',
  },
  {
    id: 36,
    question: 'Why does a condition checked before Object.wait need a loop?',
    answer:
      'A thread can wake spuriously, or another thread can consume the available work before the awakened thread reacquires the monitor. Recheck the condition while holding the same monitor before proceeding.',
    difficulty: 'hard',
  },
  {
    id: 37,
    question:
      'How can two bank transfers deadlock when each locks both accounts?',
    answer:
      'Opposite transfers may hold one account lock each while waiting for the other. Acquire locks in one consistent order using unique account IDs, handling transfers to the same account separately.',
    difficulty: 'hard',
  },
  {
    id: 38,
    question: 'What should a worker do when catching InterruptedException?',
    answer:
      'Propagate it if the method contract allows. Otherwise finish required cleanup, restore the interrupt flag with Thread.currentThread().interrupt() and return or stop processing as appropriate.',
    difficulty: 'hard',
  },
  {
    id: 39,
    question:
      'Why can a cache grow indefinitely even with garbage collection enabled?',
    answer:
      'A reachable cache holds strong references to its entries. The collector cannot reclaim those entries while they remain reachable. Bound the cache, expire stale values or remove entries when their owners finish.',
    difficulty: 'hard',
  },
  {
    id: 40,
    question:
      'How do thenApply and thenCompose differ for an asynchronous lookup?',
    answer:
      'thenApply maps a successful result to another value. If the mapping returns a future, that gives a nested future. thenCompose connects the returned stage so callers await a single future for the final value.',
    difficulty: 'hard',
  },
];

export default function JavaInterview() {
  return <InterviewView courseId="Java" questions={questions} />;
}
