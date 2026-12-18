const AUTH_STORAGE_KEY = "gameAuth";
const AUTH_IDLE_TIMEOUT_MS = 10 * 60 * 1000;

function readStoredAuth() {
    const storedAuth = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!storedAuth) return null;

    try {
        const session = JSON.parse(storedAuth);
        const validSession = session
            && typeof session.studentId === "string"
            && typeof session.fullName === "string"
            && typeof session.token === "string"
            && session.token
            && Number.isFinite(session.lastActivityAt)
            && Date.now() - session.lastActivityAt < AUTH_IDLE_TIMEOUT_MS;
        if (validSession) return session;
    } catch {
        // Discard invalid persisted session data.
    }

    localStorage.removeItem(AUTH_STORAGE_KEY);
    return null;
}

const state = {
    playerName: sessionStorage.getItem("playerName") || "",
    gender: sessionStorage.getItem("playerGender") || "",
    fragments: [],
    totalScore: 0,
    totalDurationSec: 0,
    unlockedItems: "",
    isCompleted: false
};

const authState = {
    ...(readStoredAuth() || {
        studentId: "",
        fullName: "",
        token: "",
        lastActivityAt: 0
    })
};

export function setPlayer(player) {
    state.playerName = player.name || "";
    state.gender = player.gender || "";
    sessionStorage.setItem("playerName", state.playerName);
    sessionStorage.setItem("playerGender", state.gender);
}

export function setAuth(session) {
    authState.studentId = session.studentId;
    authState.fullName = session.fullName;
    authState.token = session.token;
    authState.lastActivityAt = Date.now();
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authState));
}

export function clearAuth() {
    authState.studentId = "";
    authState.fullName = "";
    authState.token = "";
    authState.lastActivityAt = 0;
    localStorage.removeItem(AUTH_STORAGE_KEY);
}

export function touchAuth() {
    if (!authState.token || Date.now() - authState.lastActivityAt >= AUTH_IDLE_TIMEOUT_MS) {
        clearAuth();
        return false;
    }

    authState.lastActivityAt = Date.now();
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authState));
    return true;
}

export function getAuth() {
    return { ...authState };
}

export function setFragment(fragment) {
    if (!state.fragments.includes(fragment)) state.fragments.push(fragment);
}

export function setProgress(progress = {}) {
    if (typeof progress.playerName === "string") {
        state.playerName = progress.playerName;
        sessionStorage.setItem("playerName", state.playerName);
    }
    if (progress.gender === "boy" || progress.gender === "girl") {
        state.gender = progress.gender;
        sessionStorage.setItem("playerGender", state.gender);
    }
    if (Number.isFinite(Number(progress.totalScore))) state.totalScore = Number(progress.totalScore);
    if (Number.isFinite(Number(progress.totalDurationSec))) state.totalDurationSec = Number(progress.totalDurationSec);
    if (typeof progress.unlockedItems === "string") state.unlockedItems = progress.unlockedItems;
    if (typeof progress.isCompleted === "boolean") state.isCompleted = progress.isCompleted;
}

export function getState() {
    return { ...state, fragments: [...state.fragments] };
}
