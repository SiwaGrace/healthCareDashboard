import React, { useEffect, useState } from "react";
import searchIcon from "../assets/logo&icon/search_FILL0_wght300_GRAD0_opsz24.svg";
import menuHorIcon from "../assets/logo&icon/more_horiz_FILL0_wght300_GRAD0_opsz24.svg";
import picture from "../assets/img/Layer 3.png";

const LeftSide = () => {
  const [patientsData, setPatientsData] = useState([]);
  const [loading, setLoading] = useState(true);

  let username = "coalition";
  let password = "skills-test";
  let auth = btoa(`${username}:${password}`);

  useEffect(() => {
    const fetchPatients = async () => {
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

        if (!response.ok) {
          throw new Error(
            "Unauthorized access. Please check your credentials."
          );
        }

        const data = await response.json();
        setPatientsData(data);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch patient data:", error);
        setLoading(false);
      }
    };

    fetchPatients();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!patientsData || patientsData.length === 0) {
    return <div>No patient data found.</div>;
  }

  return (
    // if h-full? no gap-5 to patients div
    <div className="bg-white h-[820px] w-full p-4 rounded-lg flex flex-col">
      {" "}
      <div className="flex justify-between items-center h-[8%]">
        <h2
          className="text-[var(--unnamed-color-072635)] mb-4 flex justify-center"
          style={{
            fontWeight: "var(--unnamed-font-weight-800)",
            fontSize: "var(--unnamed-font-size-24)",
            lineHeight: "var(--unnamed-line-spacing-33)",
          }}
        >
          Patients
        </h2>
        <img src={searchIcon} alt="menuHorIcon" />
      </div>
      {/* patients */}
      <div className="flex flex-col  flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-transparent gap-5">
        {patientsData.map((patient) => (
          <div key={patient.id} className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img
                src={patient.profile_picture || picture}
                alt={patient.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h3 className="font-bold text-[var(--unnamed-color-072635)]">
                  {patient.name}
                </h3>
                <p className="text-[var(--unnamed-color-707070)] text-sm">
                  {patient.gender},{patient.age}{" "}
                </p>
              </div>
            </div>

            <button>
              <img
                src={menuHorIcon}
                alt="More options"
                className="w-5 h-5 mr-4"
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeftSide;
