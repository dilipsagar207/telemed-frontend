import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import AdminSidebar from "../components/layout/AdminSidebar";
import Topbar from "../components/layout/Topbar";
import { UIProvider } from "../context/UIContext";

const AdminLayout = () => {
  const location = useLocation();

  return (
    <UIProvider>
      <div className="flex min-h-screen bg-slate-50">
        <AdminSidebar />

        <div className="flex flex-1 flex-col">
          <Topbar pathname={location.pathname} />

          <main className="flex-1 px-6 pb-6 pt-4 overflow-y-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </UIProvider>
  );
};

export default AdminLayout;
