import React from "react";
import DiagnosisGraph from "./DiagnosisGraph";
import respiratoryRate from "../../assets/logo&icon/respiratory rate.svg";
import HeartBPM from "../../assets/logo&icon/HeartBPM.svg";
import temperature from "../../assets/logo&icon/temperature.svg";
import ArrowDown from "../../assets/logo&icon/ArrowDown.svg";

const healthStats = [
  {
    icon: respiratoryRate,
    alt: "Respiratory Rate",
    title: "RESPIRATORY RATE",
    value: "20 bpm",
    note: "Normal",
    bg: "bg-blue-50",
  },
  {
    icon: temperature,
    alt: "Temperature",
    title: "TEMPERATURE",
    value: "98.6°F",
    note: "Normal",
    bg: "bg-blue-50",
  },
  {
    icon: HeartBPM,
    alt: "Heart Rate",
    title: "HEART RATE",
    value: "78 bpm",
    note: (
      <span className="flex items-center gap-1">
        <img src={ArrowDown} alt="Arrow Down" />
        Lower than Average
      </span>
    ),
    bg: "bg-pink-50",
  },
];

const MiddleSideUp = () => {
  return (
    <section className="bg-white w-full p-2 flex flex-col gap-4 rounded-lg h-[550px]">
      <DiagnosisGraph />
      <div className="flex space-x-4">
        {healthStats.map((stat, index) => (
          <div
            key={index}
            className={`p-4 rounded-lg shadow-md flex-1 text-center ${stat.bg}`}
          >
            <div className="mb-2 flex justify-center">
              <img src={stat.icon} alt={stat.alt} className="" />
            </div>
            <h3 className="text-sm font-semibold text-gray-600">
              {stat.title}
            </h3>
            <p className="text-lg font-bold">{stat.value}</p>
            <p className="text-xs text-gray-500">{stat.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MiddleSideUp;
