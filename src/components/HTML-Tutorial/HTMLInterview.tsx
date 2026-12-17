import React from 'react';
import InterviewView from '../common/InterviewView';
import type {InterviewQuestion} from '../common/types';

const questions: InterviewQuestion[] = [
  {
    id: 1,
    question: 'What is HTML?',
    answer:
      'HTML (HyperText Markup Language) is the standard markup language used to structure content on the web using elements and tags.',
    difficulty: 'easy',
  },
  {
    id: 2,
    question: 'What is the purpose of <!DOCTYPE html>?',
    answer:
      'The short HTML doctype triggers standards mode in browsers. Include it before the html element so layout follows standard rendering rules.',
    difficulty: 'easy',
  },
  {
    id: 3,
    question: 'What are semantic HTML elements?',
    answer:
      'Semantic elements like <header>, <nav>, <main>, <article>, <section>, and <footer> clearly describe their meaning to both browsers and assistive technologies, improving accessibility and SEO.',
    difficulty: 'easy',
  },
  {
    id: 4,
    question: 'What is the difference between block-level and inline elements?',
    answer:
      'In normal flow, a block box such as a default paragraph starts on a new line and usually fills the available width. An inline box such as a default span flows with nearby text and can split across lines. CSS display can change these defaults.',
    difficulty: 'easy',
  },
  {
    id: 5,
    question: 'What is the difference between id and class attributes?',
    answer:
      'id must be unique within a page and identifies a single element, while class can be reused across multiple elements for shared styling or scripting.',
    difficulty: 'easy',
  },
  {
    id: 6,
    question: 'Why is the alt attribute important on <img> tags?',
    answer:
      'Alternative text communicates the purpose or meaning of an image when someone cannot see it. Use alt="" for a purely decorative image. If an image is the only content of a link, describe the destination.',
    difficulty: 'medium',
  },
  {
    id: 7,
    question:
      'What is the difference between localStorage, sessionStorage, and cookies?',
    answer:
      'localStorage and sessionStorage are browser key-value stores scoped to an origin. The former can persist across visits, and the latter also belongs to a tab or window session. Cookies can accompany HTTP requests that match their scope and policies.',
    difficulty: 'medium',
  },
  {
    id: 8,
    question: 'How do id, name and label work together in a form?',
    answer:
      'The label for attribute matches the control id so clicking the label focuses or activates the control. The name supplies the key sent with its value. A field can be labeled but still omitted from form data if it lacks a name.',
    difficulty: 'medium',
  },
  {
    id: 9,
    question: 'How does a browser select a responsive image inside picture?',
    answer:
      'It considers source elements in document order and uses the first applicable source whose type and media condition match. It can choose among srcset candidates using display density and the sizes hint. The img element supplies alternative text and a default source.',
    difficulty: 'hard',
  },
  {
    id: 10,
    question: 'How do async and defer affect classic external scripts?',
    answer:
      'Both allow downloading to overlap document parsing. Async scripts execute when ready and can run out of order. Deferred scripts execute in document order after parsing and before DOMContentLoaded. Defer works well when one script depends on another.',
    difficulty: 'hard',
  },
];

export default function HTMLInterview() {
  return <InterviewView courseId="HTML" questions={questions} />;
}
