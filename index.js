/**
 * @format
 */

import { AppRegistry, LogBox } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);

// Gorhom supplies web dependency arrays on native. Keep Metro diagnostics,
// but avoid a development banner covering the save button on every sheet.
if (__DEV__) {
  LogBox.ignoreLogs([
    '[Reanimated] Dependencies should only be used on the web and are always ignored on native.',
  ]);
}
