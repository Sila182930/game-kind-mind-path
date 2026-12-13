import { SceneManager } from "./core/sceneManager.js";
import { preloadSceneImages, preloadNextSceneImages } from "./core/assetLoader.js";
import { setPlayer, setFragment, getState } from "./core/state.js";
import { savePlayer, saveGame } from "./core/save.js";
import "./core/displayMode.js";

const game = document.getElementById("game");
const manager = new SceneManager(game);

window.gameState = { setPlayer, setFragment, getState };
window.gameSave = { savePlayer, saveGame };

async function route() {
    const sceneId = window.location.hash.replace(/^#/, "") || "01-start";
    await manager.show(sceneId);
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
route();
