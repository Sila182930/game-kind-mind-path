const state = {
    playerName: sessionStorage.getItem("playerName") || "",
    gender: sessionStorage.getItem("playerGender") || "",
    fragments: []
};

const authState = {
    studentId: "",
    fullName: "",
    token: ""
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
}

export function clearAuth() {
    authState.studentId = "";
    authState.fullName = "";
    authState.token = "";
}

export function getAuth() {
    return { ...authState };
}

export function setFragment(fragment) {
    if (!state.fragments.includes(fragment)) state.fragments.push(fragment);
}

export function getState() {
    return { ...state, fragments: [...state.fragments] };
}
