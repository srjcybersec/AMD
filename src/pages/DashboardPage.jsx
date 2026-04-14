import { useEffect, useMemo, useState } from "react";
import { GlassCard } from "../components/common/GlassCard.jsx";
import { PageHeader } from "../components/common/PageHeader.jsx";
import { generateNudge } from "../services/gemini.js";
import { calculateHealthScore } from "../utils/healthScore.js";

const DAILY_STATS = {
  hydration: 7,
  sleepHours: 7.5,
  activeMinutes: 68,
  mealsLogged: 3,
};

const mealPlan = [
  { title: "Breakfast", value: "Protein oats + chia" },
  { title: "Lunch", value: "Quinoa bowl + salmon" },
  { title: "Dinner", value: "Stir-fry tofu + greens" },
];

export default function DashboardPage() {
  const [nudge, setNudge] = useState("Generating your AI nudge...");
  const [streak] = useState(12);

  const healthScore = useMemo(() => calculateHealthScore(DAILY_STATS), []);

  useEffect(() => {
    generateNudge({ goal: "maintain", stress: "moderate" }, mealPlan)
      .then(setNudge)
      .catch(() => setNudge("Hydrate early and keep your protein target consistent."));
  }, []);

  return (
    <div>
      <PageHeader
        title="Precision Metabolism Optimization"
        subtitle="AI-guided daily protocol using your biometrics and food behavior."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <GlassCard title="Daily Health Score">
          <div className="text-5xl font-bold text-[#A8FF3E]">{healthScore}</div>
          <p className="mt-1 text-sm text-[#F5EDD6]/70">+4.2% from yesterday</p>
        </GlassCard>
        <GlassCard title="Smart Nudge" className="lg:col-span-2">
          <p className="text-sm leading-6">{nudge}</p>
        </GlassCard>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {mealPlan.map((meal) => (
          <GlassCard key={meal.title} title={meal.title}>
            <p className="text-sm">{meal.value}</p>
          </GlassCard>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <GlassCard title="Streak Tracker">
          <p className="text-3xl font-semibold text-[#A8FF3E]">{streak} days</p>
          <p className="text-sm text-[#F5EDD6]/70">You have logged meals consistently.</p>
        </GlassCard>
        <GlassCard title="Behavioral Focus">
          <ul className="space-y-2 text-sm text-[#F5EDD6]/80">
            <li>High glycemic snacks are peaking around 6pm.</li>
            <li>Recovery meals are strongest post-workout windows.</li>
            <li>Improve hydration timing before lunch.</li>
          </ul>
        </GlassCard>
      </div>
    </div>
  );
}
