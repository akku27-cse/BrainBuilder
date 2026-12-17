import React, {useState, useEffect} from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Clipboard from '@react-native-clipboard/clipboard';
import {useStudyNavigation} from '../navigation/useStudyNavigation';
import {useLibrary} from './Library';
import type {Lesson} from './courses';
import type {Difficulty} from './types';

interface ButtonProps {
  label: string;
  icon: string;
  onPress: () => void;
}

export function IconButton({label, icon, onPress}: ButtonProps) {
  const {colors} = useLibrary();
  return (
    <TouchableOpacity
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={styles.iconButton}>
      <Icon name={icon} size={25} color={colors.text} />
    </TouchableOpacity>
  );
}

export function Action({
  label,
  icon,
  onPress,
  secondary,
}: ButtonProps & {secondary?: boolean}) {
  const {colors} = useLibrary();
  const color = secondary ? colors.primary : '#FFFFFF';
  return (
    <TouchableOpacity
      onPress={onPress}
      accessibilityRole="button"
      style={[
        ui.row,
        styles.action,
        secondary && {backgroundColor: colors.tint},
      ]}>
      <Icon name={icon} size={22} color={color} />
      <Text style={[ui.label, styles.actionText, {color}]}>{label}</Text>
    </TouchableOpacity>
  );
}

interface PageProps extends React.PropsWithChildren {
  title: string;
  menu?: () => void;
  action?: React.ReactNode;
}

export function Page({title, menu, action, children}: PageProps) {
  const {colors} = useLibrary();
  const nav = useStudyNavigation();
  return (
    <SafeAreaView style={[ui.flex, {backgroundColor: colors.background}]}>
      <View style={styles.page}>
        <View style={styles.topBar}>
          <IconButton
            icon={menu ? 'menu' : 'arrow-left'}
            label={menu ? 'Open menu' : 'Go back'}
            onPress={menu ?? nav.back}
          />
          <Text
            accessibilityRole="header"
            style={[styles.topTitle, {color: colors.text}]}
            numberOfLines={1}>
            {title}
          </Text>
          {action}
          {!menu && (
            <IconButton
              icon="home-outline"
              label="Go home"
              onPress={nav.home}
            />
          )}
        </View>
        {children}
      </View>
    </SafeAreaView>
  );
}

export function Search({
  query,
  setQuery,
  placeholder,
}: {
  query: string;
  setQuery: (q: string) => void;
  placeholder: string;
}) {
  const {colors} = useLibrary();
  return (
    <View
      style={[
        styles.search,
        {backgroundColor: colors.surface, borderColor: colors.border},
      ]}>
      <Icon name="magnify" size={23} color={colors.muted} />
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder={placeholder}
        autoCorrect={false}
        autoCapitalize="none"
        placeholderTextColor={colors.muted}
        returnKeyType="search"
        accessibilityLabel={placeholder}
        style={[styles.input, {color: colors.text}]}
      />
      {query.length > 0 && (
        <IconButton
          label="Clear search"
          icon="close"
          onPress={() => setQuery('')}
        />
      )}
    </View>
  );
}

export function Empty({
  title = 'No results',
  message = 'Try a different search or filter.',
  icon = 'magnify',
}: {
  title?: string;
  message?: string;
  icon?: string;
}) {
  const {colors} = useLibrary();
  return (
    <View style={styles.empty}>
      <Icon name={icon} size={40} color={colors.primary} />
      <Text style={[ui.title, {color: colors.text}]}>{title}</Text>
      <Text style={[ui.body, styles.center, {color: colors.muted}]}>
        {message}
      </Text>
    </View>
  );
}

export function Badge({icon, color}: {icon: string; color: string}) {
  const {dark} = useLibrary();
  return (
    <View style={[styles.badge, !dark && {backgroundColor: color + '16'}]}>
      <Icon name={icon} color={color} size={31} />
    </View>
  );
}

export function Progress({value, total}: {value: number; total: number}) {
  const {colors} = useLibrary();
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{min: 0, max: total, now: value}}
      style={[styles.track, {backgroundColor: colors.border}]}>
      <View
        style={[
          styles.track,
          {
            width: `${(100 * value) / total}%`,
            backgroundColor: value === total ? colors.easy : colors.primary,
          },
        ]}
      />
    </View>
  );
}

export function LessonRow({
  lesson,
  meta,
  onPress,
}: {
  lesson: Lesson;
  meta?: string;
  onPress: () => void;
}) {
  const {colors, completed, bookmarks} = useLibrary();
  const done = completed.includes(lesson.key);
  const saved = bookmarks.includes(lesson.key);
  return (
    <TouchableOpacity
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={[
        meta,
        lesson.title,
        done && 'Completed',
        saved && 'Bookmarked',
      ]
        .filter(Boolean)
        .join(', ')}
      style={[
        ui.row,
        ui.card,
        {backgroundColor: colors.surface, borderColor: colors.border},
      ]}>
      <Icon
        name={
          done
            ? 'check-circle'
            : lesson.icon || 'book-open-page-variant-outline'
        }
        size={23}
        color={done ? colors.easy : colors.primary}
      />
      <View style={ui.flex}>
        {meta && <Text style={[ui.small, {color: colors.muted}]}>{meta}</Text>}
        <Text style={[ui.label, {color: colors.text}]}>{lesson.title}</Text>
      </View>
      {saved && <Icon name="bookmark" size={19} color={colors.primary} />}
      <Icon name="chevron-right" size={21} color={colors.muted} />
    </TouchableOpacity>
  );
}

export function Code({label, code}: {label: string; code: string}) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 1800);
      return () => clearTimeout(timer);
    }
  }, [copied]);
  return (
    <View style={styles.codePanel}>
      <View style={styles.codeBar}>
        <Text style={styles.codeLabel}>{label}</Text>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={'Copy ' + label.toLowerCase()}
          style={styles.copy}
          onPress={() => {
            Clipboard.setString(code);
            setCopied(true);
          }}>
          <Icon
            name={copied ? 'check' : 'content-copy'}
            size={16}
            color="#C7CAFF"
          />
          <Text accessibilityLiveRegion="polite" style={styles.copyText}>
            {copied ? 'Copied' : 'Copy'}
          </Text>
        </TouchableOpacity>
      </View>
      <ScrollView horizontal contentContainerStyle={styles.codeContent}>
        <Text selectable style={styles.code}>
          {code}
        </Text>
      </ScrollView>
    </View>
  );
}

export function Level({difficulty}: {difficulty: string}) {
  const {colors} = useLibrary();
  const color =
    difficulty === 'easy'
      ? colors.easy
      : difficulty === 'medium'
      ? colors.medium
      : colors.hard;
  return <Text style={[ui.eyebrow, {color}]}>{difficulty}</Text>;
}

export type Filter = 'all' | Difficulty;

export function LevelFilter({
  level,
  onChange,
}: {
  level: Filter;
  onChange: (value: Filter) => void;
}) {
  const {colors} = useLibrary();
  return (
    <View style={styles.filters}>
      {(['all', 'easy', 'medium', 'hard'] as const).map(value => {
        const selected = value === level;
        return (
          <TouchableOpacity
            key={value}
            accessibilityRole="button"
            accessibilityState={{selected}}
            style={[
              styles.filter,
              {
                backgroundColor: selected ? colors.tint : colors.surface,
                borderColor: selected ? colors.primary : colors.border,
              },
            ]}
            onPress={() => onChange(value)}>
            <Text
              style={[
                styles.filterText,
                {color: selected ? colors.primary : colors.muted},
              ]}>
              {value}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export const ui = StyleSheet.create({
  flex: {flex: 1},
  row: {flexDirection: 'row', alignItems: 'center', gap: 12},
  card: {padding: 16, borderRadius: 17, borderWidth: 1},
  list: {paddingHorizontal: 18, paddingBottom: 32, gap: 10},
  reader: {paddingHorizontal: 20, paddingBottom: 32, gap: 18},
  section: {gap: 8},
  heading: {
    fontFamily: 'Poppins-Bold',
    fontSize: 26,
    lineHeight: 36,
    letterSpacing: -0.6,
  },
  title: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 19,
    lineHeight: 27,
    letterSpacing: -0.3,
  },
  label: {fontSize: 16, fontWeight: '600', lineHeight: 23},
  body: {fontSize: 16, lineHeight: 25},
  small: {fontSize: 14, lineHeight: 21},
  eyebrow: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.1,
  },
  banner: {
    borderRadius: 22,
    padding: 20,
    gap: 8,
    backgroundColor: '#312B76',
    overflow: 'hidden',
  },
  white: {color: '#FFFFFF'},
  lavender: {color: '#DFDDFF'},
});
const styles = StyleSheet.create({
  page: {flex: 1, width: '100%', maxWidth: 780, alignSelf: 'center'},
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 8,
    gap: 4,
  },
  topTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 20,
    letterSpacing: -0.45,
    flex: 1,
  },
  iconButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  action: {
    backgroundColor: '#4F46CD',
    minHeight: 50,
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
  },
  actionText: {textAlign: 'center', flexShrink: 1},
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 15,
    paddingLeft: 14,
    marginHorizontal: 18,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    minHeight: 48,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 16,
  },
  empty: {alignItems: 'center', padding: 24, gap: 10},
  center: {textAlign: 'center'},
  badge: {
    backgroundColor: '#EAEDFF',
    borderRadius: 14,
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  track: {height: 5, borderRadius: 6, overflow: 'hidden'},
  codePanel: {backgroundColor: '#15182D', borderRadius: 16, overflow: 'hidden'},
  codeBar: {
    paddingLeft: 16,
    backgroundColor: '#222640',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  codeLabel: {color: '#F7F7FF', fontWeight: '600', fontSize: 15},
  copy: {
    minHeight: 44,
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 6,
  },
  copyText: {fontWeight: '600', color: '#C7CAFF'},
  codeContent: {padding: 16},
  code: {
    fontSize: 14,
    lineHeight: 22,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    color: '#EEEDFF',
  },
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginHorizontal: 18,
    marginBottom: 16,
  },
  filter: {
    minHeight: 44,
    paddingHorizontal: 10,
    paddingVertical: 6,
    justifyContent: 'center',
    borderRadius: 14,
    borderWidth: 1,
    flexGrow: 1,
  },
  filterText: {
    textAlign: 'center',
    fontWeight: '600',
    textTransform: 'capitalize',
    fontSize: 14,
  },
});
