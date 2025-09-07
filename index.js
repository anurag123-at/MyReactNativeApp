import { AppRegistry } from 'react-native';
import StackNavigator from './app/navigation/StackNavigator';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => StackNavigator);
