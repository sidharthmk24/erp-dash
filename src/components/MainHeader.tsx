"use client";
import React, { useState } from "react";
import { ChevronDown, ChevronUp, Bell, X } from "lucide-react";

export default function MainHeader() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifVisible, setNotifVisible] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [closeSpin, setCloseSpin] = useState(false);
  const [notifications, setNotifications] = useState(
    [
      {
        id: "1",
        header: "New Feedback Form Out!",
        title: "New Feedback Form Out!",
        subtitle: "Please do fill this form at the earliest.",
        ts: Date.now() - 5 * 60 * 1000,
        read: false,
      },
      {
        id: "2",
        header: "One-to-One Meeting",
        title: "One-to-One Meeting",
        subtitle: "Event set up in your calendar.",
        ts: Date.now() - 20 * 60 * 1000,
        read: false,
      },
      {
        id: "3",
        header: "One-to-One Meeting",
        title: "One-to-One Meeting",
        subtitle: "Event set up in your calendar.",
        ts: Date.now() - 45 * 60 * 1000,
        read: true,
      },
      {
        id: "4",
        header: "One-to-One Meeting",
        title: "One-to-One Meeting",
        subtitle: "Event set up in your calendar.",
        ts: Date.now() - 2 * 60 * 60 * 1000,
        read: true,
      },
    ] as {
      id: string;
      header: string;
      title: string;
      subtitle: string;
      ts: number;
      read: boolean;
    }[]
  );

  const timeAgo = (ts: number) => {
    const s = Math.floor((Date.now() - ts) / 1000);
    if (s < 60) return `${s}s ago`;
    const m = Math.floor(s / 60);
    if (m < 60) return `${m} mins ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h} hrs ago`;
    const d = Math.floor(h / 24);
    return `${d}d ago`;
  };

  const openNotifications = () => {
    setNotifVisible(true);
    requestAnimationFrame(() => setNotifOpen(true));
  };

  const closeNotifications = () => {
    setCloseSpin(true);
    setNotifOpen(false);
    setTimeout(() => {
      setNotifVisible(false);
      setCloseSpin(false);
    }, 500);
  };

  const markRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAll = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <>
      <header className="w-full h-12 bg-[#222325] flex items-center justify-between px-6 shadow-md">
        {/* Left: Logo */}
        <div className="flex items-center gap-3">
          <img
            src="/svgs/mmlogo.svg"
            alt="App Logo"
            className="w-6 h-6 object-contain"
          />
        </div>

        {/* Right: Icons + Profile */}
        <div className="flex items-center gap-1 relative">
          {/* Notification Icon */}
          <button onClick={openNotifications} className="p-2 rounded-full hover:bg-gray-800 transition-colors">
            <img
              src="/svgs/headIcon1.svg"
              alt="Notification"
              className="w-4.5 h-4.5 object-contain"
            />
          </button>

          {/* Settings Icon */}
          <button className="p-2 rounded-full hover:bg-gray-800 transition-colors">
            <img
              src="/svgs/headIcon2.svg"
              alt="Settings"
              className="w-4.5 h-4.5 object-contain"
            />
          </button>
          {/* <button className="p-2 rounded-full hover:bg-gray-800 transition-colors">
          <img
            src="/svgs/settingsIcon.svg"
            alt="Settings"
            className="w-4.5 h-4.5 object-contain"
          />
        </button> */}

          {/* Profile Avatar */}
          <div className="flex items-center gap-1 bg-[#d9d9d94a] rounded-full px-2 py-1 cursor-pointer">
            <div className="border-3 border-[#F43F46] rounded-full">
              <img
                src="/images/profileLogo.png" // replace with your avatar image
                alt="Profile"
                className="w-8 h-8 rounded-full object-cover"
              />
            </div>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center"
            >
              {dropdownOpen ? (
                <ChevronUp className="w-5 h-5 mt-1.5" />
              ) : (
                <ChevronDown className="w-5 h-5 mt-1.5" />
              )}
            </button>
          </div>

          {/* Dropdown Menu */}
          {dropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-[#2c2c2c] rounded-md shadow-lg overflow-hidden z-1000">
              <ul className="flex flex-col">
                <li className="px-4 py-2 hover:bg-gray-700 cursor-pointer">Profile</li>
                <li className="px-4 py-2 hover:bg-gray-700 cursor-pointer">Settings</li>
                <li className="px-4 py-2 hover:bg-gray-700 cursor-pointer">Logout</li>
              </ul>
            </div>
          )}
        </div>
      </header>
      {notifVisible && (
        <>
          <div
            className={`fixed inset-0 z-[998] bg-black/40 transition-opacity duration-500 ${
              notifOpen ? "opacity-100" : "opacity-0"
            }`}
            onClick={closeNotifications}
          />
          <aside
            className={`fixed right-0 top-0 h-full w-[360px] max-w-[90vw] bg-white z-[999] shadow-2xl border-l border-gray-200 transition-transform duration-500 ease-out ${
              notifOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
              <h2 className="text-gray-900 font-semibold">Notifications</h2>
              <button
                onClick={closeNotifications}
                className={`p-2 rounded-full hover:bg-gray-100 transition ${
                  closeSpin ? "animate-spin" : ""
                }`}
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="overflow-y-auto h-[calc(100%-112px)] px-3 py-3 space-y-3">
              {notifications
                .slice()
                .sort((a, b) => b.ts - a.ts)
                .map((n) => (
                  <button
                    key={n.id}
                    onClick={() => markRead(n.id)}
                    className={`w-full text-left rounded-lg border ${
                      n.read ? "bg-gray-100 border-gray-200" : "bg-white border-gray-200"
                    } px-3 py-3 hover:bg-gray-50 transition-colors`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5">
                        <Bell className="w-5 h-5 text-gray-400" />
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-gray-500 font-medium">{n.header}</div>
                        <div className="text-sm text-gray-900 font-semibold mt-0.5">{n.title}</div>
                        <div className="text-xs text-gray-600 mt-0.5">{n.subtitle}</div>
                      </div>
                      <div className="text-[10px] text-gray-400 whitespace-nowrap ml-2 mt-0.5">{timeAgo(n.ts)}</div>
                    </div>
                  </button>
                ))}
            </div>
            <div className="p-4 border-t border-gray-200">
              <button
                onClick={markAll}
                className="w-full bg-gray-900 text-white rounded-lg py-2 text-sm hover:bg-black transition"
              >
                Mark All as Addressed
              </button>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
