import React, {useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {courses, CourseProps, matches} from './courses';
import {useLibrary} from './Library';
import {useStudyNavigation} from '../navigation/useStudyNavigation';
import {Empty, LessonRow, Page, Search, ui} from './ui';

export default function TutorialContentView({
  courseId,
  stlOrOop = false,
}: CourseProps & {stlOrOop?: boolean}) {
  const course = courses[courseId];
  const nav = useStudyNavigation();
  const {colors} = useLibrary();
  const [query, setQuery] = useState('');
  const data = course.lessons.filter(
    lesson =>
      (!stlOrOop || lesson.stlOrOop) &&
      matches(
        query,
        lesson.section,
        lesson.title,
        lesson.description,
        lesson.syntax,
      ),
  );
  return (
    <Page title={stlOrOop ? 'STL & OOP Concepts' : course.name + ' lessons'}>
      <Search query={query} setQuery={setQuery} placeholder="Search lessons" />
      <FlatList
        data={data}
        contentContainerStyle={ui.list}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<Empty />}
        renderItem={({item, index}) => (
          <View style={ui.section}>
            {data[index - 1]?.section !== item.section && (
              <>
                <Text style={[ui.title, styles.group, {color: colors.text}]}>
                  {item.section}
                </Text>
                {item.sectionSummary && (
                  <Text style={[ui.small, {color: colors.muted}]}>
                    {item.sectionSummary}
                  </Text>
                )}
              </>
            )}
            <LessonRow
              lesson={item}
              onPress={() => nav.lesson(courseId, item, {stlOrOop})}
            />
          </View>
        )}
      />
    </Page>
  );
}

const styles = StyleSheet.create({group: {marginTop: 6}});
