import { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Requests from "./pages/Requests";

export default function App() {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState("dashboard");

  const toggleSidebar = () => setOpen(!open);

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: "rgb(247,242,248)" }}
    >
      {/* ✅ Fixed Navbar */}
      <Navbar toggle={toggleSidebar} />

      {/* ✅ Sidebar (slides in over content) */}
      <div
        className={`fixed top-0 left-0 h-full z-50 transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar open={open} setPage={setPage} closeSidebar={() => setOpen(false)} />
      </div>

      {/* ✅ Overlay (click to close sidebar) */}
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* ✅ Dashboard Header Section */}
      <div className="relative z-10 p-6 pt-24 flex items-center space-x-4">
        {/* Profile Image */}
        <img
          src="/fr.jpg"
          alt="User"
          className="w-16 h-16"
        />

        {/* Welcome Text */}
        <div className="flex flex-col leading-tight">
          <h2 className="text-sm font-semibold text-gray-800 mb-2">Welcome</h2>
          <h3 className="text-sm text-[rgb(49,73,161)] mt-1">VISHAL R S</h3>
        </div>
      </div>

      {/* ✅ Main Page Content */}
      <div className="relative z-10 p-6">
        {page === "dashboard" && <Dashboard />}
        {page === "requests" && <Requests />}
      </div>
    </div>
  );
}
