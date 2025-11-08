import { useState } from "react";
import {
  QrCode,
  Utensils,
  LogOut,
  User,
  KeyRound,
  ClipboardList,
} from "lucide-react";

export default function Sidebar({ open }) {
  const [active, setActive] = useState("Request List");

  const menu = [
    { name: "Request List", icon: ClipboardList },
    { name: "Parcel Scan", icon: QrCode },
    { name: "Food Choice", icon: Utensils },
    { name: "Profile", icon: User },
    { name: "Change Password", icon: KeyRound },
    { name: "Logout", icon: LogOut },
  ];

  return (
    <div
      className={`${
        open ? "w-64" : "w-20"
      } bg-gray-900 text-white min-h-screen transition-all duration-300`}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-700 to-purple-700 p-6 flex flex-col items-center justify-center">
        <img
          src="/fr.jpg" // replace with your actual logo path (public/logo.png)
          alt="MEI Hostel Logo"
          className="w-16 h-16 rounded-xl mb-2"
        />
        {open && <h1 className="text-lg font-semibold">MEI Hostel</h1>}
      </div>

      {/* Menu Items */}
      <ul className="mt-8 space-y-2 px-3">
        {menu.map((item, index) => (
          <li
            key={index}
            onClick={() => setActive(item.name)}
            className={`flex items-center gap-4 p-2 rounded-xl cursor-pointer hover:bg-gray-800 transition-all ${
              active === item.name ? "bg-gray-800" : ""
            }`}
          >
            <item.icon className="w-5 h-5" />
            {open && <span className="text-sm font-medium">{item.name}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
