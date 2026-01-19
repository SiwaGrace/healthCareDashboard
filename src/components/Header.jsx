import React from "react";
import logoImg from "../assets/logo&icon/TestLogo.svg";
import avatarImg from "../assets/img/senior-woman-doctor-and-portrait-smile-for-health-2023-11-27-05-18-16-utc@2x.png";
import settingsIcon from "../assets/logo&icon/settings_FILL0_wght300_GRAD0_opsz24.svg";
import moreVertIcon from "../assets/logo&icon/more_vert_FILL0_wght300_GRAD0_opsz24.svg";
import overviewIcon from "../assets/logo&icon/home_FILL0_wght300_GRAD0_opsz24.svg";
import patientsIcon from "../assets/logo&icon/group_FILL0_wght300_GRAD0_opsz24.svg";
import scheduleIcon from "../assets/logo&icon/calendar_today_FILL0_wght300_GRAD0_opsz24.svg";
import messageIcon from "../assets/logo&icon/chat_bubble_FILL0_wght300_GRAD0_opsz24.svg";
import transactionsIcon from "../assets/logo&icon/credit_card_FILL0_wght300_GRAD0_opsz24.svg";

const Header = () => {
  const navItems = [
    { label: "Overview", icon: overviewIcon },
    { label: "Patients", icon: patientsIcon },
    { label: "Schedule", icon: scheduleIcon },
    { label: "Message", icon: messageIcon },
    { label: "Transactions", icon: transactionsIcon },
  ];

  return (
    <div className="bg-white rounded-xl md:rounded-4xl py-1 md:py-3 px-4 flex flex-col gap-4 md:flex-row justify-between items-center">
      {/* logo */}
      <div className="flex items-center space-x-2">
        <img src={logoImg} alt="Tech.Care logo" className="h-8 w-auto" />
      </div>
      {/* nav */}
      <nav className="flex items-center space-x-6">
        {navItems.map(({ label, icon }) => (
          <button
            key={label}
            className={
              label === "Patients"
                ? "flex items-center space-x-2 px-4 py-2 rounded-full font-bold bg-[var(--activestate_bg_1)]"
                : "flex items-center space-x-2 font-[var(--unnamed-font-weight-bold)] leading-[var(--unnamed-line-spacing-19)] tracking-normal text-[var(--unnamed-color-072635)] opacity-100"
            }
          >
            <img src={icon} alt={`${label} icon`} className="h-4 w-4" />
            <span>{label}</span>
          </button>
        ))}
      </nav>
      {/* profil */}
      <div className="flex items-center space-x-4">
        <img
          src={avatarImg}
          alt="Dr. Jose Simmons"
          className="h-10 w-10 rounded-full object-cover"
        />
        <div className="text-right">
          <p className="text-[var(--unnamed-color-072635)] font-[var(--unnamed-font-weight-bold)]">
            Dr. Jose Simmons
          </p>
          <p className="text-xs text-[var(--unnamed-color-707070)]">
            General Practitioner
          </p>
        </div>
        <div className="border-l-2 border-[var(--unnamed-color-cbc8d4)]">
          <button className="p-2 rounded-full hover:bg-gray-100">
            <img src={settingsIcon} alt="Settings" className="h-5 w-5" />
          </button>
          <button className="p-2 rounded-full hover:bg-gray-100">
            <img src={moreVertIcon} alt="Settings" className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
