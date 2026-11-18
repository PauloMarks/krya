import { describe, expect, test } from "bun:test";
import { sceneOffsets } from "./parallax";

describe("cinematic scene motion", () => {
  test("five planes move at independent depths", () => {
    const planes = sceneOffsets(1, 1);
    expect(planes).toHaveLength(5);
    expect(planes.map(plane => plane.y)).toEqual([44, -24, -38, -64, -8]);
    expect(new Set(planes.map(plane => plane.x)).size).toBe(5);
  });
  test("touch retains bounded scroll depth and no cursor movement", () => {
    const planes = sceneOffsets(1, 1, true);
    expect(planes.every(plane => plane.x === 0)).toBe(true);
    expect(planes[3]?.y).toBeCloseTo(-17.92);
  });
  test("reduced motion leaves all planes stationary", () => {
    expect(sceneOffsets(1, 1, false, true).every(plane => plane.x === 0 && plane.y === 0)).toBe(true);
  });
  test("out of range scroll and cursor input cannot exceed scene limits", () => {
    expect(sceneOffsets(40, 40)).toEqual(sceneOffsets(1, 1));
    expect(sceneOffsets(-10, -10)).toEqual(sceneOffsets(0, -1));
  });
});