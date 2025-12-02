"use server";
const API_KEY = process.env.REQRES_API_KEY;

import { clearAuthCookie, setAuthCookie } from "../lib/cookies";

export async function loginAction({ email, password }: any) {
    const res = await fetch("https://reqres.in/api/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
        headers: {
            "Content-Type": "application/json",
            "x-api-key": API_KEY || ''
        },
    });

    if (!res.ok) {
        return { error: "Invalid email or password" };
    }

    const { token } = await res.json();
    await setAuthCookie(token);

    return { success: true };
}

export async function logoutAction() {
    await clearAuthCookie();
}
