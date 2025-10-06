"use client";
import React from "react";
import { MsalProvider } from "@azure/msal-react";
import { msalInstance } from "@/lib/msalClient";

export default function MsalRootProvider({ children }: { children: React.ReactNode }) {
  return <MsalProvider instance={msalInstance}>{children}</MsalProvider>;
}
