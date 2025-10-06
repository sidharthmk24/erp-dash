import { Configuration, PublicClientApplication } from "@azure/msal-browser";

// Read envs (prefer public-prefixed; fall back to non-prefixed if user kept them private)
const CLIENT_ID = process.env.NEXT_PUBLIC_CLIENT_ID || process.env.CLIENT_ID || "";
const TENANT_ID = process.env.NEXT_PUBLIC_TENANT_ID || process.env.TENAT_ID || process.env.TENANT_ID || "common";
const REDIRECT_URI = process.env.NEXT_PUBLIC_MS_REDIRECT_URI || process.env.MS_REDIRECT_URI || (typeof window !== "undefined" ? window.location.origin : "http://localhost:3000");

export const msalConfig: Configuration = {
  auth: {
    clientId: CLIENT_ID as string,
    authority: `https://login.microsoftonline.com/${TENANT_ID}`,
    redirectUri: REDIRECT_URI as string,
    navigateToLoginRequestUrl: true,
  },
  cache: {
    cacheLocation: "localStorage",
    storeAuthStateInCookie: false,
  },
};

export const msalInstance = new PublicClientApplication(msalConfig);
