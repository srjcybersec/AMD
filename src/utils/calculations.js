export function calculateBMI(weightKg, heightCm) {
  const heightM = heightCm / 100;
  return Number((weightKg / (heightM * heightM)).toFixed(2));
}

export function calculateBMR({ sex, weightKg, heightCm, age }) {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  return sex === "female" ? Math.round(base - 161) : Math.round(base + 5);
}

export function calculateDailyMacros({ bmr, goal = "maintain" }) {
  const multiplier = goal === "lose" ? 0.85 : goal === "gain" ? 1.15 : 1;
  const targetCalories = Math.round(bmr * multiplier);
  const protein = Math.round((targetCalories * 0.3) / 4);
  const carbs = Math.round((targetCalories * 0.4) / 4);
  const fats = Math.round((targetCalories * 0.3) / 9);

  return { targetCalories, protein, carbs, fats };
}
