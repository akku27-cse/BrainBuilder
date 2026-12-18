import React from 'react';
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {courses, CourseProps} from './courses';
import {useLibrary} from './Library';
import {useStudyNavigation} from '../navigation/useStudyNavigation';
import {Badge, Page, Progress, ui} from './ui';

export default function CourseView({courseId}: CourseProps) {
  const course = courses[courseId];
  const nav = useStudyNavigation();
  const {colors, completed} = useLibrary();
  const count = course.lessons.filter(item =>
    completed.includes(item.key),
  ).length;
  const total = course.lessons.length;
  const options = [
    {
      label: 'Tutorial',
      detail: total + ' lessons',
      icon: 'book-open-page-variant-outline',
      color: '#5042CF',
      open: () => nav.lessons(courseId),
    },
    {
      label: 'Practice Programs',
      detail: course.problems.length + ' exercises and quizzes',
      icon: 'code-tags',
      color: '#068167',
      open: () => nav.practice(courseId),
    },
    {
      label: 'Interview Questions',
      detail: 'Concepts, interviews and code predictions',
      icon: 'chat-question-outline',
      color: '#BE415E',
      open: () => nav.interview(courseId),
    },
  ];
  if (courseId === 'Cpp') {
    options.push({
      label: 'STL & OOP Concepts',
      detail: 'Classes, templates and containers',
      icon: 'cube-outline',
      color: '#7643AE',
      open: nav.stl,
    });
  }
  return (
    <Page title={course.name + ' Tutorial'}>
      <ScrollView contentContainerStyle={ui.list}>
        <View style={ui.banner}>
          <Icon
            name={course.icon}
            size={78}
            color="#C4BFFF"
            style={styles.watermark}
          />
          <Text style={[ui.eyebrow, ui.lavender]}>Course overview</Text>
          <Text style={[ui.heading, ui.white, styles.name]}>{course.name}</Text>
          <Text style={[ui.body, ui.lavender]}>{course.summary}</Text>
        </View>
        <View style={[styles.progress, ui.section]}>
          <Text style={[ui.small, {color: colors.muted}]}>
            {count} of {total} lessons complete
          </Text>
          <Progress value={count} total={total} />
        </View>
        {options.map(option => (
          <TouchableOpacity
            key={option.label}
            onPress={option.open}
            accessibilityRole="button"
            style={[
              ui.card,
              ui.row,
              {backgroundColor: colors.surface, borderColor: colors.border},
            ]}>
            <Badge icon={option.icon} color={option.color} />
            <View style={ui.flex}>
              <Text style={[ui.label, {color: colors.text}]}>
                {option.label}
              </Text>
              <Text style={[ui.small, {color: colors.muted}]}>
                {option.detail}
              </Text>
            </View>
            <Icon name="chevron-right" size={22} color={colors.muted} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </Page>
  );
}

const styles = StyleSheet.create({
  progress: {marginVertical: 10, marginHorizontal: 3},
  watermark: {position: 'absolute', right: 16, top: 8, opacity: 0.32},
  name: {paddingRight: 64},
});
