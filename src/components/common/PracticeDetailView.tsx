import React, {useState} from 'react';
import {ScrollView, Text, View} from 'react-native';
import {useRoute, type RouteProp} from '@react-navigation/native';
import type {RootStackParamList} from '../../App';
import {useStudyNavigation} from '../navigation/useStudyNavigation';
import SqlSetup from './SqlSetup';
import TopicQuiz from './TopicQuiz';
import {courses, CourseProps} from './courses';
import {useLibrary} from './Library';
import {Action, Code, Empty, Level, Page, ui} from './ui';

type PracticeRoute = RouteProp<
  RootStackParamList,
  Extract<keyof RootStackParamList, `${string}PracticeDetail`>
>;

export default function PracticeDetailView({courseId}: CourseProps) {
  const nav = useStudyNavigation();
  const {params} = useRoute<PracticeRoute>();
  const course = courses[courseId];
  const problem = course.problems.find(item => item.id === params?.problemId);
  const lesson = course.lessons.find(item => item.title === problem?.topic);
  const {colors} = useLibrary();
  const [visible, setVisible] = useState(false);
  return (
    <Page title={course.name + ' practice'}>
      {problem ? (
        <ScrollView
          key={problem.id}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={ui.reader}>
          <View style={ui.section}>
            <View style={ui.row}>
              <Level difficulty={problem.difficulty} />
              <Text style={[ui.small, ui.flex, {color: colors.muted}]}>
                {problem.kind ?? 'Program'} · {problem.category}
              </Text>
            </View>
            <Text style={[ui.heading, {color: colors.text}]}>
              {problem.title}
            </Text>
            {!problem.quiz && (
              <Text selectable style={[ui.body, {color: colors.text}]}>
                {problem.description}
              </Text>
            )}
          </View>
          {problem.quiz ? (
            <TopicQuiz quiz={problem.quiz} />
          ) : (
            <>
              {courseId === 'SQL' && <SqlSetup topic={problem.topic} />}
              {problem.starter && (
                <Code label="Code to fix" code={problem.starter} />
              )}
              {problem.expected && (
                <Code label="Expected result" code={problem.expected} />
              )}
              <Action
                icon={visible ? 'eye-off-outline' : 'code-tags'}
                secondary={visible}
                label={visible ? 'Hide solution' : 'Show solution'}
                onPress={() => setVisible(!visible)}
              />
              {visible && (
                <>
                  <Code label="Solution" code={problem.solution} />
                  <View style={ui.section}>
                    <Text style={[ui.title, {color: colors.text}]}>
                      Explanation
                    </Text>
                    <Text selectable style={[ui.body, {color: colors.text}]}>
                      {problem.explanation}
                    </Text>
                  </View>
                </>
              )}
            </>
          )}
          {lesson && (
            <Action
              label="Review lesson"
              icon="book-open-page-variant-outline"
              secondary
              onPress={() => nav.lesson(courseId, lesson)}
            />
          )}
        </ScrollView>
      ) : (
        <Empty
          title="Exercise unavailable"
          message="Go back and choose another exercise."
        />
      )}
    </Page>
  );
}
