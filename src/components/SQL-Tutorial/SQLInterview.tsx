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
  {
    id: 11,
    question:
      'Why can a query return the same names twice even if each user has a unique id?',
    answer:
      'Two users can share a name. Selecting just that column hides the distinguishing key. Include the id when the result should represent people, or use DISTINCT when the result should represent names.',
    difficulty: 'easy',
  },
  {
    id: 12,
    question:
      'What is the difference between zero, an empty string and NULL in SQLite?',
    answer:
      'Zero is a number, an empty string is text with length zero and NULL represents a missing value. They have different meanings, so decide which one fits the data before choosing a default.',
    difficulty: 'easy',
  },
  {
    id: 13,
    question: 'Why qualify a column as orders.id in a join?',
    answer:
      'Several tables can expose a column named id. Qualifying it with the table name or its alias identifies the intended column and prevents an ambiguous reference.',
    difficulty: 'easy',
  },
  {
    id: 14,
    question:
      'Should a postal code with leading zeros be stored as an integer?',
    answer:
      'Use text for a code whose formatting is meaningful. Numeric storage can remove leading zeros, and a postal code may contain letters or spaces in some regions.',
    difficulty: 'easy',
  },
  {
    id: 15,
    question: 'How do DDL and DML differ in everyday database work?',
    answer:
      'Data definition statements such as CREATE TABLE and ALTER TABLE describe database objects. Data manipulation statements such as INSERT, UPDATE and DELETE change the rows stored in those objects.',
    difficulty: 'easy',
  },
  {
    id: 16,
    question: 'Can one table have more than one unique column?',
    answer:
      'Yes. A table has one primary key, which can span several columns, and can also have multiple UNIQUE constraints. A customer id and an external membership number can each identify a customer.',
    difficulty: 'easy',
  },
  {
    id: 17,
    question: 'Why avoid SELECT * when another program consumes the output?',
    answer:
      'Adding or reordering table columns can change the result shape unexpectedly. Listing the required columns gives the consumer a stable contract and avoids transferring unneeded values.',
    difficulty: 'easy',
  },
  {
    id: 18,
    question:
      'How can a report show the latest recorded event rather than an arbitrary event?',
    answer:
      'Sort by the event timestamp descending and add a stable tie breaker such as a unique event id. Then request one row. A large id alone need not mean that an event occurred later.',
    difficulty: 'easy',
  },
  {
    id: 19,
    question:
      'What happens when SUM and COUNT run over an empty input with no GROUP BY?',
    answer:
      'The query still returns one summary row. COUNT returns zero, while SUM returns NULL. Use COALESCE on the sum only when an empty total should be reported as zero.',
    difficulty: 'medium',
  },
  {
    id: 20,
    question:
      'Why can AVG(COALESCE(score, 0)) differ from COALESCE(AVG(score), 0)?',
    answer:
      'The first treats every missing score as zero before averaging. The second averages only recorded scores and supplies zero if there is no recorded score. The denominators can differ.',
    difficulty: 'medium',
  },
  {
    id: 21,
    question:
      'How can a NULL in a subquery make NOT IN unexpectedly return no rows?',
    answer:
      'For an unmatched value, comparison with the NULL entry leaves the result unknown. WHERE rejects it. Filter out the NULL entries or use a correlated NOT EXISTS with the intended equality condition.',
    difficulty: 'medium',
  },
  {
    id: 22,
    question:
      'Why might comparing text dates give the wrong chronological order?',
    answer:
      'A text sort follows the encoding and collation. Mixed formats, unpadded months or inconsistent offsets can disturb chronological order. Normalize to a fixed-width year-first representation and a shared time zone.',
    difficulty: 'medium',
  },
  {
    id: 23,
    question:
      'How would you include every timestamp from one day without losing fractional seconds?',
    answer:
      'Filter from the beginning of the day inclusively up to the beginning of the next day exclusively. Compute both boundaries in the intended time zone before comparing them with stored timestamps.',
    difficulty: 'medium',
  },
  {
    id: 24,
    question: 'What is a natural key compared with a surrogate key?',
    answer:
      'A natural key comes from business data such as a country code. A surrogate key is assigned for identification, often as a generated integer. Keep a uniqueness rule on the business value if duplicates are invalid.',
    difficulty: 'medium',
  },
  {
    id: 25,
    question:
      'When might deliberately copying an address into an order be justified?',
    answer:
      'A shipping address can be a historical fact about the order. Recording that snapshot prevents later edits to a customer profile from changing past shipment records.',
    difficulty: 'medium',
  },
  {
    id: 26,
    question:
      'How can a database enforce a one-to-one relationship between users and profiles?',
    answer:
      'Make the profile’s user_id a primary key or a required unique foreign key to users. Each profile then has one user and each user has at most one profile. A user can still have no profile.',
    difficulty: 'medium',
  },
  {
    id: 27,
    question: 'How does ON DELETE CASCADE differ from ON DELETE SET NULL?',
    answer:
      'Cascade removes dependent rows when their parent is removed. Set null keeps the children but clears the reference, which requires nullable foreign key columns. Choose according to whether the child has meaning independently.',
    difficulty: 'medium',
  },
  {
    id: 28,
    question: 'Why might a FULL OUTER JOIN help when reconciling two imports?',
    answer:
      'It includes matching records and unmatched rows from either source. With reliable non-null keys on both sides, missing keys in the joined result identify records found only in one import.',
    difficulty: 'medium',
  },
  {
    id: 29,
    question: 'Why can a NATURAL JOIN become fragile after a schema migration?',
    answer:
      'It matches every shared column name. Adding a column such as status to both tables can silently introduce an extra comparison. An explicit ON condition keeps the intended key relationship visible.',
    difficulty: 'medium',
  },
  {
    id: 30,
    question:
      'What is risky about selecting an ungrouped name alongside an aggregate?',
    answer:
      'Several names may belong to the group. Many engines reject the query unless the column is determined by the grouping key. SQLite may choose a row that does not express the intended rule. Select the desired row explicitly.',
    difficulty: 'medium',
  },
  {
    id: 31,
    question:
      'How can you compare two nullable columns for equality in SQLite when two missing values should match?',
    answer:
      'Use a IS b. It treats two NULL values as equal for this comparison and a single NULL as unequal. Ordinary equality with NULL would yield unknown.',
    difficulty: 'medium',
  },
  {
    id: 32,
    question: 'Why can a query with a selective filter still use a table scan?',
    answer:
      'The table can be small, the available indexes can have unsuitable leading columns or optimizer statistics can misrepresent the data. Inspect the plan and measure on representative rows before adding another index.',
    difficulty: 'medium',
  },
  {
    id: 33,
    question:
      'Why can joining orders to both line items and payments inflate revenue?',
    answer:
      'For one order, three line items and two payments can produce six joined rows. Aggregate each child table to one row per order before joining the summaries. DISTINCT on an amount can erase legitimate equal payments.',
    difficulty: 'hard',
  },
  {
    id: 34,
    question: 'Why is a simple average of branch averages often inaccurate?',
    answer:
      'Branches may contain different numbers of observations. Divide the combined sum by the combined count of recorded values, or weight each branch average by its corresponding count.',
    difficulty: 'hard',
  },
  {
    id: 35,
    question:
      'How do ROWS and RANGE differ when multiple orders share a timestamp?',
    answer:
      'A ROWS frame counts positions in the ordered rows. A RANGE frame ending at CURRENT ROW includes peers with the same ordering value. Use ROWS and a unique ordering for a reproducible per-order running sum.',
    difficulty: 'hard',
  },
  {
    id: 36,
    question:
      'Why can LAST_VALUE return the current row’s value instead of the last value in the group?',
    answer:
      'With an ordered window, the default frame often ends at the current row and its peers. Specify a frame ending at UNBOUNDED FOLLOWING and a deterministic ordering to reach the last row of the partition.',
    difficulty: 'hard',
  },
  {
    id: 37,
    question:
      'How can an ordinary index on a timestamp become less useful when filtering by date?',
    answer:
      'Applying a date function to every indexed timestamp can prevent a direct range lookup on the stored value. Compare the raw column with calculated lower and upper bounds or consider a matching expression index.',
    difficulty: 'hard',
  },
  {
    id: 38,
    question: 'When is a partial index useful in SQLite?',
    answer:
      'An index with a WHERE clause can cover only a small subset such as unresolved tickets. It saves space and maintenance for excluded rows. A query benefits when SQLite can establish that its filter implies the index condition.',
    difficulty: 'hard',
  },
  {
    id: 39,
    question:
      'How can a stock update avoid the race between checking availability and subtracting units?',
    answer:
      'For a positive requested quantity, subtract it in one UPDATE whose WHERE clause checks both the product id and sufficient stock. Check the affected row count and use a transaction for related order writes.',
    difficulty: 'hard',
  },
  {
    id: 40,
    question:
      'When does a deferred foreign key constraint change the order in which records can be loaded?',
    answer:
      'A deferred constraint can permit a temporary missing parent inside a transaction. Insert the parent before commit so the relationship is valid when checked. An immediate constraint normally checks at the end of the statement.',
    difficulty: 'hard',
  },
];

export default function SQLInterview() {
  return <InterviewView courseId="SQL" questions={questions} />;
}
