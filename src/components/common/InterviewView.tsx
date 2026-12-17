import React, {useState} from 'react';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {courses, CourseProps, matches} from './courses';
import type {InterviewQuestion} from './types';
import {useLibrary} from './Library';
import {Empty, Filter, Level, LevelFilter, Page, Search, ui} from './ui';

export default function InterviewView({
  courseId,
  questions,
}: CourseProps & {questions: InterviewQuestion[]}) {
  const {colors} = useLibrary();
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<Filter>('all');
  const [expanded, setExpanded] = useState<number | null>(null);
  const filtered = questions.filter(
    item =>
      (level === 'all' || item.difficulty === level) &&
      matches(query, item.question, item.answer),
  );
  return (
    <Page title={courses[courseId].name + ' interview'}>
      <Search
        query={query}
        setQuery={setQuery}
        placeholder="Search interview questions"
      />
      <LevelFilter level={level} onChange={setLevel} />
      <FlatList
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
                <Level difficulty={item.difficulty} />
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
              {open && (
                <Text
                  selectable
                  style={[
                    ui.body,
                    styles.answer,
                    {color: colors.text, borderColor: colors.border},
                  ]}>
                  {item.answer}
                </Text>
              )}
            </View>
          );
        }}
      />
    </Page>
  );
}
const styles = StyleSheet.create({
  answer: {borderTopWidth: 1, paddingTop: 12, marginTop: 4},
});
