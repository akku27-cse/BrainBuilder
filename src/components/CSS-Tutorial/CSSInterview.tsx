import React from 'react';
import InterviewView from '../common/InterviewView';
import type {InterviewQuestion} from '../common/types';

const questions: InterviewQuestion[] = [
  {
    id: 1,
    question: 'What is the CSS Box Model?',
    answer:
      'A CSS box has a content area surrounded by padding, border and margin. With content-box sizing, a width of 100px plus two 10px padding edges and two 1px borders produces a 122px border box.',
    difficulty: 'easy',
  },
  {
    id: 2,
    question: 'What is the difference between margin and padding?',
    answer:
      'Padding separates content from the border and is normally covered by the background. Margin creates transparent space outside the border. Adjacent vertical margins in normal block flow can collapse.',
    difficulty: 'easy',
  },
  {
    id: 3,
    question: 'What does box-sizing: border-box do?',
    answer:
      'It includes padding and border inside the specified width and height of an element, making responsive sizing much more predictable.',
    difficulty: 'easy',
  },
  {
    id: 4,
    question: 'What is CSS specificity and how is it calculated?',
    answer:
      'Among otherwise equal declarations, compare selector weights by counting IDs first, then classes, attributes and pseudo-classes, then type selectors and pseudo-elements. For example, .card p outweighs p. Source order can settle a tie when the other cascade criteria also match.',
    difficulty: 'medium',
  },
  {
    id: 5,
    question: 'What is the difference between Flexbox and CSS Grid?',
    answer:
      'Flexbox is one-dimensional (arranges items in a row or a column), while CSS Grid is two-dimensional (handles rows and columns simultaneously).',
    difficulty: 'medium',
  },
  {
    id: 6,
    question: 'What are the different CSS position values?',
    answer:
      'Static follows normal flow. Relative offsets a box while retaining its space. Absolute leaves normal flow and uses a containing block. Fixed usually uses the viewport. Sticky follows normal flow until a scroll threshold holds it at an inset within its container.',
    difficulty: 'medium',
  },
  {
    id: 7,
    question:
      'What is the difference between display: none and visibility: hidden?',
    answer:
      'display: none removes the element from layout flow so it takes no space. visibility: hidden hides the element visually while preserving its layout space.',
    difficulty: 'easy',
  },
  {
    id: 8,
    question: 'Why might a flex item refuse to shrink around a long word?',
    answer:
      'The automatic minimum width of a flex item can depend on its content. Set min-width: 0 on the item to let it shrink, then use overflow-wrap: anywhere on text that should break.',
    difficulty: 'medium',
  },
  {
    id: 9,
    question:
      'Why can a large z-index still leave a tooltip behind another panel?',
    answer:
      'A stacking context orders its descendants as a group relative to its siblings. A transform on a parent can create that context. Inspect the ancestor contexts and adjust their order or render the tooltip in an appropriate overlay container.',
    difficulty: 'hard',
  },
  {
    id: 10,
    question:
      'How do auto-fit and auto-fill differ in a Grid repeat() expression?',
    answer:
      'Both create as many repeated tracks as fit the available size. After item placement, auto-fit collapses unused repeated tracks, allowing flexible occupied tracks to grow. Auto-fill retains the empty tracks. The difference is visible when there are fewer cards than available columns.',
    difficulty: 'hard',
  },
];

export default function CSSInterview() {
  return <InterviewView courseId="CSS" questions={questions} />;
}
