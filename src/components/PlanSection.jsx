import { useState } from "react";
import MetricCard from "./MetricCard";

export default function PlanSection() {
  const [weight, setWeight] =
    useState(55);

  const [maintenance, setMaintenance] =
    useState(2200);

  const surplus = 400;

  const totalCalories =
    maintenance + surplus;

  const protein = Math.round(
    weight * 2.2
  );

  const fat = Math.round(
    (totalCalories * 0.25) / 9
  );

  const carbs = Math.round(
    (totalCalories -
      protein * 4 -
      fat * 9) /
      4
  );

  return (
    <>
      <div className="card">
        <p className="section-label">
          Nutrition Calculator
        </p>

        <div className="form-grid">
          <div className="form-group">
            <label>Body Weight</label>

            <input
              type="number"
              value={weight}
              onChange={(e) =>
                setWeight(
                  Number(e.target.value)
                )
              }
            />
          </div>

          <div className="form-group">
            <label>
              Maintenance Calories
            </label>

            <input
              type="number"
              value={maintenance}
              onChange={(e) =>
                setMaintenance(
                  Number(e.target.value)
                )
              }
            />
          </div>
        </div>
      </div>

      <div className="metric-grid">
        <MetricCard
          label="Calories"
          value={totalCalories}
          sub="kcal/day"
        />

        <MetricCard
          label="Protein"
          value={`${protein}g`}
        />

        <MetricCard
          label="Carbs"
          value={`${carbs}g`}
        />

        <MetricCard
          label="Fat"
          value={`${fat}g`}
        />
      </div>
    </>
  );
}