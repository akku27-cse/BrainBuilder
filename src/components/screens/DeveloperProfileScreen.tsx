import React from 'react';
import {
  Alert,
  Image,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import type {DrawerScreenProps} from '@react-navigation/drawer';
import type {DrawerRoutes} from '../navigation/useStudyNavigation';
import {useLibrary} from '../common/Library';
import {IconButton, Page, ui} from '../common/ui';

const contact = [
  {
    label: 'Dakshin Narikelda, Purba Medinipur, West Bengal 721648',
    icon: 'map-marker-outline',
    url:
      (Platform.OS === 'ios' ? 'maps:' : 'geo:') + '0,0?q=22.250997,87.892777',
  },
  {label: '+91 8945007301', icon: 'phone-outline', url: 'tel:+918945007301'},
  {
    label: 'santujana1827@gmail.com',
    icon: 'email-outline',
    url: 'mailto:santujana1827@gmail.com',
  },
];

const social = [
  {label: 'GitHub', icon: 'github', url: 'https://github.com/akku27-cse'},
  {
    label: 'LinkedIn',
    icon: 'linkedin',
    url: 'https://www.linkedin.com/in/santu-jana-29a923257',
  },
  {
    label: 'YouTube',
    icon: 'youtube',
    url: 'https://www.youtube.com/channel/UCf78dGC6eVUVr3VaNpSY-rQ',
  },
  {
    label: 'Instagram',
    icon: 'instagram',
    url: 'https://www.instagram.com/ak_assh',
  },
  {
    label: 'Facebook',
    icon: 'facebook',
    url: 'https://www.facebook.com/profile.php?id=100044629248185',
  },
];

function openLink(url: string) {
  Linking.openURL(url).catch(() =>
    Alert.alert(
      'Unable to open link',
      'Check that a compatible app is installed.',
    ),
  );
}

export default function DeveloperProfileScreen({
  navigation,
}: DrawerScreenProps<DrawerRoutes, 'Developer Profile'>) {
  const {colors} = useLibrary();
  return (
    <Page
      title="Developer Profile"
      menu={navigation.openDrawer}
      action={
        <IconButton
          label="Go home"
          icon="home-outline"
          onPress={() => navigation.navigate('Home')}
        />
      }>
      <ScrollView contentContainerStyle={ui.reader}>
        <View style={[ui.section, styles.header]}>
          <Image
            source={require('../../assets/profileimage.png')}
            style={styles.avatar}
          />
          <Text style={[ui.heading, {color: colors.text}]}>Santu Jana</Text>
          <Text style={[ui.body, styles.center, {color: colors.muted}]}>
            BTech in Computer Science &amp; Engineering
          </Text>
        </View>
        {contact.map(item => (
          <TouchableOpacity
            accessibilityRole="link"
            key={item.label}
            onPress={() => openLink(item.url)}
            style={[
              ui.row,
              ui.card,
              {backgroundColor: colors.surface, borderColor: colors.border},
            ]}>
            <Icon name={item.icon} size={23} color={colors.primary} />
            <Text style={[ui.body, ui.flex, {color: colors.text}]}>
              {item.label}
            </Text>
            <Icon name="chevron-right" color={colors.muted} size={20} />
          </TouchableOpacity>
        ))}
        <Text style={[ui.title, {color: colors.text}]}>Connect with me</Text>
        <View style={[ui.row, styles.social]}>
          {social.map(item => (
            <IconButton
              key={item.label}
              label={item.label}
              icon={item.icon}
              onPress={() => openLink(item.url)}
            />
          ))}
        </View>
      </ScrollView>
    </Page>
  );
}

const styles = StyleSheet.create({
  avatar: {width: 112, height: 112, borderRadius: 56},
  header: {alignItems: 'center', paddingHorizontal: 12},
  center: {textAlign: 'center'},
  social: {justifyContent: 'space-between', flexWrap: 'wrap'},
});
