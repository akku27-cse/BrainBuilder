import React, {useState} from 'react';
import {
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import type {Quiz} from './types';
import {useLibrary} from './Library';
import {Action, ui} from './ui';
import ChoiceBar from './ChoiceBar';

const modes = ['Choose', 'True or false', 'Fill in'] as const;
type Mode = (typeof modes)[number];

function newRound(quiz: Quiz) {
  const options = [quiz.answer, ...quiz.distractors];
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  const wrong =
    quiz.distractors[Math.floor(Math.random() * quiz.distractors.length)];
  return {options, proposed: Math.random() < 0.5 ? quiz.answer : wrong};
}

export default function TopicQuiz({quiz}: {quiz: Quiz}) {
  const {colors} = useLibrary();
  const [mode, setMode] = useState<Mode>('Choose');
  const [round, setRound] = useState(() => newRound(quiz));
  const [entry, setEntry] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const binary = mode === 'True or false';
  const options = binary ? ['True', 'False'] : round.options;
  const truth = round.proposed === quiz.answer;
  const expected = binary ? (truth ? 'True' : 'False') : quiz.answer;
  const answered = response !== null;
  const correct = response === expected;

  function restart(next: Mode) {
    Keyboard.dismiss();
    setMode(next);
    setEntry('');
    setResponse(null);
    setRound(newRound(quiz));
  }

  function submit() {
    if (entry.trim()) {
      Keyboard.dismiss();
      setResponse(entry.trim());
    }
  }

  return (
    <View style={ui.section}>
      <View style={styles.modes}>
        <ChoiceBar options={modes} selected={mode} onSelect={restart} />
      </View>
      <Text selectable style={[ui.title, {color: colors.text}]}>
        {binary
          ? quiz.statement.replace('___', () => round.proposed)
          : quiz.statement}
      </Text>
      {mode === 'Fill in' ? (
        <>
          <Text style={[ui.small, {color: colors.muted}]}>
            Match the exact spelling and capitalization.
          </Text>
          <TextInput
            accessibilityLabel="Missing word or expression"
            style={[
              ui.card,
              ui.body,
              {
                color: colors.text,
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
            value={entry}
            onChangeText={setEntry}
            placeholder="Your answer"
            placeholderTextColor={colors.muted}
            autoCapitalize="none"
            autoCorrect={false}
            editable={!answered}
            onSubmitEditing={submit}
            returnKeyType="done"
          />
          {!answered && entry.trim().length > 0 && (
            <Action label="Check answer" icon="check" onPress={submit} />
          )}
          {!answered && (
            <Action
              label="Show answer"
              icon="eye-outline"
              secondary
              onPress={() => {
                Keyboard.dismiss();
                setResponse('');
              }}
            />
          )}
        </>
      ) : (
        options.map(option => {
          const chosen = response === option;
          const right = answered && option === expected;
          const color = right
            ? colors.easy
            : chosen
            ? colors.hard
            : colors.text;
          return (
            <TouchableOpacity
              key={option}
              disabled={answered}
              accessibilityRole="button"
              accessibilityState={{selected: chosen, disabled: answered}}
              onPress={() => setResponse(option)}
              style={[
                ui.card,
                {
                  backgroundColor: colors.surface,
                  borderColor: chosen || right ? color : colors.border,
                },
              ]}>
              <Text style={[ui.label, {color}]}>{option}</Text>
            </TouchableOpacity>
          );
        })
      )}
      {answered && (
        <View
          accessibilityLiveRegion="polite"
          style={[
            ui.card,
            ui.section,
            {backgroundColor: colors.tint, borderColor: colors.tint},
          ]}>
          <Text
            style={[ui.label, {color: correct ? colors.easy : colors.primary}]}>
            {correct
              ? 'Correct'
              : response === ''
              ? 'Answer'
              : binary
              ? 'Correct answer · ' + expected
              : 'Expected answer · ' + expected}
          </Text>
          <Text selectable style={[ui.body, {color: colors.text}]}>
            {quiz.statement.replace('___', () => quiz.answer)}
          </Text>
          <Action
            label="Try again"
            icon="refresh"
            onPress={() => restart(mode)}
            secondary
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({modes: {marginHorizontal: -18}});
