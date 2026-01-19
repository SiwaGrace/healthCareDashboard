import React, { useEffect, useState } from "react";
import profileImage from "../../assets/img/Layer 2.png";

import scheduleIcon from "../../assets/logo&icon/calendar_today_FILL0_wght300_GRAD0_opsz24.svg";
import genderIcon from "../../assets/logo&icon/FemaleIcon.svg";
import contactIcon from "../../assets/logo&icon/PhoneIcon.svg";
import insuranceIcon from "../../assets/logo&icon/InsuranceIcon.svg";

const RightSideup = () => {
  const [patientDetails, setpatientDetails] = useState(null);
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
        console.log(data);

        // Find Jessica Taylor
        const jessica = data.find(
          (patient) => patient.name === "Jessica Taylor"
        );

        setpatientDetails(jessica);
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

  if (!patientDetails) {
    return <div>No patient data found.</div>;
  }

  return (
    <div className="bg-white h-[600px] w-full p-2 py-10 rounded-lg flex flex-col justify-between">
      <div className="flex flex-col items-center">
        <img
          src={profileImage}
          alt="Profile"
          className="w-24 h-24 rounded-full object-cover mb-4"
        />
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          {patientDetails.name}
        </h2>
      </div>

      {/* Details */}
      <div className="space-y-4 flex-1 flex flex-col justify-center items-center md:items-start">
        <div className="flex items-center">
          <img src={scheduleIcon} alt="DOB Icon" className="w-5 h-5 mr-3" />
          <div>
            <p className="text-sm text-gray-500">Date of Birth</p>
            <p className="text-gray-700">{patientDetails.date_of_birth}</p>
          </div>
        </div>

        <div className="flex items-center">
          <img src={genderIcon} alt="Gender Icon" className="w-5 h-5 mr-3" />
          <div>
            <p className="text-sm text-gray-500">Gender</p>
            <p className="text-gray-700">{patientDetails.gender}</p>
          </div>
        </div>

        <div className="flex items-center">
          <img src={contactIcon} alt="Contact Icon" className="w-5 h-5 mr-3" />
          <div>
            <p className="text-sm text-gray-500">Contact Info</p>
            <p className="text-gray-700">{patientDetails.phone_number}</p>
          </div>
        </div>

        <div className="flex items-center">
          <img
            src={contactIcon}
            alt="Emergency Contact Icon"
            className="w-5 h-5 mr-3"
          />
          <div>
            <p className="text-sm text-gray-500">Emergency Contacts</p>
            <p className="text-gray-700">{patientDetails.emergency_contact}</p>
          </div>
        </div>

        <div className="flex items-center">
          <img
            src={insuranceIcon}
            alt="Insurance Icon"
            className="w-5 h-5 mr-3"
          />
          <div>
            <p className="text-sm text-gray-500">Insurance Provider</p>
            <p className="text-gray-700">{patientDetails.insurance_type}</p>
          </div>
        </div>
      </div>

      {/* Show All Information Button */}
      <div className=" flex flex-col items-center">
        <button className="mt-6 bg-teal-500 text-white font-semibold py-2 px-4 rounded-full hover:bg-teal-600 transition">
          Show All Information
        </button>
      </div>
    </div>
  );
};

export default RightSideup;
