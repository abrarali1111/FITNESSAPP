import React from 'react';
import { StatusBar } from 'react-native';
import { FitnessProvider } from './src/context/FitnessContext';
import AppNavigator from './src/navigation/AppNavigator';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <FitnessProvider>
          <StatusBar barStyle="light-content" backgroundColor="#0F0F1A" />
          <AppNavigator />
        </FitnessProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
