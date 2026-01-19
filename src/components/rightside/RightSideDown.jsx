import React, { useEffect, useState } from "react";
import downloadIcon from "../../assets/logo&icon/download_FILL0_wght300_GRAD0_opsz24 (1).svg";

const RightSideDown = () => {
  const [patientResults, setpatientResults] = useState(null);
  const [loading, setLoading] = useState(true);

  let username = "coalition";
  let password = "skills-test";
  let auth = btoa(`${username}:${password}`);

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

        if (!response.ok) {
          throw new Error("Unauthorized access. Please check your API key.");
        }

        const data = await response.json();

        // Find Jessica Taylor
        const jessica = data.find(
          (patient) => patient.name === "Jessica Taylor"
        );

        setpatientResults(jessica);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch patient data:", error);
        setLoading(false);
      }
    };

    fetchPatient();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!patientResults) {
    return <div>No patient data found.</div>;
  }

  return (
    <div className="bg-white h-[205px] w-full p-2 rounded-lg flex flex-col">
      {" "}
      <div className="flex justify-between items-center h-[10%] my-3 ">
        <h2
          className=" text-[var(--unnamed-color-072635)] py-5 flex font-bold"
          style={{
            fontSize: "var(--unnamed-font-size-24)",
            fontStyle: "var(--unnamed-font-style-normal)",
          }}
        >
          Lab Results
        </h2>
      </div>
      {/* labresults */}
      <div className="space-y-4 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent pr-4 flex-1 flex flex-col gap-2">
        {patientResults.lab_results.map((results) => (
          <div className="flex items-center justify-between ">
            <div className="flex items-center space-x-4">
              <p className="font-[var(--unnamed-font-weight-bold)]">
                {results}
              </p>
            </div>
            <button>
              <img src={downloadIcon} alt="More options" className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RightSideDown;
