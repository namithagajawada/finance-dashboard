import { useApp } from "../context/AppContext";
import { darkTheme, lightTheme } from "../theme";

/**
 * Returns the active theme object (dark or light) based on app state.
 */
export function useTheme() {
  const { state } = useApp();
  return state.dark ? darkTheme : lightTheme;
}
