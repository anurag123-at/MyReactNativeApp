import { useColorScheme } from './useColorScheme';

const Colors = {
  light: { background: '#ffffff', text: '#000000', primary: '#007AFF' },
  dark: { background: '#000000', text: '#ffffff', primary: '#0A84FF' },
};

export function useThemeColor(props = {}, colorName = 'text') {
  const theme = useColorScheme() ?? 'light';
  const colorFromProps = props[theme];
  return colorFromProps ?? Colors[theme][colorName];
}
