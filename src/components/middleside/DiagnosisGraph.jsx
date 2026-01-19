import React, { useEffect, useState } from "react";
import ArrowUp from "../../assets/logo&icon/ArrowUp.svg";
import ArrowDown from "../../assets/logo&icon/ArrowDown.svg";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const DiagnosisGraph = () => {
  const [patientHistory, setPatientHistory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [chartData, setChartData] = useState(null);

  const username = "coalition";
  const password = "skills-test";
  const auth = btoa(`${username}:${password}`);

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const response = await fetch(
          "https://fedskillstest.coalitiontechnologies.workers.dev",
          {
            method: "GET",
            headers: {
              Authorization: `Basic ${auth}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) throw new Error("Unauthorized access.");

        const data = await response.json();

        const jessica = data.find((p) => p.name === "Jessica Taylor");
        setPatientHistory(jessica);

        const labels = jessica.diagnosis_history.map(
          (entry) => `${entry.month.slice(0, 3)} ${entry.year}`
        );

        const systolic = jessica.diagnosis_history.map(
          (entry) => entry.blood_pressure.systolic.value
        );
        const diastolic = jessica.diagnosis_history.map(
          (entry) => entry.blood_pressure.diastolic.value
        );
        const latestEntry =
          jessica.diagnosis_history[jessica.diagnosis_history.length - 1];

        const dynamicChartData = {
          labels,
          datasets: [
            {
              label: "Systolic",
              data: systolic,
              borderColor: "#FF69B4",
              backgroundColor: "#FF69B4",
              fill: false,
              tension: 0.4,
            },
            {
              label: "Diastolic",
              data: diastolic,
              borderColor: "#4682B4",
              backgroundColor: "#4682B4",
              fill: false,
              tension: 0.4,
            },
          ],
        };

        setChartData(dynamicChartData);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch patient data:", error);
        setLoading(false);
      }
    };

    fetchPatient();
  }, []);

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Blood Pressure" },
    },
    scales: {
      y: {
        beginAtZero: false,
        min: 60,
        max: 180,
        ticks: { stepSize: 20 },
      },
    },
  };

  if (loading) return <div>Loading chart...</div>;
  if (!chartData) return <div>No chart data available.</div>;

  return (
    <div className="py-6 px-4 bg-[var(--unnamed-color-cbc8d4)] rounded-lg shadow-md flex flex-1">
      {/* Chart Container */}
      <div className="flex-1">
        <div className="flex justify-between items-center mb-1">
          <h2 className="text-lg font-bold">Diagnosis History</h2>
          <div className="flex items-center space-x-2">
            <span className="text-sm">Last 6 months</span>
            <span>▼</span>
          </div>
        </div>
        <Line data={chartData} options={options} />
      </div>

      {patientHistory && (
        <div className="flex flex-col justify-center ml-2">
          <div className="border-b border-[var(--unnamed-color-707070)] mb-2 pb-2">
            <div className="flex">
              <div
                className="w-4 h-4 rounded-full mr-2"
                style={{ backgroundColor: "#FF69B4" }}
              ></div>
              <p className="text-sm font-semibold">Systolic</p>
            </div>
            <div>
              <p className="text-lg font-bold">
                {
                  patientHistory.diagnosis_history.at(-1).blood_pressure
                    .systolic.value
                }
              </p>
              <div className="flex gap-1">
                <img src={ArrowUp} alt="ArrowDown" />
                <p className="text-xs text-gray-600">
                  {
                    patientHistory.diagnosis_history.at(-1).blood_pressure
                      .systolic.levels
                  }
                </p>
              </div>
            </div>
          </div>
          <div>
            <div className="flex items-center">
              <div
                className="w-4 h-4 rounded-full mr-2"
                style={{ backgroundColor: "#4682B4" }}
              ></div>
              <p className="text-sm font-semibold">Diastolic</p>
            </div>

            <div>
              <p className="text-lg font-bold">
                {
                  patientHistory.diagnosis_history.at(-1).blood_pressure
                    .diastolic.value
                }
              </p>
              <div className="flex gap-1">
                <img src={ArrowDown} alt="ArrowDown" />
                <p className="text-xs text-gray-600">
                  {
                    patientHistory.diagnosis_history.at(-1).blood_pressure
                      .diastolic.levels
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DiagnosisGraph;
