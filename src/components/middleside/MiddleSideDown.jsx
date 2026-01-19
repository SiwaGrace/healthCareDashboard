import React, { useEffect, useState } from "react";

const MiddleSideDown = () => {
  const [patientDiagnostics, setpatientDiagnostics] = useState(null);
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

        setpatientDiagnostics(jessica);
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

  if (!patientDiagnostics) {
    return <div>No patient data found.</div>;
  }
  return (
    <div className="bg-white h-[255px] w-full p-2 rounded-lg flex flex-col ">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        Diagnostic List
      </h2>
      <div className="overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-transparent flex-1">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-4 text-sm text-gray-600">
                Problem/Diagnosis
              </th>
              <th className="py-2 px-4 text-sm text-gray-600">Description</th>
              <th className="py-2 px-4 text-sm text-gray-600">Status</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 ">
            {patientDiagnostics.diagnostic_list.map((patientDiagnostic) => (
              <tr>
                <td className="py-3 px-4">{patientDiagnostic.name}</td>
                <td className="py-3 px-4">{patientDiagnostic.description}</td>
                <td className="py-3 px-4">{patientDiagnostic.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MiddleSideDown;
