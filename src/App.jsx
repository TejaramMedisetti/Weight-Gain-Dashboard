import { useState } from "react";
import TrackerSection from "./components/TrackerSection";
import PlanSection from "./components/PlanSection";
import MealsSection from "./components/MealsSection";
import logo from "./assets/logo.png";

const TABS = [
  { id: "tracker", label: "📈 Tracker" },
  { id: "plan", label: "🎯 Gain Plan" },
  { id: "meals", label: "🍽 Meal Ideas" },
];

export default function App() {
  const [tab, setTab] = useState("tracker");

  return (
    <div className="app-shell">
      <div className="app-header">
       <img
  src={logo}
  alt="Weight Gain Dashboard Logo"
  className="app-logo"
/>

        <div>
          <h1>Weight Gain Dashboard</h1>
          <p>
            Track your progress, calculate calories and build muscle smarter.
          </p>
        </div>
      </div>

      <div className="tab-bar">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={`tab-btn ${tab === t.id ? "active" : ""}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "tracker" && <TrackerSection />}
      {tab === "plan" && <PlanSection />}
      {tab === "meals" && <MealsSection />}
    </div>
  );
}