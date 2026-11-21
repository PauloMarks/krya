import { describe, expect, test } from "bun:test";
import { calculateMetricStats, metricTrend, sliceWindow } from "./progress-metric-card";
import { formatCompact } from "./metric-chart";

const values = [100, 115, 120, 110, 178, 180, 205, 185, 180, 183, 185, 185, 166, 181, 168, 195, 188, 162, 166];
const points = values.map((value, i) => ({ value, date: String(i) }));

describe("metric rules from the supplied demo", () => {
  test("total and full-period change come from the series", () => {
    expect(calculateMetricStats(points)).toEqual({ sum: 3152, net: 66, pct: 66, step: 4, peak: 205, low: 100, avg: 3152 / 19 });
  });
  test("7-day sample window uses the last four points", () => {
    const stats = calculateMetricStats(sliceWindow(points, 4));
    expect(stats.sum).toBe(711);
    expect(stats.pct).toBeCloseTo(-14.87179);
    expect(metricTrend(stats.pct, stats.net)).toBe("down");
  });
  test("14-day sample window uses seven points and stays neutral", () => {
    const stats = calculateMetricStats(sliceWindow(points, 7));
    expect(stats.sum).toBe(1226);
    expect(stats.pct).toBe(0);
    expect(metricTrend(stats.pct, stats.net)).toBe("flat");
  });
  test("only changes below 0.5 percent are neutral", () => {
    expect(metricTrend(0.49, 1)).toBe("flat");
    expect(metricTrend(0.5, 1)).toBe("up");
    expect(metricTrend(-0.5, -1)).toBe("down");
  });
  test("Brazilian compact values use comma decimal separators", () => {
    expect(formatCompact(3152)).toBe("3,15 mil");
    expect(formatCompact(1200000)).toBe("1,2 mi");
  });
  test("an omitted window keeps all points", () => {
    expect(sliceWindow(points)).toHaveLength(19);
  });
});