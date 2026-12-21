export interface ScallopDividerProps {
  fill?: string;
  flip?: boolean;
  className?: string;
}

/**
 * Retained for API compatibility across secondary pages.
 * The Rottique 1-to-1 layout uses crisp flat transitions without scalloped SVG waves.
 */
export function ScallopDivider(_props: ScallopDividerProps) {
  return null;
}
