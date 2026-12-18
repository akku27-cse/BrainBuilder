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
  {
    id: 11,
    question: 'When would you prefer a local variable to a global variable?',
    answer:
      'Keep a value local when only one function needs it. Its limited scope makes ownership and changes easier to follow. Pass shared inputs explicitly when several functions need them.',
    difficulty: 'easy',
  },
  {
    id: 12,
    question:
      'What does the explicit keyword prevent on a single-argument constructor?',
    answer:
      'It prevents implicit conversion through that constructor in contexts such as passing an integer to a function expecting a custom quantity. Callers can still construct the quantity directly.',
    difficulty: 'easy',
  },
  {
    id: 13,
    question: 'How do prefix and postfix increment differ for an integer?',
    answer:
      'Both increment the integer. The prefix expression refers to the incremented value, while the postfix expression yields the previous value. In a loop that discards the result, either advances the counter once.',
    difficulty: 'easy',
  },
  {
    id: 14,
    question:
      'Why might a line read immediately after extracting an integer be empty?',
    answer:
      'Formatted extraction often leaves the newline in the stream. The following getline sees that delimiter immediately. Ignore the rest of the current line first, or use std::ws when leading whitespace can be discarded.',
    difficulty: 'easy',
  },
  {
    id: 15,
    question:
      'How does std::array differ from a built-in array when passed by value?',
    answer:
      'std::array is an object with a fixed size encoded in its type and can be copied as a whole. A built-in array parameter written as int a[] is adjusted to a pointer and carries no length.',
    difficulty: 'easy',
  },
  {
    id: 16,
    question:
      'Why is nullptr preferable to the integer literal zero for a missing pointer?',
    answer:
      'nullptr has a dedicated type that converts to pointer types. In an overload set with an integer and a pointer alternative, zero can select the integer overload while nullptr selects the pointer alternative.',
    difficulty: 'easy',
  },
  {
    id: 17,
    question: 'How does std::endl differ from writing a newline character?',
    answer:
      'std::endl writes a newline and also flushes the stream. A newline character alone lets the stream use its normal buffering policy, which is often more efficient inside a loop.',
    difficulty: 'easy',
  },
  {
    id: 18,
    question: 'What does a trailing const mean on a member function?',
    answer:
      'It allows the function to be called on a const object. Through that object the function can read ordinary members but cannot change them or call non-const member functions.',
    difficulty: 'easy',
  },
  {
    id: 19,
    question: 'What is the difference between int* const p and const int* p?',
    answer:
      'The first declaration fixes the pointer and permits changing its non-const target. The second permits changing the pointer while treating the target as read-only through that pointer.',
    difficulty: 'medium',
  },
  {
    id: 20,
    question: 'Why can auto lose a reference returned by a function?',
    answer:
      'An ordinary auto variable generally deduces a value type, so initializing it from a reference can copy the object. Use auto& for a mutable lvalue reference or const auto& for read-only access when the lifetime permits.',
    difficulty: 'medium',
  },
  {
    id: 21,
    question: 'When would std::string_view be a poor return type?',
    answer:
      'A view borrows character storage. Returning a view into a local string leaves it dangling when the function exits. Return an owning string or document a lifetime guaranteed by the caller.',
    difficulty: 'medium',
  },
  {
    id: 22,
    question:
      'What is object slicing and how can it affect a collection of shapes?',
    answer:
      'Copying a derived object into a base object by value preserves only the base portion. A vector of owning pointers to the base can retain each complete derived object and its virtual behavior.',
    difficulty: 'medium',
  },
  {
    id: 23,
    question: 'How does name hiding differ from overriding in a derived class?',
    answer:
      'A derived declaration can hide all base overloads with the same name during lookup. Overriding requires a matching virtual function. A using declaration can bring hidden base overloads back into the derived scope.',
    difficulty: 'medium',
  },
  {
    id: 24,
    question:
      'How can a C++17 program avoid accidental copies when iterating over a map?',
    answer:
      'Use a structured binding by reference, such as for (const auto& [key, value] : entries). Use auto& when the mapped values must change. The keys remain immutable through map iterators.',
    difficulty: 'medium',
  },
  {
    id: 25,
    question:
      'Why can removing matches with std::remove leave a vector the same size?',
    answer:
      'The algorithm moves retained elements toward the front and returns the logical end. Erase the trailing range from that iterator to the original end to change the container size.',
    difficulty: 'medium',
  },
  {
    id: 26,
    question:
      'What is the difference between at and operator[] for a vector index outside the valid range in C++17?',
    answer:
      'at checks the index and throws std::out_of_range. An out-of-bounds subscript violates the vector access requirements and has undefined behavior. Validate external indices or use checked access.',
    difficulty: 'medium',
  },
  {
    id: 27,
    question:
      'Why should a polymorphic exception generally be caught by const reference?',
    answer:
      'Catching by reference preserves the original exception type and avoids a copy. Catching a derived exception as its base by value can slice it. Use a bare throw to rethrow the current exception unchanged.',
    difficulty: 'medium',
  },
  {
    id: 28,
    question:
      'What can make a bounded integer loop run forever when counting backward with size_t?',
    answer:
      'An unsigned value always compares greater than or equal to zero. Decrementing zero wraps to the maximum value. Start at the size, check that it is positive and decrement before indexing, or use reverse iterators.',
    difficulty: 'medium',
  },
  {
    id: 29,
    question:
      'What does a function-local static variable remember between calls?',
    answer:
      'It has static storage duration. Its initialized value persists across calls. Since C++11, initialization of a function-local static is synchronized across threads, but later mutations still require suitable synchronization.',
    difficulty: 'medium',
  },
  {
    id: 30,
    question:
      'How does a scoped lock protect a critical section if an operation throws?',
    answer:
      'A std::lock_guard acquires a mutex on construction and releases it when its scope unwinds. All code accessing the shared state must follow the same locking discipline for the protection to be effective.',
    difficulty: 'medium',
  },
  {
    id: 31,
    question:
      'What distinguishes a forward declaration from a complete class definition?',
    answer:
      'A forward declaration introduces a type name. A pointer or reference to that type can often be declared immediately. Creating an object by value or accessing its members generally requires the complete definition.',
    difficulty: 'medium',
  },
  {
    id: 32,
    question:
      'When can marking a move constructor noexcept improve vector growth?',
    answer:
      'During reallocation, a vector can choose copying for a copyable element whose move might throw to preserve the old data on failure. A genuinely nonthrowing move allows efficient relocation without that risk.',
    difficulty: 'hard',
  },
  {
    id: 33,
    question:
      'What happens when a constructor throws after some members have been initialized?',
    answer:
      'Fully constructed members and base subobjects are destroyed in reverse construction order. The destructor of the incomplete most-derived object does not run. Resource-owning member types keep partial construction safe.',
    difficulty: 'hard',
  },
  {
    id: 34,
    question:
      'Why might returning std::move(local) from a function be slower than returning local?',
    answer:
      'An eligible named local can be constructed directly in the caller through named return value optimization. Explicitly casting it to an rvalue prevents that optimization. Returning the local by name still permits an implicit move when elision is unavailable.',
    difficulty: 'hard',
  },
  {
    id: 35,
    question:
      'Why is a named rvalue-reference parameter an lvalue inside the function?',
    answer:
      'The expression naming the parameter designates an existing object. Use std::move when deliberately consuming that object. In a forwarding function use std::forward<T> to preserve the value category originally supplied by the caller.',
    difficulty: 'hard',
  },
  {
    id: 36,
    question:
      'How can a custom equality operation make an unordered_map lookup unreliable?',
    answer:
      'Keys that compare equivalent must produce the same hash. For example, a case-insensitive equality predicate needs a matching case-insensitive hash. Otherwise equivalent keys can be searched for in different buckets.',
    difficulty: 'hard',
  },
  {
    id: 37,
    question:
      'Why is a condition-variable wait normally paired with a predicate?',
    answer:
      'A waiting thread may wake spuriously, or another thread may consume the available work first. The predicate overload rechecks the condition under the mutex and waits again until the state allows progress.',
    difficulty: 'hard',
  },
  {
    id: 38,
    question:
      'Does sharing an object through std::shared_ptr make concurrent writes to its fields safe?',
    answer:
      'The shared ownership machinery coordinates lifetime across separate pointer instances. It does not serialize access to the managed object. Protect shared mutable fields with a mutex or appropriate atomic operations.',
    difficulty: 'hard',
  },
  {
    id: 39,
    question:
      'What is the difference between a strong and a basic exception guarantee when updating an object?',
    answer:
      'The basic guarantee preserves invariants and prevents leaks, though the state may change. The strong guarantee leaves the previous observable state intact if the operation fails. Preparing a temporary and committing with a nonthrowing swap can provide it.',
    difficulty: 'hard',
  },
  {
    id: 40,
    question:
      'Why can calling a virtual method during base construction give a surprising result?',
    answer:
      'During a base constructor, virtual dispatch uses the class under construction. More-derived state is not ready yet. Avoid relying on derived overrides during construction and perform dependent work after the complete object exists.',
    difficulty: 'hard',
  },
];

export default function CppInterview() {
  return <InterviewView courseId="Cpp" questions={questions} />;
}
