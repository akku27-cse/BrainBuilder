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
  {
    id: 11,
    question: 'Why does width seem to have no effect on a span?',
    answer:
      'A normal non-replaced inline box uses its content to determine the space it occupies. Change it to inline-block if the label must stay in the text flow while accepting a set width.',
    difficulty: 'easy',
  },
  {
    id: 12,
    question:
      'What is the difference between .card.selected and .card .selected?',
    answer:
      'The first selector requires both classes on one element. The space in the second selects a descendant with the selected class inside a card.',
    difficulty: 'easy',
  },
  {
    id: 13,
    question:
      'How can several unrelated selectors share a single block of declarations?',
    answer:
      'Separate the selectors with commas. A rule for h1, h2, .section-title applies the same declarations independently to each match.',
    difficulty: 'easy',
  },
  {
    id: 14,
    question: 'Why does a link’s icon change color when the link is hovered?',
    answer:
      'An icon using currentColor for its fill or stroke takes the computed text color of its own element. If that color is inherited from the link, the icon follows changes to the link color.',
    difficulty: 'easy',
  },
  {
    id: 15,
    question: 'When is gap preferable to individual margins on cards?',
    answer:
      'In a grid or flex container, gap creates consistent space between neighboring items or lines without adding a matching strip around the outside. Use container padding for the outer space.',
    difficulty: 'easy',
  },
  {
    id: 16,
    question:
      'Why can line-height improve readability without adding paragraph margins?',
    answer:
      'Line height affects the space allocated to lines within each paragraph. A paragraph margin separates entire blocks. Adjust the two independently for wrapped text and paragraph breaks.',
    difficulty: 'easy',
  },
  {
    id: 17,
    question:
      'Why can an image overflow a narrow article even if its file size is small?',
    answer:
      'File size measures stored bytes. The image can still have a large intrinsic width. Set max-width to 100% and height to auto to let it shrink proportionally within the article.',
    difficulty: 'easy',
  },
  {
    id: 18,
    question:
      'What does a browser usually do with an unrecognized CSS property?',
    answer:
      'It ignores that declaration and continues processing the other valid declarations. A supported declaration placed earlier can provide a usable baseline when a later value is unsupported.',
    difficulty: 'easy',
  },
  {
    id: 19,
    question: 'Why might two 20px vertical margins produce only a 20px gap?',
    answer:
      'Adjoining positive margins of ordinary block siblings in normal flow can collapse to the larger one. Flex and grid item margins do not collapse this way.',
    difficulty: 'medium',
  },
  {
    id: 20,
    question:
      'Why does height set to 100% sometimes leave a panel only as tall as its content?',
    answer:
      'A percentage height on a normal in-flow block usually needs a definite containing block height. If the parent’s height depends on its contents, the percentage often behaves like auto.',
    difficulty: 'medium',
  },
  {
    id: 21,
    question:
      'Why can a full-width section using 100vw cause horizontal scrolling?',
    answer:
      'The viewport unit can include space occupied by a vertical scrollbar. It also ignores a narrower containing block. Use the normal block width or a percentage of the container when fitting the parent.',
    difficulty: 'medium',
  },
  {
    id: 22,
    question:
      'What happens to background-color when a later rule sets only the background shorthand?',
    answer:
      'The shorthand resets omitted background subproperties to their initial values, including a transparent background color. Set background-image alone to preserve a previously declared color.',
    difficulty: 'medium',
  },
  {
    id: 23,
    question: 'Why is text-overflow set to ellipsis insufficient on its own?',
    answer:
      'An ellipsis needs actual inline overflow in a constrained box. For a single line, prevent wrapping and clip the overflow. A nested flex item can also need a zero minimum inline size.',
    difficulty: 'medium',
  },
  {
    id: 24,
    question: 'How can you center a child on both axes with a grid container?',
    answer:
      'Set display to grid and place-items to center. The child centers in its grid area. The container needs extra height for vertical centering to be visible.',
    difficulty: 'medium',
  },
  {
    id: 25,
    question:
      'Why does changing flex-direction from row to column change what justify-content does?',
    answer:
      'Justify-content distributes space on the main axis. In horizontal writing a column’s main axis runs vertically. Align-items acts on the cross axis, which then runs horizontally.',
    difficulty: 'medium',
  },
  {
    id: 26,
    question: 'When does align-content affect a wrapping flex layout?',
    answer:
      'It distributes remaining cross-axis space among flex lines in a multi-line container. The container needs room beyond the combined line sizes. Use align-items for the alignment of items inside their lines.',
    difficulty: 'medium',
  },
  {
    id: 27,
    question:
      'How does :nth-of-type(2) differ from :nth-child(2) on a paragraph?',
    answer:
      'A paragraph matching p:nth-of-type(2) is the second paragraph among its siblings. A paragraph matching p:nth-child(2) must be the second element child overall.',
    difficulty: 'medium',
  },
  {
    id: 28,
    question:
      'Why can a background image look blurry when stretched to fill a high-density screen?',
    answer:
      'The selected bitmap may contain too few image pixels for its rendered size and device density. Supply higher-density variants with image-set or use a suitable vector graphic for simple artwork.',
    difficulty: 'medium',
  },
  {
    id: 29,
    question: 'How do :focus, :focus-visible and :focus-within differ?',
    answer:
      'Focus matches the focused element. Focus-visible matches when the browser determines a visible indication is appropriate. Focus-within also lets a parent respond when a descendant receives focus.',
    difficulty: 'medium',
  },
  {
    id: 30,
    question:
      'How would you make an anchor target remain visible below a sticky header?',
    answer:
      'Apply scroll-margin-block-start to the destination or scroll-padding-block-start on the scroll container. Use an offset that accounts for the header’s height, including any change at narrow widths.',
    difficulty: 'medium',
  },
  {
    id: 31,
    question:
      'What is a drawback of rearranging navigation links with the order property?',
    answer:
      'The visual sequence can diverge from normal keyboard and reading order. Preserve a logical source order and use visual reordering only where that difference will not confuse navigation.',
    difficulty: 'medium',
  },
  {
    id: 32,
    question:
      'When would you choose an animation over a transition for a notification?',
    answer:
      'A transition interpolates a change between property values when state changes. A keyframe animation can start on appearance and include several timed stages such as a brief overshoot and return.',
    difficulty: 'medium',
  },
  {
    id: 33,
    question: 'Why can a fixed toolbar scroll with a transformed parent?',
    answer:
      'A transformed ancestor can establish the containing block for fixed descendants. The toolbar then follows that ancestor. Move the toolbar outside that subtree or remove the unnecessary transform to anchor it to the viewport.',
    difficulty: 'hard',
  },
  {
    id: 34,
    question:
      'Why does a grid with two 1fr tracks sometimes overflow around a long URL?',
    answer:
      'A flexible track can have an automatic minimum based on its contents. Use minmax(0, 1fr) to allow the track to contract and provide a wrapping rule so the URL fits inside it.',
    difficulty: 'hard',
  },
  {
    id: 35,
    question: 'How does subgrid help align content across several cards?',
    answer:
      'A grid item spanning parent tracks can adopt those tracks on one axis with subgrid. Its descendants then align with the shared grid lines, so titles or actions across cards can respond to the tallest content together.',
    difficulty: 'hard',
  },
  {
    id: 36,
    question:
      'Why can color: var(--accent, red) fail to display red when --accent is 12px?',
    answer:
      'An unregistered custom property can hold the token 12px, so the fallback is skipped. Substitution then makes the color declaration invalid at computed-value time. Color normally inherits in this case.',
    difficulty: 'hard',
  },
  {
    id: 37,
    question:
      'How can an id selector inside :is() affect a match that came from a class?',
    answer:
      'The specificity of :is() comes from its most specific argument. A selector such as :is(#special, .card) therefore carries id specificity on either match. Use :where() to give the group zero specificity.',
    difficulty: 'hard',
  },
  {
    id: 38,
    question:
      'Why can a flex item with a larger base size lose more pixels than its sibling when both have flex-shrink set to 1?',
    answer:
      'The shrink algorithm scales each shrink factor by the item’s inner flex base size. A larger base receives a larger share of the deficit before minimum and maximum constraints are applied.',
    difficulty: 'hard',
  },
  {
    id: 39,
    question:
      'Why does aspect-ratio sometimes appear to stop working after a layout change?',
    answer:
      'A preferred ratio usually supplies a missing dimension. When both width and height are explicit, those dimensions can already determine the box. Leave one dimension automatic and inspect min and max constraints.',
    difficulty: 'hard',
  },
  {
    id: 40,
    question:
      'How can a narrower overflow rule unexpectedly change the behavior of a sticky descendant?',
    answer:
      'An ancestor with overflow-x set to hidden can also acquire computed overflow-y of auto when the other axis was visible. That ancestor can become the sticky element’s scroll reference. Inspect both computed overflow values on every ancestor.',
    difficulty: 'hard',
  },
];

export default function CSSInterview() {
  return <InterviewView courseId="CSS" questions={questions} />;
}
