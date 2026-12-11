import { SceneManager } from "assets/js/core/sceneManager.js";
import { preloadSceneImages } from "assets/js/core/assetLoader.js";
import { setPlayer, setFragment, getState } from "assets/js/core/state.js";
import { savePlayer, saveGame } from "assets/js/core/save.js";
import "assets/js/core/fullscreen.js";

const game = document.getElementById("game");
const manager = new SceneManager(game);

window.gameState = { setPlayer, setFragment, getState };
window.gameSave = { savePlayer, saveGame };

async function route() {
    const sceneId = window.location.hash.replace(/^#/, "") || "01-start";
    await manager.show(sceneId);
    await preloadSceneImages(game);
}

document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    event.preventDefault();
    window.location.hash = link.getAttribute("href");
});

window.addEventListener("hashchange", route);
route();
