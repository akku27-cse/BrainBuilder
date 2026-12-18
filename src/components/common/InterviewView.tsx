import React, {useMemo, useState} from 'react';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {courses, CourseProps, matches} from './courses';
import {lessonInterview} from './activities';
import type {InterviewQuestion} from './types';
import {useLibrary} from './Library';
import {useStudyNavigation} from '../navigation/useStudyNavigation';
import SqlSetup from './SqlSetup';
import ChoiceBar from './ChoiceBar';
import {
  Action,
  Code,
  Empty,
  Filter,
  Level,
  LevelFilter,
  Page,
  Search,
  ui,
} from './ui';

const formats = ['All types', 'Interview', 'Concept', 'Predict'] as const;

export default function InterviewView({
  courseId,
  questions,
}: CourseProps & {questions: InterviewQuestion[]}) {
  const course = courses[courseId];
  const {colors} = useLibrary();
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<Filter>('all');
  const [format, setFormat] = useState<(typeof formats)[number]>('All types');
  const [expanded, setExpanded] = useState<number | null>(null);
  const allQuestions = useMemo(
    () => [...questions, ...course.lessons.flatMap(lessonInterview)],
    [questions, course],
  );
  const filtered = allQuestions.filter(
    item =>
      (level === 'all' || item.difficulty === level) &&
      (format === 'All types' || (item.kind ?? 'Interview') === format) &&
      matches(
        query,
        item.topic ?? '',
        item.question,
        item.answer,
        item.code ?? '',
      ),
  );
  return (
    <Page title={course.name + ' interview'}>
      <Search
        query={query}
        setQuery={setQuery}
        placeholder={'Search ' + allQuestions.length + ' questions'}
      />
      <LevelFilter level={level} onChange={setLevel} />
      <ChoiceBar options={formats} selected={format} onSelect={setFormat} />
      <FlatList
        key={format + level}
        data={filtered}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={ui.list}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<Empty />}
        renderItem={({item}) => {
          const open = item.id === expanded;
          return (
            <View
              style={[
                ui.card,
                ui.section,
                {
                  backgroundColor: colors.surface,
                  borderColor: open ? colors.primary : colors.border,
                },
              ]}>
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityState={{expanded: open}}
                style={ui.section}
                onPress={() => setExpanded(open ? null : item.id)}>
                <View style={ui.row}>
                  <Level difficulty={item.difficulty} />
                  <Text style={[ui.small, ui.flex, {color: colors.muted}]}>
                    {item.topic ? item.kind + ' · ' + item.topic : 'Interview'}
                  </Text>
                </View>
                <View style={ui.row}>
                  <Text style={[ui.label, ui.flex, {color: colors.text}]}>
                    {item.question}
                  </Text>
                  <Icon
                    name={open ? 'chevron-up' : 'chevron-down'}
                    color={colors.primary}
                    size={22}
                  />
                </View>
              </TouchableOpacity>
              {open && <Answer key={item.id} courseId={courseId} item={item} />}
            </View>
          );
        }}
      />
    </Page>
  );
}

function Answer({courseId, item}: CourseProps & {item: InterviewQuestion}) {
  const nav = useStudyNavigation();
  const {colors} = useLibrary();
  const lesson = courses[courseId].lessons.find(l => l.title === item.topic);
  const [visible, setVisible] = useState(!item.code);
  return (
    <View style={[ui.section, styles.answer, {borderColor: colors.border}]}>
      {item.code && (
        <>
          {courseId === 'SQL' && <SqlSetup topic={item.topic} />}
          <Code label="Example" code={item.code} />
          <Action
            secondary
            label={visible ? 'Hide answer' : 'Show answer'}
            icon={visible ? 'eye-off-outline' : 'eye-outline'}
            onPress={() => setVisible(!visible)}
          />
        </>
      )}
      {visible && (
        <>
          {item.output && <Code label="Result" code={item.output} />}
          <Text selectable style={[ui.body, {color: colors.text}]}>
            {item.answer}
          </Text>
          {lesson && (
            <Action
              secondary
              label="Review lesson"
              icon="book-open-page-variant-outline"
              onPress={() => nav.lesson(courseId, lesson)}
            />
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  answer: {borderTopWidth: 1, paddingTop: 12, marginTop: 4},
});
