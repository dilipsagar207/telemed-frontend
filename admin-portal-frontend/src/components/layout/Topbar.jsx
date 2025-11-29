import React, { useContext } from "react";
import { Avatar } from "@chakra-ui/react";
import { FiSearch, FiSun, FiMoon } from "react-icons/fi";
import UIContext from "../../context/UIContext";

const pageTitleMap = {
  "/admin/dashboard": "Admin Overview",
  "/admin/doctors": "Registered Doctors",
  "/admin/patients": "Registered Patients",
  "/admin/appointments": "Appointments",
  "/admin/records": "Medical Records",
};

const Topbar = ({ pathname }) => {
  const title = pageTitleMap[pathname] || "Admin Panel";
  const { searchQuery, setSearchQuery, theme, toggleTheme } = useContext(UIContext);

  return (
    <header className="sticky top-0 z-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 px-6 py-3 flex items-center justify-between">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{title}</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">System Administration Panel</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center bg-slate-100 dark:bg-slate-800 rounded-full px-3 py-1.5">
          <FiSearch className="text-slate-400 dark:text-slate-300 text-sm" />
          <input
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent outline-none ml-2 text-sm text-slate-900 dark:text-slate-100"
          />
        </div>

        <button
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700"
        >
          <span className={theme === 'dark' ? 'text-yellow-400' : 'text-slate-700 dark:text-slate-200'}>
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </span>
        </button>

        <Avatar name="Admin User" size="sm" />
      </div>
    </header>
  );
};

export default Topbar;
