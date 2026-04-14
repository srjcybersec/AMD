import { useEffect, useMemo, useState } from "react";
import { GlassCard } from "../components/common/GlassCard.jsx";
import { PageHeader } from "../components/common/PageHeader.jsx";
import { useAuth } from "../hooks/useAuth.js";
import {
  createMealLog,
  deleteMealLog,
  getMealLogsByDate,
  updateMealLog,
} from "../services/firestoreService.js";
import { getMealSwap } from "../services/gemini.js";
import { sanitizeInput } from "../utils/sanitize.js";

const today = new Date().toISOString().slice(0, 10);

export default function LogPage() {
  const { user } = useAuth();
  const [date, setDate] = useState(today);
  const [mealName, setMealName] = useState("");
  const [calories, setCalories] = useState("");
  const [logs, setLogs] = useState([]);
  const [swapSuggestion, setSwapSuggestion] = useState("");

  const totalCalories = useMemo(
    () => logs.reduce((acc, item) => acc + Number(item.calories || 0), 0),
    [logs]
  );

  useEffect(() => {
    if (!user) return;
    getMealLogsByDate(user.uid, date).then(setLogs);
  }, [date, user]);

  const refreshLogs = async () => {
    if (!user) return;
    const nextLogs = await getMealLogsByDate(user.uid, date);
    setLogs(nextLogs);
  };

  const addMeal = async () => {
    if (!user || !mealName) return;
    await createMealLog(user.uid, {
      date,
      mealName: sanitizeInput(mealName),
      calories: Number(calories) || 0,
    });
    setMealName("");
    setCalories("");
    await refreshLogs();
  };

  const removeMeal = async (id) => {
    if (!user) return;
    await deleteMealLog(user.uid, id);
    await refreshLogs();
  };

  const renameMeal = async (entry) => {
    if (!user) return;
    const next = window.prompt("Rename meal:", entry.mealName);
    if (!next) return;
    await updateMealLog(user.uid, entry.id, { mealName: sanitizeInput(next) });
    await refreshLogs();
  };

  const requestSwap = async () => {
    if (!mealName) return;
    const suggestion = await getMealSwap(mealName);
    setSwapSuggestion(suggestion);
  };

  return (
    <div>
      <PageHeader title="Food Log" subtitle="Track meals, calories, and smart swaps." />
      <div className="grid gap-4 lg:grid-cols-3">
        <GlassCard title="Add Meal" className="lg:col-span-1">
          <label className="mb-2 block text-xs text-[#F5EDD6]/70">Date</label>
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className="mb-3 w-full rounded-lg border border-[#A8FF3E]/20 bg-[#0e221d] px-3 py-2"
          />
          <input
            value={mealName}
            onChange={(event) => setMealName(event.target.value)}
            placeholder="Meal name"
            className="mb-3 w-full rounded-lg border border-[#A8FF3E]/20 bg-[#0e221d] px-3 py-2"
          />
          <input
            value={calories}
            onChange={(event) => setCalories(event.target.value)}
            placeholder="Calories"
            type="number"
            className="mb-3 w-full rounded-lg border border-[#A8FF3E]/20 bg-[#0e221d] px-3 py-2"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={addMeal}
              className="rounded-lg bg-[#A8FF3E] px-3 py-2 text-sm font-semibold text-[#0D1F1A]"
            >
              Save
            </button>
            <button
              type="button"
              onClick={requestSwap}
              className="rounded-lg border border-[#A8FF3E]/40 px-3 py-2 text-sm"
            >
              AI Swap
            </button>
          </div>
          {swapSuggestion && (
            <p className="mt-3 whitespace-pre-wrap text-xs text-[#F5EDD6]/80">
              {swapSuggestion}
            </p>
          )}
        </GlassCard>

        <GlassCard title={`Logs (${date})`} className="lg:col-span-2">
          <p className="mb-3 text-sm text-[#F5EDD6]/70">Total calories: {totalCalories}</p>
          <ul className="space-y-2">
            {logs.map((entry) => (
              <li
                key={entry.id}
                className="flex items-center justify-between rounded-lg border border-[#A8FF3E]/15 px-3 py-2 text-sm"
              >
                <button type="button" onClick={() => renameMeal(entry)} className="text-left">
                  {entry.mealName} - {entry.calories} kcal
                </button>
                <button type="button" onClick={() => removeMeal(entry.id)} className="text-red-300">
                  Delete
                </button>
              </li>
            ))}
            {logs.length === 0 && (
              <li className="text-sm text-[#F5EDD6]/70">No meals logged for this date.</li>
            )}
          </ul>
        </GlassCard>
      </div>
    </div>
  );
}
