import React, {useState} from 'react';
import {ScrollView, Text, View} from 'react-native';
import {useRoute, type RouteProp} from '@react-navigation/native';
import type {RootStackParamList} from '../../App';
import {courses, CourseProps} from './courses';
import {useLibrary} from './Library';
import {Action, Code, Empty, Level, Page, ui} from './ui';

type PracticeRoute = RouteProp<
  RootStackParamList,
  Extract<keyof RootStackParamList, `${string}PracticeDetail`>
>;

export default function PracticeDetailView({courseId}: CourseProps) {
  const {params} = useRoute<PracticeRoute>();
  const course = courses[courseId];
  const problem = course.problems.find(item => item.id === params?.problemId);
  const {colors} = useLibrary();
  const [visible, setVisible] = useState(false);
  return (
    <Page title={course.name + ' practice'}>
      {problem ? (
        <ScrollView contentContainerStyle={ui.reader}>
          <View style={ui.section}>
            <View style={ui.row}>
              <Level difficulty={problem.difficulty} />
              <Text style={[ui.small, ui.flex, {color: colors.muted}]}>
                {problem.category}
              </Text>
            </View>
            <Text style={[ui.heading, {color: colors.text}]}>
              {problem.title}
            </Text>
            <Text selectable style={[ui.body, {color: colors.text}]}>
              {problem.description}
            </Text>
          </View>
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
