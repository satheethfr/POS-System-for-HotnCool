// No longer needed - using pure JavaScript UUID generator
import React from 'react';
import { StatusBar, useColorScheme, View, Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { BillProvider } from './src/context/BillContext';
import AppNavigator from './src/navigation/AppNavigator';
// NativeWind v4 processes global.css automatically via Metro config - no import needed

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  console.log('App component rendering...'); // Debug log

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <BillProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </BillProvider>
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
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#dc2626' }}>
            Error: {this.state.error?.message || 'Unknown error'}
          </Text>
          <Text style={{ fontSize: 14, color: '#6b7280', textAlign: 'center' }}>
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

