import React from 'react';
import InterviewView from '../common/InterviewView';
import type {InterviewQuestion} from '../common/types';

const questions: InterviewQuestion[] = [
  {
    id: 1,
    question: 'What is React Native?',
    answer:
      'React Native is a framework for building native apps using React. It allows you to use JavaScript and React to create mobile applications for iOS and Android.',
    difficulty: 'easy',
  },
  {
    id: 2,
    question: 'How does React Native differ from React?',
    answer:
      'React supplies components, state and reconciliation. React Native renders a React tree using native host components such as View and Text. React DOM is a separate renderer for web elements such as div and p.',
    difficulty: 'easy',
  },
  {
    id: 3,
    question: 'What are components in React Native?',
    answer:
      'Components are reusable units of UI. A custom ProfileCard component might take a name and avatar as props, then combine View, Image and Text to display them.',
    difficulty: 'easy',
  },
  {
    id: 4,
    question: 'What is the use of Flexbox in React Native?',
    answer:
      'Flexbox arranges children along a main axis and a cross axis. In React Native the default flexDirection is column. With flexDirection set to row, justifyContent controls horizontal distribution and alignItems sets vertical alignment.',
    difficulty: 'medium',
  },
  {
    id: 5,
    question: 'How do you handle navigation in React Native?',
    answer:
      'React Navigation provides stack, tab and drawer navigators. Register screens in a navigator under NavigationContainer, then use navigation.navigate with the registered route name and any required parameters.',
    difficulty: 'medium',
  },
  {
    id: 6,
    question: 'How do you make a control respond to a tap?',
    answer:
      'Use Pressable with an onPress callback, a visible label inside Text and an appropriate accessibilityRole such as button. A style function can also provide feedback while the control is pressed.',
    difficulty: 'easy',
  },
  {
    id: 7,
    question: 'When should you choose FlatList over ScrollView?',
    answer:
      'ScrollView mounts all of its children. FlatList renders a window of rows and is useful for long collections. Supply a stable keyExtractor and keep persistent row state outside rows that can be unmounted.',
    difficulty: 'medium',
  },
  {
    id: 8,
    question: 'How do you adapt a layout to orientation changes?',
    answer:
      'Read useWindowDimensions inside the component so it receives updated width, height and font scale. Use flexible spacing and switch column counts only when enough space is available. Respect safe area insets near cutouts and system controls.',
    difficulty: 'medium',
  },
  {
    id: 9,
    question: 'Why might a selected FlatList row fail to update after a tap?',
    answer:
      'FlatList compares props shallowly. Mutating an existing data array can leave its reference unchanged. Create a new array for changed items and pass extraData={selectedId} when row rendering also depends on selection outside that array.',
    difficulty: 'hard',
  },
  {
    id: 10,
    question: 'How can you avoid losing saved preferences when an app starts?',
    answer:
      'Read persistent storage before enabling writes from the initial state. Validate the stored data and handle read errors. Once loaded, serialize rapid writes so an older operation cannot overwrite a newer choice.',
    difficulty: 'hard',
  },
  {
    id: 11,
    question:
      'What is the difference between padding and margin on a native view?',
    answer:
      'Padding adds space inside the border between the edge and its children. Margin separates that view from surrounding elements.',
    difficulty: 'easy',
  },
  {
    id: 12,
    question: 'Why does a later color override the first one in a style array?',
    answer:
      'React Native combines the style entries in order. The last entry that supplies a property wins for that property, while unrelated earlier values remain available.',
    difficulty: 'easy',
  },
  {
    id: 13,
    question: 'How can a label show one line of a long title with an ellipsis?',
    answer:
      'Give the text a constrained width and set numberOfLines={1} with ellipsizeMode="tail". Ensure the full title is available through a detail view or an accessible label when needed.',
    difficulty: 'easy',
  },
  {
    id: 14,
    question:
      'Why does keyboardType="numeric" still allow an invalid amount into a form?',
    answer:
      'The keyboard choice guides input. Paste, alternate keyboards and programmatic changes can still supply invalid strings. Check the format and allowed range before accepting the value.',
    difficulty: 'easy',
  },
  {
    id: 15,
    question:
      'How can a designer enlarge the touch area of a small icon without enlarging its artwork?',
    answer:
      'Give its Pressable extra padding or use hitSlop. The hit region stays within the parent bounds, and overlapping siblings can take priority. Provide a clear accessibility label.',
    difficulty: 'easy',
  },
  {
    id: 16,
    question:
      'What is the difference between a placeholder and an accessibility label on TextInput?',
    answer:
      'A placeholder is a visible prompt that disappears when the field contains text. An accessibility label names the field for assistive technology. A persistent visible label also helps users return to an edited field.',
    difficulty: 'easy',
  },
  {
    id: 17,
    question: 'When would you choose a native Button over a custom Pressable?',
    answer:
      'Button supplies conventional platform presentation for a straightforward action. Pressable offers more control over layout, child elements and pressed feedback when custom styling is important.',
    difficulty: 'easy',
  },
  {
    id: 18,
    question:
      'How does an image displayed with cover differ from one displayed with contain?',
    answer:
      'Both preserve the aspect ratio. Cover fills the available box and may crop edges. Contain keeps the entire image visible and may leave unused space.',
    difficulty: 'easy',
  },
  {
    id: 19,
    question:
      'A row contains a long title and a small trailing action. Why does the action disappear offscreen?',
    answer:
      'The title can consume more than the remaining width because native flexShrink defaults to zero. Give the title flexible or shrinkable space, keep the action visible and allow wrapping or truncation.',
    difficulty: 'medium',
  },
  {
    id: 20,
    question:
      'Why can a ScrollView fail to scroll inside a screen with several wrappers?',
    answer:
      'The viewport needs bounded height. Check that the root has a finite size and that intermediate wrappers pass the available space down, commonly with flex: 1. Content also needs to exceed the viewport.',
    difficulty: 'medium',
  },
  {
    id: 21,
    question:
      'Why does the first tap on a suggestion sometimes just dismiss the keyboard?',
    answer:
      'A surrounding scroll container may consume taps while the keyboard is visible. keyboardShouldPersistTaps="handled" lets a child handle its tap. Dismiss the keyboard explicitly after a selection if appropriate.',
    difficulty: 'medium',
  },
  {
    id: 22,
    question:
      'How can a component display different local icons based on a runtime category?',
    answer:
      'Use a lookup table whose values contain literal require calls for each bundled asset. Metro can discover the files when building the bundle. Choose an entry at runtime and provide a fallback category.',
    difficulty: 'medium',
  },
  {
    id: 23,
    question:
      'What is the tradeoff between onPressIn and onPress for a purchase action?',
    answer:
      'onPressIn fires as an interaction starts and is useful for immediate feedback. A gesture can still be canceled. Use onPress for the completed action and protect against repeated submissions.',
    difficulty: 'medium',
  },
  {
    id: 24,
    question:
      'Why do two nested navigation stacks sometimes display duplicate headers?',
    answer:
      'Each navigator can render its own header. Choose the navigator responsible for the visible header, then disable the redundant one with headerShown: false on the relevant screen or group.',
    difficulty: 'medium',
  },
  {
    id: 25,
    question:
      'What should a custom Android back handler return when the current screen has nothing to dismiss?',
    answer:
      'Return false so another listener or the default action can handle Back. Return true only when the screen consumed it, for example by leaving selection mode. Remove the handler on blur or unmount.',
    difficulty: 'medium',
  },
  {
    id: 26,
    question:
      'A search input receives the native change event but state becomes an object. How do you correct this?',
    answer:
      'Use onChangeText when only the new string is needed. When using onChange, read event.nativeEvent.text and store that string as the controlled value.',
    difficulty: 'medium',
  },
  {
    id: 27,
    question:
      'How can a bottom action remain accessible when a form is much taller than the display?',
    answer:
      'Give the form a bounded scrolling area and keep the action in a footer with bottom inset padding. Check that keyboard adjustments still leave the button and the currently focused field reachable.',
    difficulty: 'medium',
  },
  {
    id: 28,
    question:
      'Why might a progress timer lose minutes after the app returns from the background?',
    answer:
      'Background timers can pause or be delayed. Record a start time or deadline and recompute elapsed or remaining time when the app becomes active. Use timer ticks only to refresh the display.',
    difficulty: 'medium',
  },
  {
    id: 29,
    question:
      'What should happen when a device launches a deep link for a record that no longer exists?',
    answer:
      'Parse the route and validate its identifier before loading data. Show a clear unavailable state and a path to the collection. Account for cold launches where no previous route is available to go back to.',
    difficulty: 'medium',
  },
  {
    id: 30,
    question:
      'When is a platform-specific file easier to maintain than a series of Platform.OS branches?',
    answer:
      'Separate files help when a feature has distinct native dependencies, implementations or interactions on each system. Expose the same public props and import the shared base name so callers stay platform independent.',
    difficulty: 'medium',
  },
  {
    id: 31,
    question:
      'Why might an image bundled at one resolution look blurry on a dense display?',
    answer:
      'A fixed logical size can need several physical pixels per layout unit. Provide appropriately sized variants such as icon@2x.png and icon@3x.png beside the base image so the bundler can supply a suitable asset.',
    difficulty: 'medium',
  },
  {
    id: 32,
    question:
      'Why can scrolling stay smooth while JavaScript-driven taps appear unresponsive?',
    answer:
      'Native scrolling can continue while JavaScript is occupied with a large synchronous calculation. Trace the busy work, split or defer expensive tasks and keep press handlers small enough to return promptly.',
    difficulty: 'hard',
  },
  {
    id: 33,
    question:
      'How would you prevent duplicate pages when onEndReached fires repeatedly while the first request is pending?',
    answer:
      'Keep an immediate in-flight guard and a stable cursor. Start a page only when more data exists, clear the guard on completion and merge by record ID. Reject outdated responses after a filter reset.',
    difficulty: 'hard',
  },
  {
    id: 34,
    question:
      'What can go wrong when getItemLayout assumes fixed row heights but some labels wrap after text scaling?',
    answer:
      'The accumulated offsets become inaccurate, causing scroll targets to miss rows. Supply exact heights including separators when they are known. Otherwise let the list measure rows and handle failed jumps.',
    difficulty: 'hard',
  },
  {
    id: 35,
    question:
      'How can virtualized rows retain unfinished edits after scrolling far offscreen?',
    answer:
      'Store draft values outside the row component in a parent or store keyed by stable record IDs. Read that draft when each row mounts again and update it on change.',
    difficulty: 'hard',
  },
  {
    id: 36,
    question:
      'An app works in development but a release build cannot find a newly installed native module. What would you inspect?',
    answer:
      'Check that the module supports the target platform and architecture, is included in native linking and has been compiled into the release binary. Inspect platform build logs and release-specific configuration before changing JavaScript.',
    difficulty: 'hard',
  },
  {
    id: 37,
    question:
      'What does Hermes do, and which rendering work remains outside it?',
    answer:
      'Hermes executes the JavaScript that defines components and handles application logic. React Native coordinates host updates, layout and native view operations. A faster runtime alone cannot resolve expensive image decoding or excessive native drawing.',
    difficulty: 'hard',
  },
  {
    id: 38,
    question:
      'How do Fabric and TurboModules address different parts of the React Native architecture?',
    answer:
      'Fabric handles rendering React host components and coordinating native view updates. TurboModules expose native capabilities to JavaScript through typed module specifications and can support lazy initialization.',
    difficulty: 'hard',
  },
  {
    id: 39,
    question:
      'Why might downloading an entire high-resolution gallery cause memory pressure even when the files are compressed?',
    answer:
      'Decoded image buffers can occupy much more memory than compressed downloads. Request thumbnails near the target display resolution, limit concurrent loads and avoid retaining references to full-sized images that are no longer visible.',
    difficulty: 'hard',
  },
  {
    id: 40,
    question:
      'A remote edit is saved offline and the same record changes on the server. How would you design synchronization?',
    answer:
      'Persist pending operations with stable IDs and a base version. Retry safely when connectivity returns, deduplicate acknowledged changes and compare versions. Apply an explicit merge policy or ask the user to resolve conflicting edits.',
    difficulty: 'hard',
  },
];

export default function ReactNativeInterview() {
  return <InterviewView courseId="ReactNative" questions={questions} />;
}
