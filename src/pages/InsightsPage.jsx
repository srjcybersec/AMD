import { useEffect, useMemo, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { GlassCard } from "../components/common/GlassCard.jsx";
import { PageHeader } from "../components/common/PageHeader.jsx";
import { getInsights } from "../services/gemini.js";

const weeklyData = [
  { day: "Mon", glucose: 85, protein: 82 },
  { day: "Tue", glucose: 88, protein: 74 },
  { day: "Wed", glucose: 81, protein: 90 },
  { day: "Thu", glucose: 79, protein: 93 },
  { day: "Fri", glucose: 87, protein: 76 },
  { day: "Sat", glucose: 84, protein: 71 },
  { day: "Sun", glucose: 80, protein: 88 },
];

export default function InsightsPage() {
  const [insights, setInsights] = useState("Loading AI insights...");
  const chartData = useMemo(() => weeklyData, []);

  useEffect(() => {
    getInsights(chartData)
      .then(setInsights)
      .catch(() =>
        setInsights(
          "Consistent protein intake appears tied to more stable glucose. Keep recovery meals in the 90-minute post-training window."
        )
      );
  }, [chartData]);

  return (
    <div>
      <PageHeader
        title="Clinical Insights"
        subtitle="Aggregated behavioral data and biometric correlations."
      />
      <GlassCard title="Weekly Metabolic Velocity">
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid stroke="#1f3c33" />
              <XAxis dataKey="day" stroke="#F5EDD688" />
              <YAxis stroke="#F5EDD688" />
              <Tooltip />
              <Line type="monotone" dataKey="glucose" stroke="#A8FF3E" strokeWidth={3} />
              <Line type="monotone" dataKey="protein" stroke="#5ce1e6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
      <GlassCard title="AI Behavioral Insights" className="mt-4">
        <p className="whitespace-pre-wrap text-sm leading-6">{insights}</p>
      </GlassCard>
    </div>
  );
}
