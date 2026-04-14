import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GlassCard } from "../components/common/GlassCard.jsx";
import { APP_ROUTES } from "../constants/routes.js";
import { useAuth } from "../hooks/useAuth.js";
import { saveOnboardingData } from "../services/firestoreService.js";
import { sanitizeInput } from "../utils/sanitize.js";

const INITIAL_FORM = {
  fullName: "",
  age: "",
  sex: "male",
  weightKg: "",
  heightCm: "",
  goal: "maintain",
  allergies: "",
  routine: "",
};

export default function OnboardingPage() {
  const { user, signInGuest } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const progress = useMemo(() => Math.round((step / 3) * 100), [step]);

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validateStep = () => {
    if (step === 1 && (!form.fullName || !form.age || Number(form.age) < 14)) {
      return "Please provide a valid name and age.";
    }
    if (step === 2 && (!form.weightKg || !form.heightCm)) {
      return "Weight and height are required.";
    }
    return "";
  };

  const handleNext = () => {
    const validationError = validateStep();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");
    setStep((prev) => Math.min(3, prev + 1));
  };

  const handleBack = () => {
    setError("");
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const authUser = user ?? (await signInGuest()).user;
    setSaving(true);
    setError("");

    try {
      const payload = Object.fromEntries(
        Object.entries(form).map(([key, value]) => [key, sanitizeInput(value)])
      );
      await saveOnboardingData(authUser.uid, payload);
      navigate(APP_ROUTES.dashboard);
    } catch {
      setError("Unable to save onboarding details right now.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0D1F1A] p-4 text-[#F5EDD6]">
      <GlassCard className="w-full max-w-2xl">
        <h1 className="text-2xl font-semibold">Welcome to Forkcast</h1>
        <p className="mt-2 text-sm text-[#F5EDD6]/70">
          Personalized nutrition starts with a fast onboarding.
        </p>
        <div className="mt-5 h-2 rounded-full bg-[#A8FF3E]/10">
          <div
            className="h-2 rounded-full bg-[#A8FF3E]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          {step === 1 && (
            <>
              <Input label="Full name" name="fullName" value={form.fullName} onChange={onChange} />
              <Input label="Age" name="age" type="number" value={form.age} onChange={onChange} />
              <Select
                label="Sex"
                name="sex"
                value={form.sex}
                onChange={onChange}
                options={[
                  { label: "Male", value: "male" },
                  { label: "Female", value: "female" },
                ]}
              />
            </>
          )}

          {step === 2 && (
            <>
              <Input
                label="Weight (kg)"
                name="weightKg"
                type="number"
                value={form.weightKg}
                onChange={onChange}
              />
              <Input
                label="Height (cm)"
                name="heightCm"
                type="number"
                value={form.heightCm}
                onChange={onChange}
              />
              <Select
                label="Goal"
                name="goal"
                value={form.goal}
                onChange={onChange}
                options={[
                  { label: "Lose fat", value: "lose" },
                  { label: "Maintain", value: "maintain" },
                  { label: "Gain muscle", value: "gain" },
                ]}
              />
            </>
          )}

          {step === 3 && (
            <>
              <Input
                label="Allergies or restrictions"
                name="allergies"
                value={form.allergies}
                onChange={onChange}
              />
              <Input
                label="Current routine"
                name="routine"
                value={form.routine}
                onChange={onChange}
              />
            </>
          )}

          {error && <p className="text-sm text-red-300">{error}</p>}

          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={handleBack}
              disabled={step === 1}
              className="rounded-lg border border-[#A8FF3E]/40 px-4 py-2 text-sm disabled:opacity-40"
            >
              Back
            </button>
            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                className="rounded-lg bg-[#A8FF3E] px-4 py-2 text-sm font-semibold text-[#0D1F1A]"
              >
                Continue
              </button>
            ) : (
              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-[#A8FF3E] px-4 py-2 text-sm font-semibold text-[#0D1F1A] disabled:opacity-50"
              >
                {saving ? "Saving..." : "Finish Setup"}
              </button>
            )}
          </div>
        </form>
      </GlassCard>
    </main>
  );
}

function Input({ label, ...props }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block text-[#F5EDD6]/80">{label}</span>
      <input
        {...props}
        required
        className="w-full rounded-lg border border-[#A8FF3E]/20 bg-[#0e221d] px-3 py-2 outline-none focus:border-[#A8FF3E]"
      />
    </label>
  );
}

function Select({ label, options, ...props }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block text-[#F5EDD6]/80">{label}</span>
      <select
        {...props}
        className="w-full rounded-lg border border-[#A8FF3E]/20 bg-[#0e221d] px-3 py-2 outline-none focus:border-[#A8FF3E]"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}
