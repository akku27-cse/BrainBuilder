import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  Share,
  TouchableOpacity,
} from 'react-native';
import {
  DrawerContentScrollView,
  DrawerItemList,
  DrawerContentComponentProps,
} from '@react-navigation/drawer';
import DeviceInfo from 'react-native-device-info';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useLibrary} from './common/Library';
import {ui} from './common/ui';

async function shareApp() {
  try {
    await Share.share({
      title: 'BrainBuilder',
      message:
        'Learn programming offline with BrainBuilder. https://github.com/akku27-cse/BrainBuilder',
    });
  } catch {
    Alert.alert('Unable to share', 'Please try again later.');
  }
}

export default function CustomDrawer(props: DrawerContentComponentProps) {
  const {colors, setAppearance, appearance} = useLibrary();
  return (
    <DrawerContentScrollView {...props}>
      <View style={[styles.brand, ui.row]}>
        <Icon name="brain" color={colors.primary} size={36} />
        <Text style={[ui.title, {color: colors.text}]}>BrainBuilder</Text>
      </View>
      <DrawerItemList {...props} />
      <TouchableOpacity
        style={[styles.share, ui.row]}
        accessibilityRole="button"
        onPress={shareApp}>
        <Icon name="share-variant-outline" color={colors.text} size={22} />
        <Text style={[ui.small, styles.shareText, {color: colors.text}]}>
          Share App
        </Text>
      </TouchableOpacity>
      <View style={[styles.settings, {borderColor: colors.border}]}>
        <Text style={[ui.eyebrow, {color: colors.muted}]}>Appearance</Text>
        <View style={[styles.choices, {backgroundColor: colors.background}]}>
          {(['system', 'light', 'dark'] as const).map(option => {
            const selected = option === appearance;
            return (
              <TouchableOpacity
                accessibilityRole="radio"
                accessibilityState={{checked: selected}}
                key={option}
                style={[
                  styles.choice,
                  selected && {backgroundColor: colors.tint},
                ]}
                onPress={() => setAppearance(option)}>
                <Text
                  style={[
                    styles.choiceLabel,
                    {color: selected ? colors.primary : colors.muted},
                  ]}>
                  {option}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <Text style={[ui.small, {color: colors.muted}]}>
          Version {DeviceInfo.getVersion()}
        </Text>
      </View>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  brand: {paddingHorizontal: 12, paddingVertical: 24},
  share: {paddingHorizontal: 16, minHeight: 54},
  shareText: {fontWeight: '600'},
  settings: {borderTopWidth: 1, paddingTop: 20, margin: 12, gap: 16},
  choices: {
    borderRadius: 12,
    padding: 3,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  choice: {
    minHeight: 44,
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 6,
    borderRadius: 10,
  },
  choiceLabel: {
    textAlign: 'center',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
});
