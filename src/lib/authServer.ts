import { NextRequest } from "next/server";
import { ConfidentialClientApplication, Configuration, AuthorizationUrlRequest, AuthorizationCodeRequest, AccountInfo, LogLevel } from "@azure/msal-node";
import axios from "axios";

// Environment configuration
const CLIENT_ID = process.env.MS_CLIENT_ID as string;
const TENANT_ID = (process.env.MS_TENANT_ID as string) || (process.env.TENAT_ID as string) || "common";
const CLIENT_SECRET = process.env.MS_CLIENT_SECRET as string;
const REDIRECT_URI = process.env.MS_REDIRECT_URI as string;

export const GRAPH_SCOPE = [
  "openid",
  "profile",
  "email",
  "offline_access",
  "User.Read",
  "Calendars.Read"
];
// In-memory session store: sessionId -> serialized token cache string
// Note: For production, replace with a durable store (Redis/DB) and add encryption at rest.
const sessionCache = new Map<string, string>();

function getAuthority() {
  return `https://login.microsoftonline.com/${TENANT_ID}`;
}

function createMsalClient(serializedCache?: string) {
  const config: Configuration = {
    auth: {
      clientId: CLIENT_ID,
      authority: getAuthority(),
      clientSecret: CLIENT_SECRET,
    },
    system: {
      loggerOptions: { loggerCallback: () => {}, logLevel: LogLevel.Info, piiLoggingEnabled: false },
    },
    cache: {},
  };
  const cca = new ConfidentialClientApplication(config);
  if (serializedCache) {
    cca.getTokenCache().deserialize(serializedCache);
  }
  return cca;
}

export function getOrCreateSessionId(req: NextRequest): string {
  const existing = req.cookies.get("ms_session_id")?.value;
  if (existing) return existing;
  return crypto.randomUUID();
}

export function persistSession(sessionId: string, cca: ConfidentialClientApplication) {
  const serialized = cca.getTokenCache().serialize();
  sessionCache.set(sessionId, serialized);
}

export function loadSession(sessionId?: string) {
  if (!sessionId) return undefined;
  const serialized = sessionCache.get(sessionId);
  return serialized;
}

export async function buildLoginUrl(state: string) {
  const cca = createMsalClient();
  const authUrlParams: AuthorizationUrlRequest = {
    redirectUri: REDIRECT_URI,
    scopes: GRAPH_SCOPE,
    state,
    prompt: "select_account",
  };
  const url = await cca.getAuthCodeUrl(authUrlParams);
  return url;
}

export async function handleAuthCode(sessionId: string, code: string) {
  const cca = createMsalClient();
  const tokenRequest: AuthorizationCodeRequest = {
    redirectUri: REDIRECT_URI,
    scopes: GRAPH_SCOPE,
    code,
  };
  const result = await cca.acquireTokenByCode(tokenRequest);
  persistSession(sessionId, cca);
  return { cca, result };
}

export async function getAccessTokenFromSession(sessionId: string) {
  const serialized = loadSession(sessionId);
  if (!serialized) return undefined;
  const cca = createMsalClient(serialized);
  const accounts = await cca.getTokenCache().getAllAccounts();
  const account = accounts[0] as AccountInfo | undefined;
  if (!account) return undefined;
  const result = await cca.acquireTokenSilent({
    account,
    scopes: GRAPH_SCOPE,
  });
  // Persist any cache updates (e.g., refreshed tokens)
  persistSession(sessionId, cca);
  return result?.accessToken;
}

export async function fetchCalendarEvents(accessToken: string, startISO: string, endISO: string) {
  const url = `https://graph.microsoft.com/v1.0/me/calendarView?startDateTime=${encodeURIComponent(startISO)}&endDateTime=${encodeURIComponent(endISO)}`;
  const { data } = await axios.get(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Prefer: 'outlook.timezone="UTC"',
    },
  });
  return data?.value ?? [];
}