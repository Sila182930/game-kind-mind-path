const state = {
    playerName: sessionStorage.getItem("playerName") || "",
    gender: sessionStorage.getItem("playerGender") || "",
    fragments: []
};

export function setPlayer(player) {
    state.playerName = player.name || "";
    state.gender = player.gender || "";
    sessionStorage.setItem("playerName", state.playerName);
    sessionStorage.setItem("playerGender", state.gender);
}

export function setFragment(fragment) {
    if (!state.fragments.includes(fragment)) state.fragments.push(fragment);
}

export function getState() {
    return { ...state, fragments: [...state.fragments] };
}
