import { useRef, useState } from "react";
import Webcam from "react-webcam";
import { GlassCard } from "../components/common/GlassCard.jsx";
import { PageHeader } from "../components/common/PageHeader.jsx";
import { useSessionCache } from "../hooks/useSessionCache.js";
import { searchOpenFoodFacts } from "../services/foodApi.js";
import { analyzeFoodImage } from "../services/gemini.js";
import { dataUrlToBase64 } from "../utils/image.js";

const webcamConfig = {
  width: 640,
  height: 360,
  screenshotFormat: "image/jpeg",
};

export default function ScanPage() {
  const webcamRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useSessionCache("forkcast.scan.result", null);
  const [fallbackItems, setFallbackItems] = useState([]);

  const captureAndAnalyze = async () => {
    const screenshot = webcamRef.current?.getScreenshot();
    if (!screenshot) return;

    setLoading(true);
    setFallbackItems([]);
    try {
      const aiText = await analyzeFoodImage(dataUrlToBase64(screenshot));
      setResult({ image: screenshot, aiText, generatedAt: Date.now() });
    } catch {
      const fallback = await searchOpenFoodFacts("healthy food");
      setFallbackItems(fallback.slice(0, 3));
      setResult({
        image: screenshot,
        aiText: "Vision model unavailable. Displaying Open Food Facts fallback.",
        generatedAt: Date.now(),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="AI Food Scanner"
        subtitle="Capture a meal image and receive instant nutrition guidance."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <GlassCard title="Live Camera">
          <Webcam ref={webcamRef} {...webcamConfig} className="w-full rounded-xl" />
          <button
            type="button"
            onClick={captureAndAnalyze}
            disabled={loading}
            className="mt-4 rounded-lg bg-[#A8FF3E] px-4 py-2 text-sm font-semibold text-[#0D1F1A] disabled:opacity-50"
          >
            {loading ? "Analyzing..." : "Capture & Analyze"}
          </button>
        </GlassCard>

        <GlassCard title="Analysis Output">
          {!result && <p className="text-sm text-[#F5EDD6]/70">No scan yet.</p>}
          {result && (
            <>
              <img src={result.image} alt="Captured meal" className="mb-3 rounded-lg" />
              <p className="whitespace-pre-wrap text-sm">{result.aiText}</p>
            </>
          )}

          {fallbackItems.length > 0 && (
            <ul className="mt-4 space-y-2 text-sm text-[#F5EDD6]/80">
              {fallbackItems.map((item) => (
                <li key={item.id ?? item.code}>
                  {item.product_name || "Unnamed product"} -{" "}
                  {item.nutriments?.["energy-kcal_100g"] ?? "N/A"} kcal/100g
                </li>
              ))}
            </ul>
          )}
        </GlassCard>
      </div>
    </div>
  );
}
