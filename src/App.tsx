import 'react-native-gesture-handler';
import React from 'react';
import {StatusBar, StyleSheet} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {LibraryProvider, useLibrary} from './components/common/Library';
import type {DrawerRoutes} from './components/navigation/useStudyNavigation';
import {
  NavigationContainer,
  DarkTheme,
  DefaultTheme,
  type NavigatorScreenParams,
} from '@react-navigation/native';
import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import AppNavigator from './components/navigation/AppNavigator';
import CTutorialScreen from './components/C-Tutorial/CTutorialScreen';
import CTutorialContent from './components/C-Tutorial/CTutorialContent';
import CTopicDetail from './components/C-Tutorial/CTopicDetail';
import CInterview from './components/C-Tutorial/CInterview';
import CPracticeListScreen from './components/C-Tutorial/CPracticeListScreen';
import CPracticeDetailScreen from './components/C-Tutorial/CPracticeDetailScreen';
import CppTutorialScreen from './components/cpp/CppTutorialScreen';
import CppTutorialContent from './components/cpp/CppTutorialContent';
import CppContentDetail from './components/cpp/CppContentDetail';
import CppPracticeListScreen from './components/cpp/CppPracticeListScreen';
import CppPracticeDetailScreen from './components/cpp/CppPracticeDetailScreen';
import CppInterview from './components/cpp/CppInterview';
import CppStlOopScreen from './components/cpp/CppStlOopScreen';
// Java Tutorial
import JavaTutorialScreen from './components/Java-Tutorial/JavaTutorialScreen';
import JavaTutorialContent from './components/Java-Tutorial/JavaTutorialContent';
import JavaTopicDetail from './components/Java-Tutorial/JavaTopicDetail';
import JavaInterview from './components/Java-Tutorial/JavaInterview';
import JavaPracticeListScreen from './components/Java-Tutorial/JavaPracticeListScreen';
import JavaPracticeDetailScreen from './components/Java-Tutorial/JavaPracticeDetailScreen';
// Python Tutorial
import PythonTutorialScreen from './components/Python-Tutorial/PythonTutorialScreen';
import PythonTutorialContent from './components/Python-Tutorial/PythonTutorialContent';
import PythonTopicDetail from './components/Python-Tutorial/PythonTopicDetail';
import PythonInterview from './components/Python-Tutorial/PythonInterview';
import PythonPracticeListScreen from './components/Python-Tutorial/PythonPracticeListScreen';
import PythonPracticeDetailScreen from './components/Python-Tutorial/PythonPracticeDetailScreen';
// JavaScript Tutorial
import JavaScriptTutorialScreen from './components/JavaScript-Tutorial/JavaScriptTutorialScreen';
import JavaScriptTutorialContent from './components/JavaScript-Tutorial/JavaScriptTutorialContent';
import JavaScriptTopicDetail from './components/JavaScript-Tutorial/JavaScriptTopicDetail';
import JavaScriptInterview from './components/JavaScript-Tutorial/JavaScriptInterview';
import JavaScriptPracticeListScreen from './components/JavaScript-Tutorial/JavaScriptPracticeListScreen';
import JavaScriptPracticeDetailScreen from './components/JavaScript-Tutorial/JavaScriptPracticeDetailScreen';
// HTML Tutorial
import HTMLTutorialScreen from './components/HTML-Tutorial/HTMLTutorialScreen';
import HTMLTutorialContent from './components/HTML-Tutorial/HTMLTutorialContent';
import HTMLTopicDetail from './components/HTML-Tutorial/HTMLTopicDetail';
import HTMLInterview from './components/HTML-Tutorial/HTMLInterview';
import HTMLPracticeListScreen from './components/HTML-Tutorial/HTMLPracticeListScreen';
import HTMLPracticeDetailScreen from './components/HTML-Tutorial/HTMLPracticeDetailScreen';
// CSS Tutorial
import CSSTutorialScreen from './components/CSS-Tutorial/CSSTutorialScreen';
import CSSTutorialContent from './components/CSS-Tutorial/CSSTutorialContent';
import CSSTopicDetail from './components/CSS-Tutorial/CSSTopicDetail';
import CSSInterview from './components/CSS-Tutorial/CSSInterview';
import CSSPracticeListScreen from './components/CSS-Tutorial/CSSPracticeListScreen';
import CSSPracticeDetailScreen from './components/CSS-Tutorial/CSSPracticeDetailScreen';
// SQL Tutorial
import SQLTutorialScreen from './components/SQL-Tutorial/SQLTutorialScreen';
import SQLTutorialContent from './components/SQL-Tutorial/SQLTutorialContent';
import SQLTopicDetail from './components/SQL-Tutorial/SQLTopicDetail';
import SQLInterview from './components/SQL-Tutorial/SQLInterview';
import SQLPracticeListScreen from './components/SQL-Tutorial/SQLPracticeListScreen';
import SQLPracticeDetailScreen from './components/SQL-Tutorial/SQLPracticeDetailScreen';
// React JS Tutorial
import ReactJSTutorialScreen from './components/ReactJS-Tutorial/ReactJSTutorialScreen';
import ReactJSTutorialContent from './components/ReactJS-Tutorial/ReactJSTutorialContent';
import ReactJSTopicDetail from './components/ReactJS-Tutorial/ReactJSTopicDetail';
import ReactJSInterview from './components/ReactJS-Tutorial/ReactJSInterview';
import ReactJSPracticeListScreen from './components/ReactJS-Tutorial/ReactJSPracticeListScreen';
import ReactJSPracticeDetailScreen from './components/ReactJS-Tutorial/ReactJSPracticeDetailScreen';
// React Native Tutorial
import ReactNativeTutorialScreen from './components/ReactNative-Tutorial/ReactNativeTutorialScreen';
import ReactNativeTutorialContent from './components/ReactNative-Tutorial/ReactNativeTutorialContent';
import ReactNativeTopicDetail from './components/ReactNative-Tutorial/ReactNativeTopicDetail';
import ReactNativeInterview from './components/ReactNative-Tutorial/ReactNativeInterview';
import ReactNativePracticeListScreen from './components/ReactNative-Tutorial/ReactNativePracticeListScreen';
import ReactNativePracticeDetailScreen from './components/ReactNative-Tutorial/ReactNativePracticeDetailScreen';

// Define the type for your navigation stack parameters
export type RootStackParamList = {
  NotificationSplash: NavigatorScreenParams<DrawerRoutes> | undefined;
  CTutorial: undefined;
  CTutorialContent: undefined;
  CTopicDetail: {topic: string};
  CInterview: undefined;
  CPractice: undefined;
  CPracticeDetail: {problemId: number};
  CppTutorial: undefined;
  CppTutorialContent: undefined;
  CppContentDetail: {topic: string; stlOrOop?: boolean};
  CppPractice: undefined;
  CppPracticeDetail: {problemId: number};
  CppInterview: undefined;
  CppStlOop: undefined;
  // Java
  JavaTutorial: undefined;
  JavaTutorialContent: undefined;
  JavaTopicDetail: {topic: string};
  JavaInterview: undefined;
  JavaPractice: undefined;
  JavaPracticeDetail: {problemId: number};
  // Python
  PythonTutorial: undefined;
  PythonTutorialContent: undefined;
  PythonTopicDetail: {topic: string};
  PythonInterview: undefined;
  PythonPractice: undefined;
  PythonPracticeDetail: {problemId: number};
  // JavaScript
  JavaScriptTutorial: undefined;
  JavaScriptTutorialContent: undefined;
  JavaScriptTopicDetail: {topic: string};
  JavaScriptInterview: undefined;
  JavaScriptPractice: undefined;
  JavaScriptPracticeDetail: {problemId: number};
  // HTML
  HTMLTutorial: undefined;
  HTMLTutorialContent: undefined;
  HTMLTopicDetail: {topic: string};
  HTMLInterview: undefined;
  HTMLPractice: undefined;
  HTMLPracticeDetail: {problemId: number};
  // CSS
  CSSTutorial: undefined;
  CSSTutorialContent: undefined;
  CSSTopicDetail: {topic: string};
  CSSInterview: undefined;
  CSSPractice: undefined;
  CSSPracticeDetail: {problemId: number};
  // SQL
  SQLTutorial: undefined;
  SQLTutorialContent: undefined;
  SQLTopicDetail: {topic: string};
  SQLInterview: undefined;
  SQLPractice: undefined;
  SQLPracticeDetail: {problemId: number};
  // React JS
  ReactJSTutorial: undefined;
  ReactJSTutorialContent: undefined;
  ReactJSTopicDetail: {topic: string};
  ReactJSInterview: undefined;
  ReactJSPractice: undefined;
  ReactJSPracticeDetail: {problemId: number};
  // React Native
  ReactNativeTutorial: undefined;
  ReactNativeTutorialContent: undefined;
  ReactNativeTopicDetail: {topic: string};
  ReactNativeInterview: undefined;
  ReactNativePractice: undefined;
  ReactNativePracticeDetail: {problemId: number};
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function RootNavigator() {
  const {dark, colors} = useLibrary();
  const base = dark ? DarkTheme : DefaultTheme;
  const theme = {
    ...base,
    colors: {
      ...base.colors,
      background: colors.background,
      primary: colors.primary,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
    },
  };
  return (
    <NavigationContainer theme={theme}>
      <StatusBar
        barStyle={dark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      <Stack.Navigator
        initialRouteName="NotificationSplash"
        screenOptions={{headerShown: false}}>
        <Stack.Screen name="NotificationSplash" component={AppNavigator} />
        {/* C Tutorial */}
        <Stack.Screen name="CTutorial" component={CTutorialScreen} />
        <Stack.Screen name="CTutorialContent" component={CTutorialContent} />
        <Stack.Screen name="CTopicDetail" component={CTopicDetail} />
        <Stack.Screen name="CInterview" component={CInterview} />
        <Stack.Screen name="CPractice" component={CPracticeListScreen} />
        <Stack.Screen
          name="CPracticeDetail"
          component={CPracticeDetailScreen}
        />
        {/* C++ Tutorial */}
        <Stack.Screen name="CppTutorial" component={CppTutorialScreen} />
        <Stack.Screen
          name="CppTutorialContent"
          component={CppTutorialContent}
        />
        <Stack.Screen name="CppContentDetail" component={CppContentDetail} />
        <Stack.Screen name="CppPractice" component={CppPracticeListScreen} />
        <Stack.Screen
          name="CppPracticeDetail"
          component={CppPracticeDetailScreen}
        />
        <Stack.Screen name="CppInterview" component={CppInterview} />
        <Stack.Screen name="CppStlOop" component={CppStlOopScreen} />
        {/* Java Tutorial */}
        <Stack.Screen name="JavaTutorial" component={JavaTutorialScreen} />
        <Stack.Screen
          name="JavaTutorialContent"
          component={JavaTutorialContent}
        />
        <Stack.Screen name="JavaTopicDetail" component={JavaTopicDetail} />
        <Stack.Screen name="JavaInterview" component={JavaInterview} />
        <Stack.Screen name="JavaPractice" component={JavaPracticeListScreen} />
        <Stack.Screen
          name="JavaPracticeDetail"
          component={JavaPracticeDetailScreen}
        />
        {/* Python Tutorial */}
        <Stack.Screen name="PythonTutorial" component={PythonTutorialScreen} />
        <Stack.Screen
          name="PythonTutorialContent"
          component={PythonTutorialContent}
        />
        <Stack.Screen name="PythonTopicDetail" component={PythonTopicDetail} />
        <Stack.Screen name="PythonInterview" component={PythonInterview} />
        <Stack.Screen
          name="PythonPractice"
          component={PythonPracticeListScreen}
        />
        <Stack.Screen
          name="PythonPracticeDetail"
          component={PythonPracticeDetailScreen}
        />
        {/* JavaScript Tutorial */}
        <Stack.Screen
          name="JavaScriptTutorial"
          component={JavaScriptTutorialScreen}
        />
        <Stack.Screen
          name="JavaScriptTutorialContent"
          component={JavaScriptTutorialContent}
        />
        <Stack.Screen
          name="JavaScriptTopicDetail"
          component={JavaScriptTopicDetail}
        />
        <Stack.Screen
          name="JavaScriptInterview"
          component={JavaScriptInterview}
        />
        <Stack.Screen
          name="JavaScriptPractice"
          component={JavaScriptPracticeListScreen}
        />
        <Stack.Screen
          name="JavaScriptPracticeDetail"
          component={JavaScriptPracticeDetailScreen}
        />
        {/* HTML Tutorial */}
        <Stack.Screen name="HTMLTutorial" component={HTMLTutorialScreen} />
        <Stack.Screen
          name="HTMLTutorialContent"
          component={HTMLTutorialContent}
        />
        <Stack.Screen name="HTMLTopicDetail" component={HTMLTopicDetail} />
        <Stack.Screen name="HTMLInterview" component={HTMLInterview} />
        <Stack.Screen name="HTMLPractice" component={HTMLPracticeListScreen} />
        <Stack.Screen
          name="HTMLPracticeDetail"
          component={HTMLPracticeDetailScreen}
        />
        {/* CSS Tutorial */}
        <Stack.Screen name="CSSTutorial" component={CSSTutorialScreen} />
        <Stack.Screen
          name="CSSTutorialContent"
          component={CSSTutorialContent}
        />
        <Stack.Screen name="CSSTopicDetail" component={CSSTopicDetail} />
        <Stack.Screen name="CSSInterview" component={CSSInterview} />
        <Stack.Screen name="CSSPractice" component={CSSPracticeListScreen} />
        <Stack.Screen
          name="CSSPracticeDetail"
          component={CSSPracticeDetailScreen}
        />
        {/* SQL Tutorial */}
        <Stack.Screen name="SQLTutorial" component={SQLTutorialScreen} />
        <Stack.Screen
          name="SQLTutorialContent"
          component={SQLTutorialContent}
        />
        <Stack.Screen name="SQLTopicDetail" component={SQLTopicDetail} />
        <Stack.Screen name="SQLInterview" component={SQLInterview} />
        <Stack.Screen name="SQLPractice" component={SQLPracticeListScreen} />
        <Stack.Screen
          name="SQLPracticeDetail"
          component={SQLPracticeDetailScreen}
        />
        {/* React JS Tutorial */}
        <Stack.Screen
          name="ReactJSTutorial"
          component={ReactJSTutorialScreen}
        />
        <Stack.Screen
          name="ReactJSTutorialContent"
          component={ReactJSTutorialContent}
        />
        <Stack.Screen
          name="ReactJSTopicDetail"
          component={ReactJSTopicDetail}
        />
        <Stack.Screen name="ReactJSInterview" component={ReactJSInterview} />
        <Stack.Screen
          name="ReactJSPractice"
          component={ReactJSPracticeListScreen}
        />
        <Stack.Screen
          name="ReactJSPracticeDetail"
          component={ReactJSPracticeDetailScreen}
        />
        {/* React Native Tutorial */}
        <Stack.Screen
          name="ReactNativeTutorial"
          component={ReactNativeTutorialScreen}
        />
        <Stack.Screen
          name="ReactNativeTutorialContent"
          component={ReactNativeTutorialContent}
        />
        <Stack.Screen
          name="ReactNativeTopicDetail"
          component={ReactNativeTopicDetail}
        />
        <Stack.Screen
          name="ReactNativeInterview"
          component={ReactNativeInterview}
        />
        <Stack.Screen
          name="ReactNativePractice"
          component={ReactNativePracticeListScreen}
        />
        <Stack.Screen
          name="ReactNativePracticeDetail"
          component={ReactNativePracticeDetailScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <LibraryProvider>
          <RootNavigator />
        </LibraryProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export type CTutorialNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'CTutorial'
>;
const styles = StyleSheet.create({root: {flex: 1}});
