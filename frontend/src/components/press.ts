import type { ViewStyle } from 'react-native';

/** How far a chunky control drops when pressed — the height of its `shadow-press` ledge. */
export const LEDGE_DEPTH = 4;

/** Ledge under the control at rest; on press it drops onto the ledge and the ledge disappears. */
export const ledgeStyle = (pressed: boolean, shadowPress: string): ViewStyle =>
  pressed ? { transform: [{ translateY: LEDGE_DEPTH }] } : { boxShadow: shadowPress };
