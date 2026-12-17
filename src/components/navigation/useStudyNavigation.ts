import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../App';
import type {CourseId, Lesson} from '../common/courses';

export type DrawerRoutes = {
  Home: undefined;
  Bookmarks: undefined;
  'Developer Profile': undefined;
};

export function useStudyNavigation() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  return {
    back: () => navigation.goBack(),
    home: () => navigation.popTo('NotificationSplash', {screen: 'Home'}),
    menu: (id: CourseId) => navigation.navigate(`${id}Tutorial` as const),
    lessons: (id: CourseId) =>
      navigation.navigate(`${id}TutorialContent` as const),
    practice: (id: CourseId) => navigation.navigate(`${id}Practice` as const),
    problem: (id: CourseId, problemId: number) =>
      navigation.navigate(`${id}PracticeDetail` as const, {problemId}),
    interview: (id: CourseId) => navigation.navigate(`${id}Interview` as const),
    stl: () => navigation.navigate('CppStlOop'),
    lesson: (
      id: CourseId,
      lesson: Lesson,
      options: {replace?: boolean; stlOrOop?: boolean} = {},
    ) => {
      const screen =
        id === 'Cpp' ? 'CppContentDetail' : (`${id}TopicDetail` as const);
      const params = options.stlOrOop
        ? {topic: lesson.title, stlOrOop: true}
        : {topic: lesson.title};
      if (options.replace) {
        navigation.replace(screen, params);
      } else {
        navigation.navigate(screen, params);
      }
    },
  };
}
