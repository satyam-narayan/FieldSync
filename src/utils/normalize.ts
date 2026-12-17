import { PixelRatio } from 'react-native';
import { windowWidth } from '@/constants/device';

const BASE_WIDTH = 375;
const MAX_SCALE = 1.2;

export const normalize = (size: number) => {
  const scale = Math.min(windowWidth / BASE_WIDTH, MAX_SCALE);
  const newSize = size * scale;

  return PixelRatio.roundToNearestPixel(newSize);
};
