import React from 'react';
import InterviewView from '../common/InterviewView';
import type {InterviewQuestion} from '../common/types';

const questions: InterviewQuestion[] = [
  {
    id: 1,
    question: 'What is SQL?',
    answer:
      'SQL (Structured Query Language) is a standard language for managing and manipulating databases.',
    difficulty: 'easy',
  },
  {
    id: 2,
    question: 'What is a primary key?',
    answer:
      'A primary key is a column or set of columns that uniquely identifies a row and is required to be non-null in standard SQL. For example, an orders table can use order_id as its key.',
    difficulty: 'easy',
  },
  {
    id: 3,
    question: 'What is a JOIN in SQL?',
    answer:
      'A join pairs rows using a condition such as orders.user_id = users.id. An inner join returns matching pairs. A left join also includes left-side rows without a match, filling right-side columns with NULL.',
    difficulty: 'medium',
  },
  {
    id: 4,
    question: 'What is normalization?',
    answer:
      'Normalization organizes tables around dependencies to reduce duplication and update errors. For example, store a buyer address once in a customer table and link orders to that customer when they should share the current address.',
    difficulty: 'medium',
  },
  {
    id: 5,
    question: 'What is a foreign key?',
    answer:
      'A foreign key constrains one or more columns to refer to a key in a referenced table. Many orders can share one user_id. The referenced user id is unique, but the values in orders.user_id can repeat.',
    difficulty: 'easy',
  },
  {
    id: 6,
    question: 'How should you find rows where age is missing?',
    answer:
      'Use WHERE age IS NULL. The expression age = NULL evaluates to unknown, and WHERE keeps only rows whose condition is true.',
    difficulty: 'easy',
  },
  {
    id: 7,
    question: 'How do WHERE and HAVING work together?',
    answer:
      'WHERE filters the input before grouping. HAVING filters the groups after aggregation. To find users with at least two orders over 50 units, use WHERE amount > 50 GROUP BY user_id HAVING COUNT(*) >= 2.',
    difficulty: 'medium',
  },
  {
    id: 8,
    question: 'What is the difference between COUNT(*) and COUNT(column)?',
    answer:
      'COUNT(*) counts every result row. COUNT(column) skips NULL values in that column. After a left join of users to orders, COUNT(orders.id) returns zero for a user with no matching orders when order ids are non-null.',
    difficulty: 'medium',
  },
  {
    id: 9,
    question:
      'How can you return each order alongside a running total per buyer?',
    answer:
      'Use SUM(amount) OVER (PARTITION BY user_id ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW). The partition restarts the sum per buyer. The frame includes all earlier orders by id and the current order, preserving each original row.',
    difficulty: 'hard',
  },
  {
    id: 10,
    question: 'When can a composite index on (user_id, amount) help a query?',
    answer:
      'An equality filter on user_id can locate one group, and a range filter on amount can scan an ordered part of that group. Filtering on amount alone may use the index less efficiently because the leading key varies. Check the execution plan and account for maintenance on writes.',
    difficulty: 'hard',
  },
];

export default function SQLInterview() {
  return <InterviewView courseId="SQL" questions={questions} />;
}
