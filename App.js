// No longer needed - using pure JavaScript UUID generator
import React from 'react';
import { StatusBar, useColorScheme, View, Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import { BillProvider } from './src/context/BillContext';
import AppNavigator from './src/navigation/AppNavigator';
import { colors, typography, spacing } from './src/constants/theme';
// NativeWind v4 processes global.css automatically via Metro config - no import needed

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  console.log('App component rendering...'); // Debug log

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#1E40AF" />
      <BillProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </BillProvider>
      <Toast />
    </SafeAreaProvider>
  );
}

// Debug: Add error boundary
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          padding: spacing.xl,
          backgroundColor: colors.bgSecondary,
        }}>
          <Text style={{
            fontSize: typography.xl,
            fontWeight: typography.extrabold,
            marginBottom: spacing.md,
            color: colors.secondary,
          }}>
            Error: {this.state.error?.message || 'Unknown error'}
          </Text>
          <Text style={{
            fontSize: typography.sm,
            color: colors.textTertiary,
            textAlign: 'center',
            fontWeight: typography.medium,
          }}>
            {this.state.error?.stack}
          </Text>
        </View>
      );
    }
    return this.props.children;
  }
}

// Wrap App with ErrorBoundary
export default function AppWithErrorBoundary() {
  return (
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
}

