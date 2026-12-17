import React from 'react';
import InterviewView from '../common/InterviewView';
import type {InterviewQuestion} from '../common/types';

const questions: InterviewQuestion[] = [
  {
    id: 1,
    question: 'What is the difference between C and C++?',
    answer:
      'C is primarily a procedural language, while C++ is a multi-paradigm language supporting procedural, object-oriented (classes, inheritance, polymorphism), and generic (templates, STL) programming.',
    difficulty: 'easy',
  },
  {
    id: 2,
    question:
      'What is the difference between a pointer and a reference in C++?',
    answer:
      'A pointer holds a memory address, can be null, and can be reassigned. A reference is an alias to an existing object, must be initialized when declared, and cannot be rebound.',
    difficulty: 'easy',
  },
  {
    id: 3,
    question: 'What are constructors and destructors?',
    answer:
      'A constructor initializes an object when it is created. A destructor (~ClassName) runs automatically when an object goes out of scope or is deleted to release resources.',
    difficulty: 'easy',
  },
  {
    id: 4,
    question:
      'What is a virtual function and why are virtual destructors important?',
    answer:
      'Calling a virtual method through a base pointer or reference can dispatch to the override in the actual object. Give a base class a virtual destructor when clients delete derived objects through base pointers so the complete object is destroyed.',
    difficulty: 'medium',
  },
  {
    id: 5,
    question: 'What is RAII in C++?',
    answer:
      'Resource Acquisition Is Initialization ties ownership to an object lifetime. For example, std::lock_guard acquires a mutex during construction and releases it during destruction, including when an exception unwinds the scope.',
    difficulty: 'medium',
  },
  {
    id: 6,
    question: 'What are smart pointers in modern C++?',
    answer:
      'unique_ptr provides exclusive ownership, shared_ptr provides reference-counted shared ownership, and weak_ptr holds a non-owning reference to break shared_ptr cycles.',
    difficulty: 'medium',
  },
  {
    id: 7,
    question: 'What is the difference between std::vector and std::list?',
    answer:
      'std::vector stores elements contiguously and supports constant-time indexing. std::list has bidirectional iterators and constant-time insertion or removal of one element at a known position, but finding that position can require a traversal.',
    difficulty: 'medium',
  },
  {
    id: 8,
    question: 'What is move semantics (std::move) and an rvalue reference?',
    answer:
      'An rvalue reference such as Widget&& can bind to a temporary or a value marked for reuse. std::move casts an expression to an rvalue. A selected move constructor or assignment operator performs the actual transfer. A moved-from standard string remains valid but its value is unspecified.',
    difficulty: 'hard',
  },
  {
    id: 9,
    question:
      'When can adding to a vector invalidate a pointer to one of its elements?',
    answer:
      'If push_back needs more capacity, the vector can allocate a new buffer. That invalidates all pointers, references and iterators into the old storage. Reserve enough capacity before retaining pointers, or keep indices and reacquire references after growth.',
    difficulty: 'medium',
  },
  {
    id: 10,
    question:
      'What is the rule of zero, and when would you consider the rule of five?',
    answer:
      'Prefer members such as std::vector and std::unique_ptr that already manage their resources. The compiler can then supply the appropriate special member functions. If a class directly owns a raw resource, decide how to implement or delete its destructor, copy constructor, copy assignment, move constructor and move assignment.',
    difficulty: 'hard',
  },
];

export default function CppInterview() {
  return <InterviewView courseId="Cpp" questions={questions} />;
}
