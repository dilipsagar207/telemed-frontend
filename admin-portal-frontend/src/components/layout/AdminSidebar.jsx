import React from "react";
import { NavLink } from "react-router-dom";
import {
  FiActivity,
  FiUsers,
  FiUser,
  FiCalendar,
  FiFileText,
} from "react-icons/fi";

const navItems = [
  { label: "Dashboard", icon: FiActivity, to: "/admin/dashboard" },
  { label: "Registered Doctors", icon: FiUsers, to: "/admin/doctors" },
  { label: "Registered Patients", icon: FiUser, to: "/admin/patients" },
  { label: "Appointments", icon: FiCalendar, to: "/admin/appointments" },
  { label: "Medical Records", icon: FiFileText, to: "/admin/records" },
];

const AdminSidebar = () => {
  return (
    <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 h-screen">
      <div className="px-6 py-5 border-b border-slate-100 flex items-center gap-3">
        <div className="h-10 w-10 bg-blue-600 rounded-xl text-white flex items-center justify-center font-semibold text-lg">
          A
        </div>
        <div>
          <p className="font-semibold text-slate-900">Admin Panel</p>
          <p className="text-xs text-slate-500">E-Telemedicine</p>
        </div>
      </div>

      <nav className="px-4 py-6 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition-all
              ${
                isActive
                  ? "bg-blue-50 text-blue-600 font-semibold"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`
              }
            >
              <Icon className="text-lg" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};

export default AdminSidebar;
