import { getAuth } from "./state.js";

const API_URL = "https://script.google.com/macros/s/AKfycbxYmDHr44_guYnJINk4kUBCNwOV8btVofdIPY3cUX02WA7IeCH9aQgyNy7kSe1U4LAb/exec";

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

export function register(studentId, fullName, password) {
    return postRequest({
        action: "register",
        studentId,
        fullName,
        password
    });
}

export function saveResult(result) {
    const { token } = getAuth();
    if (!token) {
        throw new Error("You must log in before saving a game result.");
    }

    return postRequest({
        action: "saveResult",
        token,
        result
    });
}
