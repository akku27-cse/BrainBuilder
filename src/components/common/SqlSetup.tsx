import React, {useState} from 'react';
import {Text, View} from 'react-native';
import {useLibrary} from './Library';
import {Action, Code, ui} from './ui';

import sql from '../SQL-Tutorial/sqlTutorialData.json';

const users = sql['Database Concepts'].example;
const setup = users + '\n\n' + sql['SQL Syntax'].example;

export default function SqlSetup({topic}: {topic?: string}) {
  const {colors} = useLibrary();
  const [open, setOpen] = useState(false);

  if (topic === 'Introduction' || topic === 'Database Concepts') {
    return null;
  }
  const usersOnly = topic === 'SQL Syntax';
  return (
    <View style={ui.section}>
      <Action
        label={open ? 'Hide sample tables' : 'Show sample tables'}
        icon="database-outline"
        secondary
        onPress={() => setOpen(!open)}
      />
      {open && (
        <>
          <Text style={[ui.small, {color: colors.muted}]}>
            Run once in a fresh SQLite database. Keep the connection open for the exercise.
          </Text>
          <Code
            label={usersOnly ? 'Users' : 'Users and orders'}
            code={usersOnly ? users : setup}
          />
        </>
      )}
    </View>
  );
}
