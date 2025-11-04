/**
 * @format
 */

// No longer needed - using pure JavaScript UUID generator
import { AppRegistry } from 'react-native';
import AppWithErrorBoundary from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => AppWithErrorBoundary);
