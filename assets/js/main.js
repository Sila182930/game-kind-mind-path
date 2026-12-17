import { SceneManager } from "./core/sceneManager.js";
import { preloadSceneImages, preloadNextSceneImages } from "./core/assetLoader.js";
import { setPlayer, setFragment, getState, getAuth, clearAuth } from "./core/state.js";
import { savePlayer, saveGame } from "./core/save.js";
import { saveResult } from "./core/gameApi.js";
import "./core/displayMode.js";

const game = document.getElementById("game");
const manager = new SceneManager(game);
const accountMenu = document.getElementById("accountMenu");
const accountMenuToggle = document.getElementById("accountMenuToggle");
const accountMenuPanel = document.getElementById("accountMenuPanel");
const accountMenuName = document.getElementById("accountMenuName");
const accountMenuLogout = document.getElementById("accountMenuLogout");

window.gameState = { setPlayer, setFragment, getState };
window.gameSave = { savePlayer, saveGame, saveResult };

function updateAccountMenu() {
    const { token, fullName } = getAuth();
    accountMenu.hidden = false;
    accountMenuName.textContent = fullName || "ยังไม่ได้เข้าสู่ระบบ";
    accountMenuLogout.disabled = !token;
    if (!token) {
        accountMenuPanel.hidden = true;
        accountMenuToggle.setAttribute("aria-expanded", "false");
    }
}

async function route() {
    const sceneId = window.location.hash.replace(/^#/, "") || "00-login";
    await manager.show(sceneId);
    updateAccountMenu();
    await Promise.all([
        preloadSceneImages(game),
        preloadNextSceneImages(sceneId)
    ]);
}

document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    event.preventDefault();
    window.location.hash = link.getAttribute("href");
});

window.addEventListener("hashchange", route);

accountMenuToggle.addEventListener("click", () => {
    const isExpanded = accountMenuToggle.getAttribute("aria-expanded") === "true";
    accountMenuToggle.setAttribute("aria-expanded", String(!isExpanded));
    accountMenuToggle.setAttribute("aria-label", isExpanded ? "เปิดเมนูผู้ใช้" : "ปิดเมนูผู้ใช้");
    accountMenuPanel.hidden = isExpanded;
});

accountMenuLogout.addEventListener("click", () => {
    clearAuth();
    accountMenuPanel.hidden = true;
    accountMenuToggle.setAttribute("aria-expanded", "false");
    window.location.hash = "#00-login";
});

document.addEventListener("click", (event) => {
    if (!accountMenu.contains(event.target)) {
        accountMenuPanel.hidden = true;
        accountMenuToggle.setAttribute("aria-expanded", "false");
        accountMenuToggle.setAttribute("aria-label", "เปิดเมนูผู้ใช้");
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !accountMenuPanel.hidden) {
        accountMenuPanel.hidden = true;
        accountMenuToggle.setAttribute("aria-expanded", "false");
        accountMenuToggle.setAttribute("aria-label", "เปิดเมนูผู้ใช้");
        accountMenuToggle.focus();
    }
});

route();
