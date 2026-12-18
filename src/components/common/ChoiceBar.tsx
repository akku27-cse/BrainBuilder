import React from 'react';
import {ScrollView, StyleSheet, Text, TouchableOpacity} from 'react-native';
import {useLibrary} from './Library';
import {ui} from './ui';

interface Props<T extends string> {
  options: readonly T[];
  selected: T;
  onSelect: (value: T) => void;
}

export default function ChoiceBar<T extends string>({
  options,
  selected,
  onSelect,
}: Props<T>) {
  const {colors} = useLibrary();
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      style={styles.bar}
      contentContainerStyle={styles.items}>
      {options.map(value => {
        const active = value === selected;
        return (
          <TouchableOpacity
            key={value}
            accessibilityRole="button"
            accessibilityState={{selected: active}}
            onPress={() => onSelect(value)}
            style={[
              styles.button,
              {
                borderColor: active ? colors.primary : colors.border,
                backgroundColor: active ? colors.tint : colors.surface,
              },
            ]}>
            <Text
              style={[
                ui.small,
                styles.label,
                {color: active ? colors.primary : colors.muted},
              ]}>
              {value}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  bar: {flexGrow: 0, flexShrink: 0},
  items: {gap: 6, paddingHorizontal: 18, paddingBottom: 12},
  button: {
    borderWidth: 1,
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: 14,
  },
  label: {fontWeight: '600'},
});
