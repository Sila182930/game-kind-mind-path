import { SceneManager } from "./core/sceneManager.js";
import { preloadSceneImages, preloadNextSceneImages } from "./core/assetLoader.js";
import { setPlayer, setFragment, setProgress, getState, getAuth, clearAuth, touchAuth } from "./core/state.js";
import { savePlayer, saveGame } from "./core/save.js";
import { saveProgress, touchSession } from "./core/gameApi.js";
import "./core/displayMode.js";

const AUTH_IDLE_TIMEOUT_MS = 10 * 60 * 1000;
const SESSION_HEARTBEAT_INTERVAL_MS = 30 * 1000;
const game = document.getElementById("game");
const manager = new SceneManager(game);
const accountMenu = document.getElementById("accountMenu");
const accountMenuToggle = document.getElementById("accountMenuToggle");
const accountMenuPanel = document.getElementById("accountMenuPanel");
const accountMenuName = document.getElementById("accountMenuName");
const accountMenuLogout = document.getElementById("accountMenuLogout");
const accountMenuStage = document.getElementById("accountMenuStage");
const accountStageChoices = document.getElementById("accountStageChoices");

window.gameState = { setPlayer, setFragment, setProgress, getState };
window.gameSave = { savePlayer, saveGame, saveProgress };

let progressSaveQueue = Promise.resolve();
let activeSessionToken = "";
let lastHeartbeatAt = 0;
let sessionHeartbeat = null;
let idleTimeout;

function endSession() {
    clearAuth();
    activeSessionToken = "";
    window.clearTimeout(idleTimeout);
    if (window.location.hash === "#00-login") {
        route();
    } else {
        window.location.hash = "#00-login";
    }
}

function scheduleIdleTimeout() {
    window.clearTimeout(idleTimeout);
    idleTimeout = window.setTimeout(endSession, AUTH_IDLE_TIMEOUT_MS);
}

async function refreshSession() {
    if (sessionHeartbeat) return sessionHeartbeat;

    const token = getAuth().token;
    sessionHeartbeat = touchSession()
        .then(() => {
            if (getAuth().token !== token) return;
            if (!touchAuth()) {
                endSession();
                return;
            }
            lastHeartbeatAt = Date.now();
            scheduleIdleTimeout();
        })
        .catch((error) => {
            if (getAuth().token !== token) return;
            if (error.message === "Session expired. Log in again.") {
                endSession();
                return;
            }
            console.error("Unable to refresh login session:", error);
        })
        .finally(() => {
            sessionHeartbeat = null;
        });

    return sessionHeartbeat;
}

function handleUserActivity() {
    if (!getAuth().token) return;
    if (!touchAuth()) {
        endSession();
        return;
    }
    scheduleIdleTimeout();

    if (Date.now() - lastHeartbeatAt >= SESSION_HEARTBEAT_INTERVAL_MS) {
        refreshSession();
    }
}

function updateAccountMenu() {
    const { token, fullName } = getAuth();
    const { isCompleted } = getState();
    const canChooseStage = Boolean(token) && isCompleted;
    accountMenu.hidden = false;
    accountMenuName.textContent = fullName || "ยังไม่ได้เข้าสู่ระบบ";
    accountMenuLogout.disabled = !token;
    accountMenuStage.disabled = !canChooseStage;
    accountMenuStage.setAttribute("aria-disabled", String(!canChooseStage));
    accountMenuStage.title = canChooseStage
        ? "เลือกฉากเพื่อเล่นซ้ำ"
        : "ใช้งานได้หลังเล่นจบเกมครบ 100%";
    accountStageChoices.querySelectorAll("[data-scene-id]").forEach((button) => {
        button.disabled = !canChooseStage;
    });
    if (!token) {
        accountMenuPanel.hidden = true;
        accountMenuToggle.setAttribute("aria-expanded", "false");
        accountStageChoices.hidden = true;
        accountMenuStage.setAttribute("aria-expanded", "false");
    } else if (!isCompleted) {
        accountStageChoices.hidden = true;
        accountMenuStage.setAttribute("aria-expanded", "false");
    }
}

async function route() {
    const sceneId = window.location.hash.replace(/^#/, "") || "00-login";
    const { token } = getAuth();
    if (!token && sceneId !== "00-login" && sceneId !== "00-register") {
        window.location.hash = "#00-login";
        return;
    }

    if (token && token !== activeSessionToken) {
        try {
            await touchSession();
            if (getAuth().token !== token) return;
            if (!touchAuth()) {
                endSession();
                return;
            }
            activeSessionToken = token;
            lastHeartbeatAt = Date.now();
            scheduleIdleTimeout();
        } catch (error) {
            if (getAuth().token !== token) return;
            if (error.message === "Session expired. Log in again.") {
                endSession();
                return;
            }
            console.error("Unable to validate login session:", error);
            return;
        }
    }

    await manager.show(sceneId);
    updateAccountMenu();
    if (getAuth().token && sceneId !== "00-login" && sceneId !== "00-register") {
        const state = getState();
        progressSaveQueue = progressSaveQueue
            .then(() => saveProgress({
                currentScene: sceneId,
                nicknameInGame: state.playerName,
                charGender: state.gender,
                unlockedItems: state.unlockedItems,
                isCompleted: state.isCompleted
            }))
            .catch((error) => {
                console.error("Unable to save player progress:", error);
            });
    }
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
    if (isExpanded) {
        accountStageChoices.hidden = true;
        accountMenuStage.setAttribute("aria-expanded", "false");
    }
});

accountMenuStage.addEventListener("click", () => {
    const { token } = getAuth();
    const { isCompleted } = getState();
    if (!token || !isCompleted) {
        accountStageChoices.hidden = true;
        accountMenuStage.setAttribute("aria-expanded", "false");
        return;
    }
    const isExpanded = accountMenuStage.getAttribute("aria-expanded") === "true";
    accountMenuStage.setAttribute("aria-expanded", String(!isExpanded));
    accountStageChoices.hidden = isExpanded;
});

accountStageChoices.addEventListener("click", (event) => {
    const { token } = getAuth();
    const { isCompleted } = getState();
    if (!token || !isCompleted) return;

    const stageButton = event.target.closest("[data-scene-id]");
    if (!stageButton) return;

    const sceneHash = `#${stageButton.dataset.sceneId}`;
    accountStageChoices.hidden = true;
    accountMenuStage.setAttribute("aria-expanded", "false");
    accountMenuPanel.hidden = true;
    accountMenuToggle.setAttribute("aria-expanded", "false");
    if (window.location.hash === sceneHash) {
        route();
    } else {
        window.location.hash = sceneHash;
    }
});

accountMenuLogout.addEventListener("click", () => {
    endSession();
    accountMenuPanel.hidden = true;
    accountStageChoices.hidden = true;
    accountMenuStage.setAttribute("aria-expanded", "false");
    accountMenuToggle.setAttribute("aria-expanded", "false");
});

document.addEventListener("click", (event) => {
    if (!accountMenu.contains(event.target)) {
        accountMenuPanel.hidden = true;
        accountStageChoices.hidden = true;
        accountMenuStage.setAttribute("aria-expanded", "false");
        accountMenuToggle.setAttribute("aria-expanded", "false");
        accountMenuToggle.setAttribute("aria-label", "เปิดเมนูผู้ใช้");
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !accountMenuPanel.hidden) {
        accountMenuPanel.hidden = true;
        accountStageChoices.hidden = true;
        accountMenuStage.setAttribute("aria-expanded", "false");
        accountMenuToggle.setAttribute("aria-expanded", "false");
        accountMenuToggle.setAttribute("aria-label", "เปิดเมนูผู้ใช้");
        accountMenuToggle.focus();
    }
});

["pointerdown", "keydown", "scroll", "touchstart"].forEach((eventName) => {
    document.addEventListener(eventName, handleUserActivity, { passive: true });
});

route();
