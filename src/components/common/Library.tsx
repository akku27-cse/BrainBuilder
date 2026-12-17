import React, {
  useEffect,
  useState,
  useCallback,
  createContext,
  useContext,
  useRef,
} from 'react';
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  useColorScheme,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {lessonsByKey} from './courses';

const light = {
  background: '#F4F6FC',
  surface: '#FFFFFF',
  text: '#171B38',
  muted: '#5D667E',
  primary: '#4B43CC',
  tint: '#ECECFF',
  border: '#DFE4F2',
  easy: '#047154',
  medium: '#955200',
  hard: '#AF2D49',
};
const night: typeof light = {
  background: '#101225',
  surface: '#1C2037',
  text: '#F7F7FF',
  muted: '#B5BBD2',
  primary: '#B5AFFF',
  tint: '#322F58',
  border: '#343951',
  easy: '#6CE3BE',
  medium: '#FFC776',
  hard: '#FF9AB2',
};

type Appearance = 'system' | 'light' | 'dark';
interface Library {
  appearance: Appearance;
  bookmarks: string[];
  completed: string[];
  lastLesson?: string;
}

interface LearningContext extends Library {
  dark: boolean;
  colors: typeof light;
  setAppearance: (mode: Appearance) => void;
  toggleBookmark: (key: string) => void;
  toggleComplete: (key: string) => void;
  rememberLesson: (key: string) => void;
}

const storageKey = '@BrainBuilder/library/v1';
const empty: Library = {appearance: 'system', bookmarks: [], completed: []};
const Context = createContext<LearningContext | null>(null);

function validKeys(value: unknown) {
  return Array.isArray(value)
    ? [...new Set<string>(value.filter(key => lessonsByKey.has(key)))]
    : [];
}

function readLibrary(raw: string | null): Library {
  if (!raw) {
    return empty;
  }
  const saved = JSON.parse(raw);
  return {
    appearance:
      saved?.appearance === 'dark' || saved?.appearance === 'light'
        ? saved.appearance
        : 'system',
    bookmarks: validKeys(saved?.bookmarks),
    completed: validKeys(saved?.completed),
    lastLesson: lessonsByKey.get(saved?.lastLesson)?.lesson.key,
  };
}

function toggle(list: string[], key: string) {
  return list.includes(key)
    ? list.filter(item => item !== key)
    : [key, ...list];
}

export function LibraryProvider({children}: React.PropsWithChildren) {
  const system = useColorScheme();
  const [library, setLibrary] = useState<Library | null>(null);
  const [canSave, setCanSave] = useState(false);
  const loaded = useRef<Library | null>(null);
  const writes = useRef(Promise.resolve());

  useEffect(() => {
    let active = true;
    // On iOS the icon font is bundled by CocoaPods but needs registration.
    const icons = Icon.loadFont().catch(() => undefined);
    Promise.all([AsyncStorage.getItem(storageKey), icons])
      .then(([raw]) => {
        if (!active) {
          return;
        }
        try {
          loaded.current = readLibrary(raw);
        } catch {
          loaded.current = empty;
        }
        setLibrary(loaded.current);
        setCanSave(true);
      })
      .catch(() => {
        if (active) {
          setLibrary(empty);
          Alert.alert(
            'Library unavailable',
            'You can study offline. Changes in this session will not be saved.',
          );
        }
      });
    return () => {
      active = false;
    };
  }, []);

  // Do not overwrite existing progress while it loads. Queue writes in tap order.
  useEffect(() => {
    if (!canSave || !library || library === loaded.current) {
      return;
    }
    writes.current = writes.current
      .then(() => AsyncStorage.setItem(storageKey, JSON.stringify(library)))
      .catch(() =>
        Alert.alert(
          'Could not save changes',
          'Your latest changes may be lost when you close BrainBuilder.',
        ),
      );
  }, [library, canSave]);

  const rememberLesson = useCallback((key: string) => {
    setLibrary(current =>
      current && current.lastLesson !== key
        ? {...current, lastLesson: key}
        : current,
    );
  }, []);

  if (!library) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={light.primary} />
      </View>
    );
  }
  const dark =
    library.appearance === 'system'
      ? system === 'dark'
      : library.appearance === 'dark';
  return (
    <Context.Provider
      value={{
        ...library,
        dark,
        colors: dark ? night : light,
        rememberLesson,
        setAppearance: appearance =>
          setLibrary(current => current && {...current, appearance}),
        toggleBookmark: key =>
          setLibrary(
            current =>
              current && {
                ...current,
                bookmarks: toggle(current.bookmarks, key),
              },
          ),
        toggleComplete: key =>
          setLibrary(
            current =>
              current && {
                ...current,
                completed: toggle(current.completed, key),
              },
          ),
      }}>
      {children}
    </Context.Provider>
  );
}

export function useLibrary() {
  const value = useContext(Context);
  if (!value) {
    throw Error('Missing LibraryProvider');
  }
  return value;
}

const styles = StyleSheet.create({
  loading: {flex: 1, justifyContent: 'center'},
});
