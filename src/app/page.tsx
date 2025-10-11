"use client";
import React from "react";
import Sidebar from "../components/OverviewComponent/Sidebar";
import Header from "../components/OverviewComponent/Header";
import Dashboard from "../components/OverviewComponent/Dashboard";
import CalendarPage from "@/components/CalendarComponents/CalendarPage";
import PlaybookPage from "@/components/Playbook/PlaybookPage";
import FormsPage from "@/components/Forms/FormsPage";
import CollaborationsPage from "@/components/Collaborations/CollaborationsPage";
import CredentialsPage from "@/components/Credentials/CredentialsPage";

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

  const lower = hash.toLowerCase();
  const isCalendar = lower === "#calendar";
  const isPlaybook = lower === "#playbook";
  const isForms = lower === "#forms";
  const isCollaborations = lower === "#collaborations";
  const isLeaves = lower === "#leaves";

  return (
    <>
      <div className={`flex min-h-screen ${isCalendar || isPlaybook || isForms || isCollaborations || isLeaves ? "bg-white" : "bg-gray-100"}`}>
        <Sidebar />
        <main className={`flex-1 flex flex-col ${isCalendar || isPlaybook || isForms || isCollaborations || isLeaves ? "bg-white" : ""}`}>
          <Header />
          {isCalendar ? (
            <CalendarPage />
          ) : isPlaybook ? (
            <PlaybookPage />
          ) : isCollaborations ? (
            <CollaborationsPage />
          ) : isLeaves ? (
            <CredentialsPage />
          ) : isForms ? (
            <FormsPage />
          ) : (
            <Dashboard />
          )}
        </main>
      </div>
    </>
  );
}