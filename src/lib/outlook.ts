import qs from "querystring";

const CLIENT_ID = process.env.MS_CLIENT_ID as string;
const CLIENT_SECRET = process.env.MS_CLIENT_SECRET as string;
const TENANT_ID = (process.env.MS_TENANT_ID as string) || (process.env.TENANT_ID as string) || "common";
const REDIRECT_URI = process.env.MS_REDIRECT_URI as string;

const TOKEN_ENDPOINT = `https://login.microsoftonline.com/${TENANT_ID}/oauth2/v2.0/token`;

export const REQUIRED_SCOPES = [
  "openid",
  "profile",
  "email",
  "offline_access",
  "User.Read",
  "Calendars.Read",
];

export type TokenResponse = {
  token_type: string;
  scope: string;
  expires_in: number; // seconds
  ext_expires_in?: number;
  access_token: string;
  refresh_token?: string;
  id_token?: string;
};

export type StoredTokens = {
  access_token: string;
  refresh_token?: string;
  expires_at: number; // epoch seconds
};

// In-memory store. Replace with DB/Prisma in production
const tokenStore = new Map<string, StoredTokens>();

export function putTokens(sessionId: string, t: StoredTokens) {
  tokenStore.set(sessionId, t);
}
export function getTokens(sessionId: string): StoredTokens | undefined {
  return tokenStore.get(sessionId);
}

function form(body: Record<string, string>) {
  return qs.stringify(body);
}

export async function exchangeCodeForTokens(code: string): Promise<TokenResponse> {
  const body = form({
    client_id: CLIENT_ID,
    client_secret: CLIENT_SECRET,
    grant_type: "authorization_code",
    code,
    redirect_uri: REDIRECT_URI,
    scope: REQUIRED_SCOPES.join(" "),
  });
  const res = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!res.ok) throw new Error(`Token endpoint error ${res.status}`);
  return (await res.json()) as TokenResponse;
}

export async function refreshAccessToken(refresh_token: string): Promise<TokenResponse> {
  const body = form({
    client_id: CLIENT_ID,
    client_secret: CLIENT_SECRET,
    grant_type: "refresh_token",
    refresh_token,
    redirect_uri: REDIRECT_URI,
    scope: REQUIRED_SCOPES.join(" "),
  });
  const res = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!res.ok) throw new Error(`Refresh token error ${res.status}`);
  return (await res.json()) as TokenResponse;
}

export async function getValidAccessToken(sessionId: string): Promise<string | undefined> {
  const existing = getTokens(sessionId);
  if (!existing) return undefined;
  const now = Math.floor(Date.now() / 1000);
  if (existing.expires_at - 60 > now) {
    return existing.access_token;
  }
  if (!existing.refresh_token) return undefined;
  const refreshed = await refreshAccessToken(existing.refresh_token);
  const expires_at = Math.floor(Date.now() / 1000) + (refreshed.expires_in || 3600) - 30;
  putTokens(sessionId, {
    access_token: refreshed.access_token,
    refresh_token: refreshed.refresh_token || existing.refresh_token,
    expires_at,
  });
  return refreshed.access_token;
}
