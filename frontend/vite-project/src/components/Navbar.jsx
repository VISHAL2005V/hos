import { Menu } from "lucide-react";

export default function Navbar({ toggle }) {
  return (
    <div className="flex items-center bg-gradient-to-r from-indigo-700 to-purple-700 text-white p- shadow-md fixed top-0 left-0 w-full z-50">
      <button onClick={toggle} className="p-2 hover:bg-indigo-600 rounded-xl">
        <Menu className="w-6 h-6" />
      </button>
      <h1 className="ml-4 text-lg font-semibold">Dashboard</h1>
    </div>
  );
}
