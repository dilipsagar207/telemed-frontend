import React from "react";
import { FiChevronRight } from "react-icons/fi";

const AdminStatsCard = ({ label, value, subtitle, onClick, icon }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-center justify-between rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm p-4 gap-4 hover:shadow-md hover:-translate-y-0.5 transition-transform"
    >
      <div className="flex items-center gap-3">
        {icon ? (
          <div className="h-10 w-10 rounded-full bg-blue-50 dark:bg-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-300">
            {icon}
          </div>
        ) : (
          <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-700" />
        )}

        <div className="text-left">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wide">{label}</p>
          <p className="text-2xl font-semibold text-slate-900 dark:text-slate-100">{value}</p>
          {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>}
        </div>
      </div>

      <div className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400">
        <FiChevronRight />
      </div>
    </button>
  );
};

export default AdminStatsCard;
