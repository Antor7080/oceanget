import { clearAuthCookie, getAuthToken } from "./cookies";
const API_KEY = process.env.REQRES_API_KEY;
export async function Fetch(url: string, options: any = {}) {
  const token = getAuthToken();
  if (!token) throw new Error("Unauthorized");

  const headers = {
    "Content-Type": "application/json",
    'x-api-key': API_KEY || ''
    ,
    ...options.headers,
  };

  const res = await fetch(url, { ...options, headers });

  if (!res.ok) {
    throw new Error("API error: " + res.status);
  }

  return res.json();
}
