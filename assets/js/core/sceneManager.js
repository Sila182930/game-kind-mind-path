const sceneStyles = new Map([
    ["00-login", "assets/css/scenes/00_login.css"],
    ["00-register", "assets/css/scenes/00_register.css"],
    ["01-start", "assets/css/scenes/01_start.css"],
    ["02-create-character", "assets/css/scenes/02_create_character.css"],
    ["03-meeting-friend", "assets/css/scenes/03_meeting_friend.css"],
    ["04-start-adventure", "assets/css/scenes/04_start_adventure.css"],
    ["05-sapan-break", "assets/css/scenes/05_sapan_break.css"],
    ["06-player-fall", "assets/css/scenes/06_player_fall.css"],
    ["07-minigame1-first", "assets/css/scenes/07_minigame1_first.css"],
    ["08-minigame1-second", "assets/css/scenes/08_minigame1_second.css"],
    ["09-minigame1-third", "assets/css/scenes/09_minigame1_third.css"],
    ["09-four-inner-powers", "assets/css/scenes/09_four_inner_powers.css"]
]);

const sceneModules = new Map([
    ["00-login", () => import("../scenes/00_login.js")],
    ["00-register", () => import("../scenes/00_register.js")],
    ["01-start", () => import("../scenes/01_start.js")],
    ["02-create-character", () => import("../scenes/02_createCharacter.js")],
    ["03-meeting-friend", () => import("../scenes/03_meetingFriend.js")],
    ["04-start-adventure", () => import("../scenes/04_startAdventure.js")],
    ["05-sapan-break", () => import("../scenes/05_sapanBreak.js")],
    ["06-player-fall", () => import("../scenes/06_playerFall.js")],
    ["07-minigame1-first", () => import("../scenes/07_minigame1_first.js")],
    ["08-minigame1-second", () => import("../scenes/08_minigame1_second.js")],
    ["09-minigame1-third", () => import("../scenes/09_minigame1_third.js")],
    ["09-four-inner-powers", () => import("../scenes/09_fourInnerPowers.js")]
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
