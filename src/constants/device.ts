import { Dimensions, Platform } from 'react-native';

export const windowWidth = Dimensions.get('window').width;

export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';
