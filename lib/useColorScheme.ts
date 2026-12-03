import { useCallback } from 'react';
import { Uniwind, useUniwind } from 'uniwind';

// Goes through Uniwind rather than `Appearance` directly: react-native-web has
// no `Appearance.setColorScheme` (crashes the web build), and on web the OS
// scheme doesn't follow the in-app choice. On native, `Uniwind.setTheme` still
// calls `Appearance.setColorScheme` itself, so behaviour there is unchanged.
export function useColorScheme() {
  const { theme } = useUniwind();
  const colorScheme = theme === 'dark' ? 'dark' : 'light';
  const isDarkColorScheme = colorScheme === 'dark';

  const setColorScheme = useCallback((scheme: 'light' | 'dark' | 'system') => {
    Uniwind.setTheme(scheme);
  }, []);

  return { colorScheme, isDarkColorScheme, setColorScheme };
}
