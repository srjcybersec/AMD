import { useMemo, useState } from "react";
import { GlassCard } from "../components/common/GlassCard.jsx";
import { PageHeader } from "../components/common/PageHeader.jsx";
import {
  calculateBMI,
  calculateBMR,
  calculateDailyMacros,
} from "../utils/calculations.js";

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    age: 29,
    sex: "male",
    weightKg: 78,
    heightCm: 176,
    goal: "maintain",
  });

  const bmi = useMemo(
    () => calculateBMI(Number(profile.weightKg), Number(profile.heightCm)),
    [profile.heightCm, profile.weightKg]
  );
  const bmr = useMemo(() => calculateBMR(profile), [profile]);
  const macros = useMemo(
    () => calculateDailyMacros({ bmr, goal: profile.goal }),
    [bmr, profile.goal]
  );

  const onChange = (event) => {
    const { name, value } = event.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div>
      <PageHeader title="Profile" subtitle="Adjust baseline metrics and preferences." />
      <div className="grid gap-4 lg:grid-cols-2">
        <GlassCard title="Editable Preferences">
          <div className="grid gap-3 sm:grid-cols-2">
            <Input label="Age" name="age" value={profile.age} onChange={onChange} />
            <Input label="Weight (kg)" name="weightKg" value={profile.weightKg} onChange={onChange} />
            <Input label="Height (cm)" name="heightCm" value={profile.heightCm} onChange={onChange} />
            <label className="text-sm">
              <span className="mb-1 block text-[#F5EDD6]/70">Goal</span>
              <select
                name="goal"
                value={profile.goal}
                onChange={onChange}
                className="w-full rounded-lg border border-[#A8FF3E]/20 bg-[#0e221d] px-3 py-2"
              >
                <option value="lose">Lose fat</option>
                <option value="maintain">Maintain</option>
                <option value="gain">Gain muscle</option>
              </select>
            </label>
            <label className="text-sm">
              <span className="mb-1 block text-[#F5EDD6]/70">Sex</span>
              <select
                name="sex"
                value={profile.sex}
                onChange={onChange}
                className="w-full rounded-lg border border-[#A8FF3E]/20 bg-[#0e221d] px-3 py-2"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </label>
          </div>
        </GlassCard>

        <GlassCard title="Computed Nutrition Targets">
          <ul className="space-y-2 text-sm">
            <li>BMI: {bmi}</li>
            <li>BMR (Mifflin-St Jeor): {bmr} kcal/day</li>
            <li>Target Calories: {macros.targetCalories} kcal/day</li>
            <li>Protein: {macros.protein} g</li>
            <li>Carbs: {macros.carbs} g</li>
            <li>Fats: {macros.fats} g</li>
          </ul>
        </GlassCard>
      </div>
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <label className="text-sm">
      <span className="mb-1 block text-[#F5EDD6]/70">{label}</span>
      <input
        type="number"
        {...props}
        className="w-full rounded-lg border border-[#A8FF3E]/20 bg-[#0e221d] px-3 py-2"
      />
    </label>
  );
}
