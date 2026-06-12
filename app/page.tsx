"use client";

import { useState } from "react";

type Gender = "male" | "female";
type ActivityLevel = "sedentary" | "light" | "moderate" | "very" | "extra";

interface FormState {
  age: number;
  gender: Gender;
  height: number;
  weight: number;
  activity: ActivityLevel;
}

interface Results {
  bmr: number;
  tdee: number;
  lose: number;
  maintain: number;
  gain: number;
}

const activityMultipliers: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  very: 1.725,
  extra: 1.9,
};

const activityLabels: Record<ActivityLevel, string> = {
  sedentary: "Sedentary (little or no exercise)",
  light: "Lightly active (1–3 days/week)",
  moderate: "Moderate (3–5 days/week)",
  very: "Very active (6–7 days/week)",
  extra: "Extra active (physical job or intense training)",
};

function calcResults(form: FormState): Results {
  // Mifflin-St Jeor
  const bmr =
    form.gender === "male"
      ? 10 * form.weight + 6.25 * form.height - 5 * form.age + 5
      : 10 * form.weight + 6.25 * form.height - 5 * form.age - 161;
  const tdee = Math.round(bmr * activityMultipliers[form.activity]);
  return {
    bmr: Math.round(bmr),
    tdee,
    lose: Math.round(tdee * 0.8),
    maintain: tdee,
    gain: Math.round(tdee * 1.2),
  };
}

const articles = [
  {
    num: "01",
    title: "What are maintenance calories?",
    body: "Maintenance calories — also called your Total Daily Energy Expenditure (TDEE) — are the exact number of calories your body needs each day to keep your current weight perfectly stable. This number accounts for your basal metabolic rate (the energy your body burns just to stay alive), plus every calorie burned through physical movement, digestion, and daily activity. Understanding your maintenance calories is the foundation of any successful nutrition plan, whether your goal is fat loss, muscle gain, or simply sustaining a healthy lifestyle long term. Eating at maintenance means your body is in perfect energy balance: no weight is gained, no weight is lost.",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80",
  },
  {
    num: "02",
    title: "How is TDEE calculated?",
    body: "Your Total Daily Energy Expenditure (TDEE) is calculated in two steps. First, your Basal Metabolic Rate (BMR) is estimated using the Mifflin-St Jeor equation — the gold standard formula used by dietitians worldwide — which factors in your age, gender, height, and weight. BMR represents the calories your body burns at complete rest, just to power essential functions like breathing, circulation, and cell repair. Your BMR is then multiplied by an activity factor that reflects how much you move throughout the day, from sedentary desk work all the way up to intense daily training. The result is your TDEE: the total calories you burn in a full day.",
    formula: "TDEE = BMR × Activity Factor",
    img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80",
  },
  {
    num: "03",
    title: "Calories to lose weight",
    body: "Sustainable fat loss comes down to one core principle: consuming fewer calories than your body burns each day. A moderate calorie deficit of around 20% below your TDEE creates the ideal conditions for steady, healthy weight loss without sacrificing muscle mass or triggering extreme hunger. At this deficit, most people lose approximately 0.5 kg (1 lb) per week — a rate widely recommended by nutrition scientists as both safe and maintainable. Crash diets with severe calorie cuts may produce faster short-term results, but they typically lead to muscle loss, metabolic slowdown, nutritional deficiencies, and rebound weight gain. The smarter approach is a modest deficit combined with adequate protein and regular resistance training.",
    bullets: [
      "20% calorie deficit ≈ 0.5 kg (1 lb) of fat loss per week",
      "Preserve muscle mass with sufficient protein intake (1.6–2.2 g per kg of body weight)",
      "Avoid drops below 1,200 cal/day (women) or 1,500 cal/day (men)",
      "Combine deficit with strength training to maintain metabolic rate",
      "Re-evaluate your TDEE every 4–6 weeks as your weight changes",
    ],
    img: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=400&q=80",
  },
  {
    num: "04",
    title: "Calories to gain weight",
    body: "Building muscle and gaining healthy weight requires a sustained calorie surplus — eating more than your TDEE so your body has the raw materials needed for tissue growth and repair. A lean bulk targets a modest surplus of 10–20% above maintenance, which maximises muscle gain while minimising unwanted fat accumulation. Larger surpluses ('dirty bulking') add mass faster but come with significantly more fat gain, making the subsequent cut harder and longer. Prioritising high-quality whole foods, adequate protein, complex carbohydrates, and healthy fats ensures that the extra calories support real muscle growth rather than just expanding your waistline.",
    bullets: [
      "10–20% calorie surplus above TDEE for lean muscle gain",
      "Aim for 0.25–0.5 kg (0.5–1 lb) of weight gain per week",
      "Prioritise compound lifts: squats, deadlifts, bench press, rows",
      "Focus on protein, healthy fats & complex carbs for quality mass",
      "Track progress monthly and adjust calories if weight stalls",
    ],
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80",
  },
  {
    num: "05",
    title: "Activity levels explained",
    body: "Your activity multiplier is one of the most impactful variables in your calorie calculation — and also one of the most commonly misjudged. Most people significantly overestimate how active they are, which leads to inflated calorie targets and stalled progress. A sedentary person who sits at a desk all day but hits the gym three times per week is typically 'lightly active' at best, not 'moderately active.' Being honest about your true daily movement — not just your gym sessions but also your steps, standing time, and non-exercise activity — is critical for getting an accurate TDEE. When in doubt, start with the lower activity level and adjust upward based on real-world results over 2–4 weeks.",
    bullets: [
      "Sedentary (×1.2) — desk job, little to no structured exercise",
      "Lightly active (×1.375) — light exercise 1–3 days per week",
      "Moderately active (×1.55) — moderate exercise 3–5 days per week",
      "Very active (×1.725) — hard training 6–7 days per week",
      "Extra active (×1.9) — physical job plus intense daily training",
    ],
    img: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=400&q=80",
  },
  {
    num: "06",
    title: "Best foods for hitting your calorie goals",
    body: "Hitting your daily calorie target is only half the equation — the quality and macronutrient composition of those calories determines how your body uses them. For fat loss, high-volume, nutrient-dense foods like vegetables, lean proteins, and legumes keep you full on fewer calories. For muscle gain, calorie-dense whole foods like oats, nuts, avocados, eggs, and whole-milk dairy make it easier to hit a surplus without feeling stuffed. Regardless of your goal, prioritising minimally processed foods ensures you get adequate vitamins, minerals, and fibre alongside your calories — keeping energy levels high, hunger under control, and health markers in a good place.",
    bullets: [
      "Lean protein — chicken breast, salmon, eggs, Greek yoghurt, tofu",
      "Complex carbs — oats, brown rice, sweet potato, quinoa, lentils",
      "Healthy fats — avocado, olive oil, nuts, seeds, fatty fish",
      "Fruits & vegetables — high in fibre, micronutrients, and water content",
      "Hydration — even mild dehydration can suppress appetite and impair performance",
    ],
    img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=80",
  },
  {
    num: "07",
    title: "Why your calorie needs change over time",
    body: "Your maintenance calories are not a fixed number — they shift continuously as your body, lifestyle, and fitness level evolve. As you lose weight, your BMR decreases because there is less body mass to sustain, meaning you need fewer calories to maintain your new, lighter frame. Conversely, gaining muscle raises your resting metabolic rate since muscle tissue burns more calories at rest than fat tissue. Age is another key variable: metabolism typically slows by 1–2% per decade after age 30, partly due to natural muscle loss (sarcopenia). Seasonal changes, stress levels, sleep quality, and hormonal fluctuations can all nudge your daily calorie needs up or down. Recalculating your TDEE every 4–6 weeks — or whenever your weight changes by 3–5 kg — ensures your nutrition plan stays accurate and effective.",
    bullets: [
      "Recalculate TDEE every 4–6 weeks or after significant weight change",
      "Resistance training helps offset age-related metabolic slowdown",
      "Poor sleep raises hunger hormones and lowers total calorie burn",
      "Stress and hormonal changes can increase or suppress appetite",
      "Use real-world weight trends, not single weigh-ins, to assess accuracy",
    ],
    img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&q=80",
  },
];

export default function CalorieCalc() {
  const [form, setForm] = useState<FormState>({
    age: 25,
    gender: "male",
    height: 175,
    weight: 75,
    activity: "moderate",
  });
  const [results, setResults] = useState<Results | null>(null);
  const [calculated, setCalculated] = useState(false);

  const handleCalc = () => {
    setResults(calcResults(form));
    setCalculated(true);
  };

  const set = <K extends keyof FormState>(key: K, val: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: val }));

  return (
    <div className="min-h-screen bg-white font-sans">


      {/* ── HERO / CALCULATOR ── */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left: headline + form */}
        <div>
          <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-2">
            Maintenance Calorie Calculator
          </h1>
          <h2 className="text-5xl font-bold text-green-500 leading-tight mb-4">
            Estimate Your Daily Needs
          </h2>
          <p className="text-gray-500 mb-8">
            Calculate your maintenance calories using the Mifflin–St Jeor formula to support fat loss, muscle gain, or healthy weight maintenance.
          </p>

          <div className="flex flex-col gap-1 mb-8">
            {["Personalized calculations", "Science-backed formulas", "100% Free to use"].map(
              (f) => (
                <div key={f} className="flex items-center gap-2 text-gray-600 text-sm">
                  <span className="text-green-500">✔</span> {f}
                </div>
              )
            )}
          </div>

          {/* Form card */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-5">
              Your Details
            </p>

            {/* Age */}
            <div className="flex items-center justify-between mb-4">
              <label className="text-sm text-gray-600 w-28">Age</label>
              <div className="flex items-center gap-2 flex-1">
                <input
                  type="number"
                  value={form.age}
                  min={10}
                  max={100}
                  onChange={(e) => set("age", Number(e.target.value))}
                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm w-24 text-right focus:outline-none focus:border-green-400"
                />
                <span className="text-xs text-gray-400">years</span>
              </div>
            </div>

            {/* Gender */}
            <div className="flex items-center justify-between mb-4">
              <label className="text-sm text-gray-600 w-28">Gender</label>
              <div className="flex gap-2">
                {(["male", "female"] as Gender[]).map((g) => (
                  <button
                    key={g}
                    onClick={() => set("gender", g)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      form.gender === g
                        ? "bg-green-500 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {g.charAt(0).toUpperCase() + g.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Height */}
            <div className="flex items-center justify-between mb-4">
              <label className="text-sm text-gray-600 w-28">Height</label>
              <div className="flex items-center gap-2 flex-1">
                <input
                  type="number"
                  value={form.height}
                  min={100}
                  max={250}
                  onChange={(e) => set("height", Number(e.target.value))}
                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm w-24 text-right focus:outline-none focus:border-green-400"
                />
                <span className="text-xs text-gray-400">cm</span>
              </div>
            </div>

            {/* Weight */}
            <div className="flex items-center justify-between mb-4">
              <label className="text-sm text-gray-600 w-28">Weight</label>
              <div className="flex items-center gap-2 flex-1">
                <input
                  type="number"
                  value={form.weight}
                  min={30}
                  max={300}
                  onChange={(e) => set("weight", Number(e.target.value))}
                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm w-24 text-right focus:outline-none focus:border-green-400"
                />
                <span className="text-xs text-gray-400">kg</span>
              </div>
            </div>

            {/* Activity */}
            <div className="flex items-start justify-between mb-6 gap-4">
              <label className="text-sm text-gray-600 w-28 pt-2">Activity Level</label>
              <select
                value={form.activity}
                onChange={(e) => set("activity", e.target.value as ActivityLevel)}
                className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-400 bg-white text-gray-700"
              >
                {(Object.keys(activityLabels) as ActivityLevel[]).map((k) => (
                  <option key={k} value={k}>
                    {activityLabels[k]}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleCalc}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl py-3 text-sm transition-colors flex items-center justify-center gap-2"
            >
              Calculate Calories →
            </button>
            <p className="text-center text-xs text-gray-400 mt-3">
              🔒 Your data is private and will not be stored.
            </p>
          </div>
        </div>

        {/* Right: results */}
        <div>
          {!calculated ? (
            <div className="rounded-2xl p-6 min-h-[360px] flex flex-col items-center justify-center text-center">
              <img
                src="main.png"
                alt="Calorie calculator preview"
                className="w-full max-w-[500px] h-[260px] sm:h-[360px] lg:h-[500px] rounded-2xl object-cover mb-4"
              />
            </div>
          ) : results ? (
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
                Your Maintenance Calories
              </p>
              <div className="flex items-end gap-3 mb-1">
                <span className="text-6xl font-bold text-gray-900">
                  {results.maintain.toLocaleString()}
                </span>
                <span className="text-green-500 text-3xl mb-1">🔥</span>
              </div>
              <p className="text-gray-400 text-sm mb-6">calories per day</p>

              {/* 3-goal grid */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="text-center">
                  <p className="text-xs text-blue-500 font-semibold mb-1">Lose Weight</p>
                  <p className="text-2xl font-bold text-gray-800">
                    {results.lose.toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-400">cal/day</p>
                </div>
                <div className="text-center border-x border-gray-100">
                  <p className="text-xs text-green-500 font-semibold mb-1">Maintain Weight</p>
                  <p className="text-2xl font-bold text-gray-800">
                    {results.maintain.toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-400">cal/day</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-orange-500 font-semibold mb-1">Gain Weight</p>
                  <p className="text-2xl font-bold text-gray-800">
                    {results.gain.toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-400">cal/day</p>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-green-400">👤</span>
                    <span className="text-sm text-gray-600">BMR (Basal Metabolic Rate)</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-800">
                    {results.bmr.toLocaleString()} cal/day
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-green-400">⚡</span>
                    <span className="text-sm text-gray-600">TDEE (Total Daily Energy Expenditure)</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-800">
                    {results.tdee.toLocaleString()} cal/day
                  </span>
                </div>
              </div>

              <div className="mt-4 bg-green-50 rounded-xl px-4 py-3 text-xs text-green-700 flex items-center gap-2">
                <span>ℹ️</span>
                Results are estimates. Individual needs may vary.
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* ── ARTICLES ── */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Everything you need to know about calories
          </h2>
          <p className="text-gray-500 text-sm max-w-2xl">
            Science-backed guides to help you understand your calorie needs, make smarter food choices, and reach your health goals faster.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.map((a, i) => {
            const isLast = i === articles.length - 1 && articles.length % 2 !== 0;
            return (
              <div
                key={a.num}
                className={`border border-gray-100 rounded-2xl overflow-hidden bg-white hover:shadow-md transition-shadow ${isLast ? "md:col-span-2" : ""}`}
              >
                <div className="flex flex-col sm:flex-row gap-0">
                  <img
                    src={a.img}
                    alt={a.title}
                    className={`w-full object-cover flex-shrink-0 ${isLast ? "sm:w-64 max-h-56 sm:max-h-64" : "sm:w-36 max-h-48 sm:max-h-none"}`}
                  />
                  <div className="p-6 flex flex-col justify-center">
                    <span className="text-xs font-bold text-green-500 mb-2 block">{a.num}</span>
                    <h3 className="font-semibold text-gray-800 mb-3 text-base leading-snug">{a.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed mb-3">{a.body}</p>
                    {a.formula && (
                      <p className="text-sm font-semibold text-green-600 bg-green-50 rounded-lg px-4 py-2 inline-block self-start mb-2">
                        {a.formula}
                      </p>
                    )}
                    {a.bullets && (
                      <ul className="mt-1 flex flex-col gap-1.5">
                        {a.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-sm text-gray-500">
                            <span className="text-green-500 mt-0.5 flex-shrink-0">✔</span> {b}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

 

      {/* ── FOOTER ── */}
      <footer className="px-6 py-5 flex flex-col gap-3 text-center text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <div className="flex items-center justify-center gap-1 sm:justify-start">
          <span className="text-green-500">🔥</span> CalorieCalc
        </div>
        <p>Made with ❤️ for a healthier you</p>
        <p>© 2024 CalorieCalc. All rights reserved.</p>
      </footer>
    </div>
  );
}