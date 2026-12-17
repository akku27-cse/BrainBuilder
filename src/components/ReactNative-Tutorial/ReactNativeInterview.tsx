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
];

export default function ReactNativeInterview() {
  return <InterviewView courseId="ReactNative" questions={questions} />;
}
