import {
  calculateBMI,
  calculateBMR,
  calculateDailyMacros,
} from "./calculations.js";

describe("nutrition calculations", () => {
  test("calculates BMI correctly", () => {
    expect(calculateBMI(78, 176)).toBeCloseTo(25.18, 2);
  });

  test("calculates Mifflin-St Jeor BMR", () => {
    expect(calculateBMR({ sex: "male", weightKg: 78, heightCm: 176, age: 29 })).toBe(
      1740
    );
  });

  test("returns macro targets from bmr", () => {
    const macros = calculateDailyMacros({ bmr: 1800, goal: "maintain" });
    expect(macros.targetCalories).toBe(1800);
    expect(macros.protein).toBe(135);
    expect(macros.carbs).toBe(180);
    expect(macros.fats).toBe(60);
  });
});
