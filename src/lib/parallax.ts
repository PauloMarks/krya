/** Bounded, independent scene depths. Touch keeps scroll depth without cursor work. */
export const sceneDepths = ["atmosphere", "light", "showcase", "objects", "foreground"] as const;
export type SceneDepth = typeof sceneDepths[number];

const depths: Record<SceneDepth, { x: number; y: number }> = {
  atmosphere: { x: .25, y: 44 },
  light: { x: .6, y: -24 },
  showcase: { x: -.8, y: -38 },
  objects: { x: 1.3, y: -64 },
  foreground: { x: .15, y: -8 },
};

export function sceneOffsets(progress: number, pointer: number, touch = false, reduced = false) {
  const boundedProgress = Math.max(0, Math.min(1, progress));
  const boundedPointer = Math.max(-1, Math.min(1, pointer));
  const intensity = reduced ? 0 : touch ? .28 : 1;
  return sceneDepths.map(name => ({
    name,
    x: reduced || touch ? 0 : boundedPointer * depths[name].x * 12,
    y: boundedProgress * depths[name].y * intensity,
  }));
}