import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import MetricCard from "./MetricCard";
import ProgressRing from "./ProgressRing";

const DEFAULT_FORM = {
  start: 0,
  goal: 0,
  weeks: 0,
  current: 0,
};

export default function TrackerSection() {
  const [form, setForm] = useState(() => {
    const saved = localStorage.getItem("weightGoal");

    return saved
      ? JSON.parse(saved)
      : DEFAULT_FORM;
  });

  const [entries, setEntries] = useState(() => {
    const saved =
      localStorage.getItem("weightEntries");

    return saved
      ? JSON.parse(saved)
      : [];
  });

  const [logDate, setLogDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [logWt, setLogWt] = useState("");
  const [logNote, setLogNote] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "weightGoal",
      JSON.stringify(form)
    );
  }, [form]);

  useEffect(() => {
    localStorage.setItem(
      "weightEntries",
      JSON.stringify(entries)
    );
  }, [entries]);

  const update = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const total = form.goal - form.start;

  const gained =
    form.current - form.start;

  const progress =
    total > 0
      ? Math.min(
          100,
          Math.max(
            0,
            (gained / total) * 100
          )
        )
      : 0;

  const weeklyRate =
    total > 0 && form.weeks > 0
      ? (
          total / form.weeks
        ).toFixed(2)
      : "—";

  const dailySurplus =
    total > 0 && form.weeks > 0
      ? Math.round(
          ((total / form.weeks) *
            7700) /
            7
        )
      : "—";

  const weeksLeft =
    total > 0
      ? Math.max(
          0,
          Math.round(
            form.weeks -
              (gained / total) *
                form.weeks
          )
        )
      : "—";

  const addEntry = () => {
    const weight =
      parseFloat(logWt);

    if (
      !logDate ||
      isNaN(weight) ||
      weight <= 0
    )
      return;

    setEntries((prev) => [
      {
        id: Date.now(),
        date: logDate,
        weight,
        note: logNote.trim(),
      },
      ...prev,
    ]);

    setLogWt("");
    setLogNote("");
    toast.success(
  "Weigh-in added successfully!"
);
  };

  const deleteEntry = (id) => {
  setEntries((prev) =>
    prev.filter(
      (entry) => entry.id !== id
    )
  );

  toast.info(
    "Entry removed"
  );
};

  const clearData = () => {
    const confirmed =
      window.confirm(
        "Delete all progress data?"
      );

    if (!confirmed) return;

    localStorage.removeItem(
      "weightGoal"
    );

    localStorage.removeItem(
      "weightEntries"
    );

    setForm(DEFAULT_FORM);
    setEntries([]);
    toast.error(
  "All data cleared"
);
  };

  const exportCSV = () => {
    if (entries.length === 0) {
      alert("No data to export");
      return;
    }

    const headers = [
      "Date",
      "Weight",
      "Note",
    ];

    const rows = entries.map(
      (entry) => [
        entry.date,
        entry.weight,
        entry.note,
      ]
    );

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row.join(",")
      ),
    ].join("\n");

    const blob = new Blob(
      [csvContent],
      {
        type: "text/csv;charset=utf-8;",
      }
    );

    const url =
      window.URL.createObjectURL(
        blob
      );

    const link =
      document.createElement("a");

    link.href = url;
    link.download =
      "weight-history.csv";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    window.URL.revokeObjectURL(url);
    toast.success(
  "CSV exported successfully!"
);
  };

  const chartData = [...entries]
    .reverse()
    .map((entry) => ({
      date: entry.date.slice(5),
      weight: entry.weight,
    }));

  const fields = [
    ["Starting Weight", "start"],
    ["Goal Weight", "goal"],
    ["Target Weeks", "weeks"],
    ["Current Weight", "current"],
  ];

  return (
    <>
      <div
        className="card"
        style={{ marginBottom: 14 }}
      >
        <p className="section-label">
          Goal Settings
        </p>

        <div className="form-grid">
          {fields.map(
            ([label, key]) => (
              <div
                className="form-group"
                key={key}
              >
                <label>{label}</label>

                <input
                  type="number"
                  value={form[key]}
                  onChange={(e) =>
                    update(
                      key,
                      parseFloat(
                        e.target.value
                      )
                    )
                  }
                />
              </div>
            )
          )}
        </div>
      </div>

      <div className="metric-grid">
        <MetricCard
          label="To Gain"
          value={
            total > 0
              ? `${total.toFixed(
                  1
                )} kg`
              : "—"
          }
          sub="total"
        />

        <MetricCard
          label="Weekly Rate"
          value={
            weeklyRate !== "—"
              ? `${weeklyRate} kg`
              : "—"
          }
          sub="per week"
        />

        <MetricCard
          label="Daily Surplus"
          value={dailySurplus}
          sub="kcal/day"
        />

        <MetricCard
          label="Progress"
          value={`${Math.round(
            progress
          )}%`}
          sub="of goal"
        />
      </div>

      <div className="ring-row">
        <ProgressRing pct={progress} />

        <div className="ring-info">
          <h3>
            {gained >= 0 ? "+" : ""}
            {gained.toFixed(1)} kg
            gained of{" "}
            {total.toFixed(1)} kg
            goal
          </h3>

          <p>
            ~{weeksLeft} weeks
            remaining
          </p>
        </div>
      </div>

      {chartData.length >= 2 && (
        <div
          className="card"
          style={{
            marginBottom: 14,
          }}
        >
          <p className="chart-title">
            Weight History
          </p>

          <div className="chart-wrap">
            <ResponsiveContainer
              width="100%"
              height={220}
            >
              <LineChart
                data={chartData}
              >
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis
                  dataKey="date"
                />

                <YAxis />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="weight"
                  stroke="#378ADD"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      <div className="card">
        <p className="section-label">
          Log Weigh-In
        </p>

        <div className="log-input-row">
          <input
            type="date"
            value={logDate}
            onChange={(e) =>
              setLogDate(
                e.target.value
              )
            }
          />

          <input
            type="number"
            placeholder="Weight (kg)"
            value={logWt}
            onChange={(e) =>
              setLogWt(
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="Note"
            value={logNote}
            onChange={(e) =>
              setLogNote(
                e.target.value
              )
            }
          />

          <button
            className="btn-add"
            onClick={addEntry}
          >
            +
          </button>
        </div>

        {entries.length === 0 ? (
          <p className="log-empty">
            No entries yet.
          </p>
        ) : (
          entries.map((entry) => (
            <div
              key={entry.id}
              className="log-item"
            >
              <span className="log-date">
                {entry.date}
              </span>

              <span className="log-note">
                {entry.note || "—"}
              </span>

              <span className="log-wt">
                {entry.weight} kg
              </span>

              <button
                className="btn-remove"
                onClick={() =>
                  deleteEntry(
                    entry.id
                  )
                }
              >
                ×
              </button>
            </div>
          ))
        )}

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginTop: "18px",
          }}
        >
          <button
            className="reset-btn"
            onClick={exportCSV}
          >
            Export CSV
          </button>

          <button
            className="reset-btn"
            onClick={clearData}
          >
            Reset All Data
          </button>
        </div>
      </div>
    </>
  );
}