import React, {useEffect} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useRoute, type RouteProp} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import type {RootStackParamList} from '../../App';
import SqlSetup from './SqlSetup';
import {activityIds} from './activities';
import {courses, CourseProps} from './courses';
import {useLibrary} from './Library';
import {useStudyNavigation} from '../navigation/useStudyNavigation';
import {Action, Code, Empty, IconButton, Page, ui} from './ui';

type TopicRoute = RouteProp<
  RootStackParamList,
  Extract<keyof RootStackParamList, `${string}TopicDetail` | 'CppContentDetail'>
>;

export default function TopicDetailView({courseId}: CourseProps) {
  const {name, params} = useRoute<TopicRoute>();
  const nav = useStudyNavigation();
  const course = courses[courseId];
  const stlOrOop =
    name === 'CppContentDetail' &&
    params &&
    'stlOrOop' in params &&
    params.stlOrOop === true;
  const lessons = stlOrOop
    ? course.lessons.filter(item => item.stlOrOop)
    : course.lessons;
  const index = lessons.findIndex(item => item.title === params?.topic);
  const lesson = lessons[index];
  const {
    colors,
    bookmarks,
    completed,
    toggleBookmark,
    toggleComplete,
    rememberLesson,
  } = useLibrary();
  useEffect(() => {
    if (lesson) {
      rememberLesson(lesson.key);
    }
  }, [lesson, rememberLesson]);
  if (!lesson) {
    return (
      <Page title={course.name}>
        <Empty
          title="Lesson unavailable"
          message="Go back and choose another lesson."
        />
      </Page>
    );
  }
  const ids = activityIds(course.lessons.indexOf(lesson));
  const previous = lessons[index - 1];
  const next = lessons[index + 1];
  const saved = bookmarks.includes(lesson.key);
  const done = completed.includes(lesson.key);
  return (
    <Page
      title={course.name}
      action={
        <IconButton
          icon={saved ? 'bookmark' : 'bookmark-outline'}
          label={saved ? 'Remove bookmark' : 'Bookmark lesson'}
          onPress={() => toggleBookmark(lesson.key)}
        />
      }>
      <ScrollView key={lesson.key} contentContainerStyle={ui.reader}>
        <View style={ui.section}>
          <Text style={[ui.eyebrow, {color: colors.primary}]}>
            {lesson.section} · {index + 1} of {lessons.length}
          </Text>
          <Text selectable style={[ui.heading, {color: colors.text}]}>
            {lesson.title}
          </Text>
          {lesson.description && (
            <Text selectable style={[ui.body, {color: colors.text}]}>
              {lesson.description}
            </Text>
          )}
        </View>
        {courseId === 'SQL' && <SqlSetup topic={lesson.title} />}
        {lesson.syntax && <Code label="Syntax" code={lesson.syntax} />}
        {lesson.example && <Code label="Example" code={lesson.example} />}
        {lesson.output && <Code label="Output" code={lesson.output} />}
        {lesson.explanation && (
          <View style={ui.section}>
            <Text style={[ui.title, {color: colors.text}]}>Explanation</Text>
            <Text selectable style={[ui.body, {color: colors.text}]}>
              {lesson.explanation}
            </Text>
          </View>
        )}
        {lesson.notes && (
          <View
            style={[
              ui.card,
              ui.section,
              {backgroundColor: colors.tint, borderColor: colors.tint},
            ]}>
            <Text style={[ui.eyebrow, {color: colors.primary}]}>Notes</Text>
            <Text selectable style={[ui.body, {color: colors.text}]}>
              {lesson.notes}
            </Text>
          </View>
        )}
        <View style={ui.section}>
          <Text style={[ui.title, {color: colors.text}]}>
            Practice this topic
          </Text>
          <Action
            secondary
            icon="chat-question-outline"
            label="Take a quick quiz"
            onPress={() => nav.problem(courseId, ids.quiz)}
          />
          <Action
            secondary
            icon="code-tags"
            label="Try the coding task"
            onPress={() => nav.problem(courseId, ids.build)}
          />
        </View>
        <Action
          label={done ? 'Completed · Undo' : 'Mark as complete'}
          icon={done ? 'check-circle' : 'check-circle-outline'}
          secondary={done}
          onPress={() => toggleComplete(lesson.key)}
        />
        <View style={ui.row}>
          {previous && (
            <TouchableOpacity
              style={[ui.row, styles.link]}
              accessibilityRole="button"
              onPress={() =>
                nav.lesson(courseId, previous, {replace: true, stlOrOop})
              }>
              <Icon name="arrow-left" color={colors.primary} size={20} />
              <Text
                style={[ui.label, styles.linkText, {color: colors.primary}]}>
                Previous
              </Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[ui.row, styles.link, styles.next]}
            accessibilityRole="button"
            onPress={() =>
              next
                ? nav.lesson(courseId, next, {replace: true, stlOrOop})
                : nav.practice(courseId)
            }>
            <Text style={[ui.label, styles.linkText, {color: colors.primary}]}>
              {next ? 'Next lesson' : 'Practice'}
            </Text>
            <Icon name="arrow-right" color={colors.primary} size={20} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </Page>
  );
}

const styles = StyleSheet.create({
  link: {minHeight: 46, gap: 6, flexShrink: 1},
  next: {marginLeft: 'auto'},
  linkText: {flexShrink: 1},
});
