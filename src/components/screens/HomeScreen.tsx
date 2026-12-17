import React, {useState, useCallback} from 'react';
import {
  BackHandler,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {
  useDrawerStatus,
  type DrawerScreenProps,
} from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  DrawerRoutes,
  useStudyNavigation,
} from '../navigation/useStudyNavigation';
import {
  courses,
  courseIds,
  libraryLessons,
  lessonsByKey,
  matches,
} from '../common/courses';
import {useLibrary} from '../common/Library';
import {
  Badge,
  Empty,
  IconButton,
  LessonRow,
  Page,
  Progress,
  Search,
  ui,
} from '../common/ui';

export default function HomeScreen({
  navigation,
}: DrawerScreenProps<DrawerRoutes, 'Home'>) {
  const [query, setQuery] = useState('');
  const [exitHint, setExitHint] = useState(false);
  const {width, fontScale} = useWindowDimensions();
  const {colors, lastLesson, completed} = useLibrary();
  const nav = useStudyNavigation();
  const previous = lastLesson ? lessonsByKey.get(lastLesson) : undefined;
  const searching = Boolean(query.trim());
  const visible = courseIds.filter(id => matches(query, courses[id].name));
  const results = searching
    ? libraryLessons.filter(({lesson, courseId}) =>
        matches(query, courses[courseId].name, lesson.title),
      )
    : [];
  const columns =
    width / fontScale < 345 ? 1 : width / fontScale >= 700 ? 3 : 2;
  const drawer = useDrawerStatus();

  // Only the focused home screen should handle the double-back exit gesture.
  useFocusEffect(
    useCallback(() => {
      if (drawer === 'open') {
        return;
      }
      let timer: ReturnType<typeof setTimeout> | undefined;
      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        () => {
          if (query) {
            setQuery('');
            return true;
          }
          if (timer) {
            BackHandler.exitApp();
            return true;
          }
          setExitHint(true);
          timer = setTimeout(() => {
            timer = undefined;
            setExitHint(false);
          }, 2000);
          return true;
        },
      );
      return () => {
        subscription.remove();
        if (timer) {
          clearTimeout(timer);
          setExitHint(false);
        }
      };
    }, [drawer, query]),
  );

  return (
    <Page
      title="BrainBuilder"
      menu={navigation.openDrawer}
      action={
        <IconButton
          label="Bookmarks"
          icon="bookmark-outline"
          onPress={() => navigation.navigate('Bookmarks')}
        />
      }>
      <Search
        query={query}
        setQuery={setQuery}
        placeholder="Search courses and lessons"
      />
      <FlatList
        key={searching ? 'search' : 'library'}
        keyboardShouldPersistTaps="handled"
        data={results}
        keyExtractor={entry => entry.lesson.key}
        contentContainerStyle={ui.list}
        ListHeaderComponent={
          <View style={ui.section}>
            {!searching && previous && (
              <TouchableOpacity
                accessibilityRole="button"
                style={[ui.banner, ui.row, styles.resume]}
                onPress={() => nav.lesson(previous.courseId, previous.lesson)}>
                <View style={[ui.flex, ui.section]}>
                  <Text style={[ui.eyebrow, ui.lavender]}>
                    Continue learning
                  </Text>
                  <Text style={[ui.title, ui.white]}>
                    {previous.lesson.title}
                  </Text>
                  <Text style={[ui.small, ui.lavender]}>
                    {courses[previous.courseId].name} ·{' '}
                    {previous.lesson.section}
                  </Text>
                </View>
                <View style={styles.resumeArrow}>
                  <Icon name="arrow-right" color="#FFFFFF" size={24} />
                </View>
              </TouchableOpacity>
            )}
            {visible.length > 0 && (
              <>
                <View style={ui.row}>
                  <Text style={[ui.title, ui.flex, {color: colors.text}]}>
                    {searching ? 'Courses' : 'Explore courses'}
                  </Text>
                  <Text style={[ui.small, {color: colors.muted}]}>
                    {visible.length}{' '}
                    {visible.length === 1 ? 'course' : 'courses'}
                  </Text>
                </View>
                <View style={styles.grid}>
                  {visible.map(id => {
                    const course = courses[id];
                    const done = course.lessons.filter(item =>
                      completed.includes(item.key),
                    ).length;
                    const total = course.lessons.length;
                    return (
                      <TouchableOpacity
                        key={id}
                        accessibilityRole="button"
                        accessibilityLabel={course.name + ' Tutorial'}
                        onPress={() => nav.menu(id)}
                        style={[
                          ui.card,
                          styles.course,
                          columns === 1
                            ? styles.single
                            : columns === 2
                            ? styles.double
                            : styles.triple,
                          {
                            borderColor: colors.border,
                            backgroundColor: colors.surface,
                          },
                        ]}>
                        <View style={[ui.row, styles.between]}>
                          <Badge icon={course.icon} color={course.color} />
                          <Icon
                            name="arrow-top-right"
                            size={18}
                            color={colors.muted}
                          />
                        </View>
                        <Text
                          style={[
                            ui.title,
                            styles.courseName,
                            {color: colors.text},
                          ]}>
                          {course.name}
                        </Text>
                        <Text style={[ui.small, {color: colors.muted}]}>
                          {done
                            ? done + ' of ' + total + ' complete'
                            : total + ' lessons'}
                        </Text>
                        {done > 0 && <Progress value={done} total={total} />}
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </>
            )}
            {results.length > 0 && (
              <Text style={[ui.title, {color: colors.text}]}>Lessons</Text>
            )}
            {!visible.length && !results.length && <Empty />}
          </View>
        }
        renderItem={({item: {lesson, courseId}}) => (
          <LessonRow
            lesson={lesson}
            meta={courses[courseId].name}
            onPress={() => nav.lesson(courseId, lesson)}
          />
        )}
      />
      {exitHint && (
        <View style={styles.toast} pointerEvents="none">
          <Text style={ui.white} accessibilityLiveRegion="polite">
            Press back again to exit
          </Text>
        </View>
      )}
    </Page>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  course: {gap: 5, padding: 14, minHeight: 144},
  single: {width: '100%'},
  double: {width: '48.3%'},
  triple: {width: '32%'},
  courseName: {fontSize: 17, lineHeight: 24, marginTop: 7},
  between: {justifyContent: 'space-between'},
  resume: {marginBottom: 8},
  resumeArrow: {
    backgroundColor: '#5346CD',
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toast: {
    position: 'absolute',
    bottom: 24,
    alignSelf: 'center',
    backgroundColor: '#1B1D39',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
  },
});
