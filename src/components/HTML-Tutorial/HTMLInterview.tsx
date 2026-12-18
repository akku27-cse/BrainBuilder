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
  {
    id: 11,
    question:
      'Should a control that changes the current view without navigating be a link or a button?',
    answer:
      'Use a button for an action such as sorting results. Use a link with href for a destination so the browser can offer normal navigation features such as opening it in a new tab.',
    difficulty: 'easy',
  },
  {
    id: 12,
    question: 'Why does a Show password button sometimes submit a form?',
    answer:
      'A plain button in a form usually behaves as a submit button. Give an action that only changes the interface type="button" and reserve type="submit" for the submission.',
    difficulty: 'easy',
  },
  {
    id: 13,
    question: 'Why keep a visible label when an input has placeholder text?',
    answer:
      'The placeholder disappears as soon as someone types. A label remains available to check the meaning of the value and gives the field a reliable accessible name.',
    difficulty: 'easy',
  },
  {
    id: 14,
    question:
      'How can a numbered list continue at step 6 after an illustration?',
    answer:
      'Set start="6" on the second ol. If only one item needs a different number, set value on that li. Later items continue from its assigned number.',
    difficulty: 'easy',
  },
  {
    id: 15,
    question:
      'Why can a read-only text field be submitted while a disabled one is missing?',
    answer:
      'A named, enabled readonly text input still participates in submission and can receive focus. A disabled control is skipped when the form data is constructed.',
    difficulty: 'easy',
  },
  {
    id: 16,
    question:
      'What is the difference between a visible page heading and a browser tab title?',
    answer:
      'The h1 identifies the main topic in the page content. The title in head names the document in tabs and bookmarks. The title can include site context such as a store name.',
    difficulty: 'easy',
  },
  {
    id: 17,
    question: 'What does a reset button do to prefilled fields?',
    answer:
      'It restores the controls to their default values. A name supplied in an input’s value attribute can return after reset, even if the user previously cleared it.',
    difficulty: 'easy',
  },
  {
    id: 18,
    question: 'How can a single email input accept several addresses?',
    answer:
      'Set type="email" and multiple. The browser checks a comma-separated list of addresses. Add required if the field must contain at least one address.',
    difficulty: 'easy',
  },
  {
    id: 19,
    question: 'How can an action bar outside a form submit that form?',
    answer:
      'Give the form an id and set the submit button’s form attribute to that id. The button can then belong to the form even though the two elements are in separate parts of the page.',
    difficulty: 'medium',
  },
  {
    id: 20,
    question:
      'A checkout has Save draft and Place order buttons. How can a server distinguish the action?',
    answer:
      'Give both submit buttons the same name and distinct values. When a particular button submits the form, its name and value identify the action. A button can also use formaction to select another endpoint.',
    difficulty: 'medium',
  },
  {
    id: 21,
    question: 'How do a datalist and a select differ for a city field?',
    answer:
      'An input linked by list to a datalist offers suggestions while allowing other values that pass validation. A select limits the available choices to its options.',
    difficulty: 'medium',
  },
  {
    id: 22,
    question:
      'What reaches the server when several checked boxes share a name?',
    answer:
      'Each checked, enabled box contributes an entry under that name. Give each box a distinct value and read all entries on the server. An unchecked box contributes no entry.',
    difficulty: 'medium',
  },
  {
    id: 23,
    question:
      'Why can a browser ignore maxlength on an input for a six-digit verification code?',
    answer:
      'The number input type uses numeric constraints and does not use maxlength. Use a text input with inputmode="numeric", a six-digit pattern and required to preserve leading zeros and check length.',
    difficulty: 'medium',
  },
  {
    id: 24,
    question:
      'How should a hint and an error message be connected to a form control?',
    answer:
      'Give the messages unique ids and list their ids in the input’s aria-describedby attribute. Keep the visible label, mark an invalid field with aria-invalid and update the descriptions when the error clears.',
    difficulty: 'medium',
  },
  {
    id: 25,
    question:
      'What is a useful distinction between tabindex="0" and tabindex="-1"?',
    answer:
      'Zero adds an otherwise unfocusable element to normal sequential keyboard navigation. Minus one allows programmatic focus without adding a regular Tab stop, which can help when moving focus to an error summary.',
    difficulty: 'medium',
  },
  {
    id: 26,
    question:
      'How can a search page announce a new result count without moving focus?',
    answer:
      'Include an initially empty status region with role="status" and update its text when results arrive. Assistive technology can announce the count politely while focus stays in the search field.',
    difficulty: 'medium',
  },
  {
    id: 27,
    question:
      'Why can a link to #faq unexpectedly open a different page after a base element is added?',
    answer:
      'The browser resolves a relative URL, including a fragment-only link, against the document base URL. A base href pointing elsewhere can therefore change the page part of the destination.',
    difficulty: 'medium',
  },
  {
    id: 28,
    question:
      'How can a page mark the current navigation item for assistive technology?',
    answer:
      'Set aria-current="page" on the link representing the current page and provide a visible cue as well. Mark one current page within that navigation set.',
    difficulty: 'medium',
  },
  {
    id: 29,
    question:
      'When would you choose a button instead of adding role="button" to a div?',
    answer:
      'Prefer a native button for ordinary actions. It already supplies keyboard activation, focus handling and disabled behavior. Assigning a role to a div changes its announced purpose but leaves those interactions to the developer.',
    difficulty: 'medium',
  },
  {
    id: 30,
    question:
      'Why might loading="lazy" be a poor choice for a large image at the top of the page?',
    answer:
      'Lazy loading can postpone the browser’s request for an image that should appear immediately. Leave the main visible image eager and use lazy loading for suitable offscreen media.',
    difficulty: 'medium',
  },
  {
    id: 31,
    question:
      'What does the browser do when it encounters an unfamiliar HTML element?',
    answer:
      'It can still parse the element and display its children. The unfamiliar name alone supplies no special control behavior. A valid custom element name containing a hyphen can later receive behavior through registration.',
    difficulty: 'medium',
  },
  {
    id: 32,
    question: 'How do DOMContentLoaded and the window load event differ?',
    answer:
      'DOMContentLoaded follows parsing and execution of deferred scripts and ordinary module scripts. Window load waits for additional dependent resources such as eagerly loaded images. Code that only needs the parsed document can usually run earlier.',
    difficulty: 'medium',
  },
  {
    id: 33,
    question:
      'Why can a table > tr selector miss rows that appear directly under table in the source?',
    answer:
      'During HTML parsing the browser can insert a tbody around those rows. Developer tools show the resulting DOM. Write explicit row groups and target table > tbody > tr where appropriate.',
    difficulty: 'hard',
  },
  {
    id: 34,
    question:
      'Why can inspecting a paragraph reveal an extra empty p after a div?',
    answer:
      'A div start tag closes an open paragraph during HTML parsing. A later unmatched closing paragraph tag can cause an empty paragraph to be inserted. Place the div beside the paragraph or use phrasing content inside it.',
    difficulty: 'hard',
  },
  {
    id: 35,
    question:
      'How does requestSubmit() differ from calling a form’s submit() method?',
    answer:
      'requestSubmit() follows the normal submission process, including applicable constraint validation and a submit event. Direct submit() bypasses both. Pass an associated submit button to requestSubmit when its overrides or name and value matter.',
    difficulty: 'hard',
  },
  {
    id: 36,
    question:
      'Why might a checkbox’s checked attribute disagree with what appears on screen?',
    answer:
      'The attribute describes the default checked state. User interaction changes the current checked property. Read that property for the live state and defaultChecked for the reset state.',
    difficulty: 'hard',
  },
  {
    id: 37,
    question:
      'What happens to a checkbox in the first legend of a disabled fieldset?',
    answer:
      'Descendants of the first legend are exempt from the fieldset’s disabled state. A checkbox there can enable the surrounding group while the other controls remain disabled until it does.',
    difficulty: 'hard',
  },
  {
    id: 38,
    question:
      'Why can a 400px image slot download a file intended for a much wider display?',
    answer:
      'With width-based srcset candidates, an inaccurate sizes hint can describe a larger slot than the CSS actually provides. The browser uses that hint and device density to select a resource. Match sizes to the layout at each breakpoint.',
    difficulty: 'hard',
  },
  {
    id: 39,
    question:
      'Why should a dialog restore focus deliberately when its launch button disappears?',
    answer:
      'The original control can no longer receive focus after removal. After closing, move focus to a logical successor such as the next row or a list heading so keyboard users can continue their task.',
    difficulty: 'hard',
  },
  {
    id: 40,
    question:
      'How does a slot in a web component differ from cloning a template?',
    answer:
      'A slot presents matching child nodes supplied by the component’s consumer within a shadow tree. Cloning a template creates new nodes from its stored content. Slots can also show fallback content when no matching children are assigned.',
    difficulty: 'hard',
  },
];

export default function HTMLInterview() {
  return <InterviewView courseId="HTML" questions={questions} />;
}
