import { calculateHealthScore } from "./healthScore.js";

describe("calculateHealthScore", () => {
  test("returns bounded score between 0 and 100", () => {
    const score = calculateHealthScore({
      hydration: 10,
      sleepHours: 12,
      activeMinutes: 200,
      mealsLogged: 8,
    });

    expect(score).toBe(100);
  });

  test("calculates mixed profile score", () => {
    const score = calculateHealthScore({
      hydration: 6,
      sleepHours: 7,
      activeMinutes: 60,
      mealsLogged: 3,
    });

    expect(score).toBeGreaterThan(70);
    expect(score).toBeLessThanOrEqual(100);
  });
});
