import { getAuth } from "./state.js";

const API_URL = "https://script.google.com/macros/s/AKfycbyOQhWj9dWlO1u5B_savT643hoMePma-cISbXM3zl7Ik19-qZB0C9yLT6ZIxZ8atG-N/exec";

async function postRequest(payload) {
    if (API_URL.includes("PASTE_DEPLOYMENT_ID")) {
        throw new Error("Apps Script API URL has not been configured.");
    }

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(payload)
    });

    let result;
    try {
        result = await response.json();
    } catch {
        throw new Error("Apps Script returned an invalid response. Check its deployment URL and CORS settings.");
    }

    if (!response.ok || !result.success) {
        throw new Error(result.message || "The request could not be completed.");
    }

    return result;
}

export function login(studentId, password) {
    return postRequest({
        action: "login",
        studentId,
        password
    }).then((result) => {
        if (typeof result.token !== "string"
            || !result.token
            || typeof result.fullName !== "string"
            || !result.fullName) {
            throw new Error("Login API response is missing the session token or user name.");
        }
        return result;
    });
}

export function touchSession() {
    const { token } = getAuth();
    if (!token) {
        throw new Error("You must log in before refreshing the session.");
    }

    return postRequest({
        action: "touchSession",
        token
    });
}

export function register(studentId, fullName, password) {
    return postRequest({
        action: "register",
        studentId,
        fullName,
        password
    });
}

export function saveProgress(progress) {
    const { token } = getAuth();
    if (!token) {
        throw new Error("You must log in before saving game progress.");
    }

    return postRequest({
        action: "saveProgress",
        token,
        progress
    });
}
