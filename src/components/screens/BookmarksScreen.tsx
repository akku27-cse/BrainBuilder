import React from 'react';
import {FlatList} from 'react-native';
import type {DrawerScreenProps} from '@react-navigation/drawer';
import {
  DrawerRoutes,
  useStudyNavigation,
} from '../navigation/useStudyNavigation';
import {courses, lessonsByKey} from '../common/courses';
import {useLibrary} from '../common/Library';
import {Action, Empty, IconButton, LessonRow, Page, ui} from '../common/ui';

export default function BookmarksScreen({
  navigation,
}: DrawerScreenProps<DrawerRoutes, 'Bookmarks'>) {
  const {bookmarks} = useLibrary();
  const nav = useStudyNavigation();
  const home = () => navigation.navigate('Home');
  return (
    <Page
      title="Bookmarks"
      menu={navigation.openDrawer}
      action={
        <IconButton label="Go home" icon="home-outline" onPress={home} />
      }>
      <FlatList
        data={bookmarks}
        keyExtractor={key => key}
        contentContainerStyle={ui.list}
        ListEmptyComponent={
          <>
            <Empty
              title="No bookmarks yet"
              message="Tap the bookmark on a lesson to save it here."
              icon="bookmark-outline"
            />
            <Action
              icon="view-grid-outline"
              label="Explore courses"
              onPress={home}
            />
          </>
        }
        renderItem={({item}) => {
          const entry = lessonsByKey.get(item);
          if (!entry) {
            return null;
          }
          return (
            <LessonRow
              lesson={entry.lesson}
              meta={courses[entry.courseId].name}
              onPress={() => nav.lesson(entry.courseId, entry.lesson)}
            />
          );
        }}
      />
    </Page>
  );
}
