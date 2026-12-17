import React from 'react';
import {
  createDrawerNavigator,
  type DrawerContentComponentProps,
  type DrawerNavigationOptions,
} from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import CustomDrawer from '../CustomDrawer';
import HomeScreen from '../screens/HomeScreen';
import BookmarksScreen from '../screens/BookmarksScreen';
import DeveloperProfileScreen from '../screens/DeveloperProfileScreen';
import type {DrawerRoutes} from './useStudyNavigation';
import {useLibrary} from '../common/Library';

const Drawer = createDrawerNavigator<DrawerRoutes>();

function renderDrawer(props: DrawerContentComponentProps) {
  return <CustomDrawer {...props} />;
}

const icons: Record<keyof DrawerRoutes, DrawerNavigationOptions['drawerIcon']> =
  {
    Home: ({color, size}) => (
      <Icon color={color} size={size} name="view-grid-outline" />
    ),
    Bookmarks: ({color, size}) => (
      <Icon color={color} size={size} name="bookmark-multiple-outline" />
    ),
    'Developer Profile': ({color, size}) => (
      <Icon color={color} size={size} name="account-outline" />
    ),
  };

export default function AppNavigator() {
  const {colors} = useLibrary();
  return (
    <Drawer.Navigator
      drawerContent={renderDrawer}
      screenOptions={({route}) => ({
        headerShown: false,
        drawerActiveTintColor: colors.primary,
        drawerInactiveTintColor: colors.text,
        drawerActiveBackgroundColor: colors.tint,
        drawerIcon: icons[route.name],
      })}>
      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="Bookmarks" component={BookmarksScreen} />
      <Drawer.Screen
        name="Developer Profile"
        component={DeveloperProfileScreen}
      />
    </Drawer.Navigator>
  );
}
