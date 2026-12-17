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
];

export default function JavaInterview() {
  return <InterviewView courseId="Java" questions={questions} />;
}
