"use client";
import React from "react";
import Sidebar from "../components/OverviewComponent/Sidebar";
import Header from "../components/OverviewComponent/Header";
import Dashboard from "../components/OverviewComponent/Dashboard";
import CalendarPage from "@/components/CalendarComponents/CalendarPage";

export default function Page() {
  const [hash, setHash] = React.useState<string>(
    typeof window !== "undefined" && window.location.hash
      ? window.location.hash
      : "#overview"
  );

  React.useEffect(() => {
    const onHash = () => setHash(window.location.hash || "#overview");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const isCalendar = hash.toLowerCase() === "#calendar";

  return (
    <>
      <div className={`flex min-h-screen ${isCalendar ? "bg-white" : "bg-gray-100"}`}>
        <Sidebar />
        <main className={`flex-1 flex flex-col ${isCalendar ? "bg-white" : ""}`}>
          <Header />
          {isCalendar ? <CalendarPage /> : <Dashboard />}
        </main>
      </div>
    </>
  );
}