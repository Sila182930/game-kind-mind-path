const sceneStyles = new Map([
    ["01-start", "assets/css/scenes/01_start.css"],
    ["02-create-character", "assets/css/scenes/02_create_character.css"],
    ["03-meeting-friend", "assets/css/scenes/03_meeting_friend.css"],
    ["04-start-adventure", "assets/css/scenes/04_start_adventure.css"],
    ["05-sapan-break", "assets/css/scenes/05_sapan_break.css"],
    ["06-player-fall", "assets/css/scenes/06_player_fall.css"],
    ["07-first-minigame", "assets/css/scenes/07_first_minigame.css"],
    ["08-second-minigame", "assets/css/scenes/08_second_minigame.css"]
]);

const sceneModules = new Map([
    ["01-start", () => import("../scenes/01_start.js")],
    ["02-create-character", () => import("assets/js/scenes/02_createCharacter.js")],
    ["03-meeting-friend", () => import("assets/js/scenes/03_meetingFriend.js")],
    ["04-start-adventure", () => import("assets/js/scenes/04_startAdventure.js")],
    ["05-sapan-break", () => import("assets/js/scenes/05_sapanBreak.js")],
    ["06-player-fall", () => import("assets/js/scenes/06_playerFall.js")],
    ["07-first-minigame", () => import("assets/js/scenes/07_firstMinigame.js")],
    ["08-second-minigame", () => import("assets/js/scenes/08_secondMinigame.js")]
]);

export class SceneManager {
    constructor(container) {
        this.container = container;
        this.styleLink = null;
    }

    async show(sceneId) {
        if (!sceneModules.has(sceneId)) sceneId = "01-start";
        if (this.styleLink) this.styleLink.remove();
        this.styleLink = document.createElement("link");
        this.styleLink.rel = "stylesheet";
        this.styleLink.href = sceneStyles.get(sceneId);
        document.head.appendChild(this.styleLink);
        const module = await sceneModules.get(sceneId)();
        this.container.replaceChildren();
        module.render(this.container);
    }
}
