import React, {useState} from 'react';
import {FlatList, Text, TouchableOpacity, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ChoiceBar from './ChoiceBar';
import {courses, CourseProps, matches} from './courses';
import {useLibrary} from './Library';
import {useStudyNavigation} from '../navigation/useStudyNavigation';
import {Empty, Filter, Level, LevelFilter, Page, Search, ui} from './ui';

const formats = ['All types', 'Quiz', 'Build', 'Debug', 'Program'] as const;

export default function PracticeListView({courseId}: CourseProps) {
  const nav = useStudyNavigation();
  const {colors} = useLibrary();
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<Filter>('all');
  const [format, setFormat] = useState<(typeof formats)[number]>('All types');
  const course = courses[courseId];
  const problems = course.problems.filter(
    item =>
      (level === 'all' || item.difficulty === level) &&
      (format === 'All types' || (item.kind ?? 'Program') === format) &&
      matches(
        query,
        item.title,
        item.category,
        item.description,
        item.kind ?? 'Program',
      ),
  );
  return (
    <Page title={course.name + ' practice'}>
      <Search
        query={query}
        setQuery={setQuery}
        placeholder={'Search ' + course.problems.length + ' exercises'}
      />
      <LevelFilter level={level} onChange={setLevel} />
      <ChoiceBar options={formats} selected={format} onSelect={setFormat} />
      <FlatList
        key={format + level}
        data={problems}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={ui.list}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<Empty />}
        renderItem={({item}) => (
          <TouchableOpacity
            accessibilityRole="button"
            onPress={() => nav.problem(courseId, item.id)}
            style={[
              ui.card,
              ui.section,
              {backgroundColor: colors.surface, borderColor: colors.border},
            ]}>
            <View style={ui.row}>
              <Level difficulty={item.difficulty} />
              <Text
                numberOfLines={1}
                style={[ui.flex, ui.small, {color: colors.muted}]}>
                {item.kind ?? 'Program'} · {item.category}
              </Text>
            </View>
            <View style={ui.row}>
              <Text style={[ui.label, ui.flex, {color: colors.text}]}>
                {item.title}
              </Text>
              <Icon name="chevron-right" size={21} color={colors.muted} />
            </View>
            <Text numberOfLines={2} style={[ui.small, {color: colors.muted}]}>
              {item.description}
            </Text>
          </TouchableOpacity>
        )}
      />
    </Page>
  );
}
