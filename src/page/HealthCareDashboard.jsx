import React from "react";
import Header from "../components/Header";
import LeftSide from "../components/LeftSide";
import RightSideDown from "../components/rightside/RightSideDown";
import MiddleSideDown from "../components/middleside/MiddleSideDown";
import RightSideup from "../components/rightside/RightSideup";
import MiddleSideUp from "../components/middleside/MiddleSideUp";

const HealthCareDashboard = () => {
  return (
    <div className="bg-blue-300 p-4 flex flex-col gap-5 min-h-screen">
      {/* header */}
      <Header />
      <div className="md:grid space-y-9 md:space-y-0 md:grid-cols-12 md:gap-4">
        {/* left */}{" "}
        <div className="col-span-3 rounded-lg flex flex-col">
          <LeftSide />
        </div>
        {/* middle */}
        <section className="col-span-6 rounded-lg flex flex-col gap-4">
          <MiddleSideUp />
          <MiddleSideDown />
        </section>
        {/* right */}
        <section className=" col-span-3 rounded-lg  flex flex-col gap-4 h-full">
          <RightSideup />
          <RightSideDown />
        </section>
      </div>
    </div>
  );
};

export default HealthCareDashboard;
