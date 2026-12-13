const nextSceneImages = {
    "01-start": [
        "assets/images/02_create_character/01.jpg",
        "assets/images/02_create_character/girl.png",
        "assets/images/02_create_character/boy.png",
        "assets/images/02_create_character/start.png"
    ],
    "02-create-character": [
        "assets/images/03_meeting_friend/BG.jpg",
        "assets/images/03_meeting_friend/Light.png",
        "assets/images/03_meeting_friend/Stress.png",
        "assets/images/03_meeting_friend/Fear.png",
        "assets/images/03_meeting_friend/Blues.png"
    ],
    "03-meeting-friend": [
        "assets/images/04_Start_Adventure/BG.jpg"
    ],
    "04-start-adventure": [
        "assets/images/05_Sapan_Break/BG.jpg"
    ],
    "05-sapan-break": [
        "assets/images/06_Player_Fall/Frame.png",
        ...Array.from({ length: 8 }, (_, index) => `assets/images/06_Player_Fall/${index + 1}.png`)
    ],
    "06-player-fall": [
        "assets/images/07_First_minigame/BG.png",
        "assets/images/07_First_minigame/sapan.png",
        ...Array.from({ length: 4 }, (_, index) => `assets/images/07_First_minigame/${index + 1}.png`),
        "assets/images/characters/light.png"
    ],
    "07-first-minigame": [
        "assets/images/07_First_minigame/BG.png",
        "assets/images/characters/c_boy.png"
    ],
    "08-second-minigame": []
};

export async function preloadImages(paths) {
    await Promise.all(paths.map((src) => new Promise((resolve) => {
        const image = new Image();
        image.onload = resolve;
        image.onerror = resolve;
        image.src = src;
    })));
}

export async function preloadSceneImages(container) {
    const paths = Array.from(container.querySelectorAll("img[src]"), (image) => image.getAttribute("src"));
    await preloadImages(paths);
}

export function preloadNextSceneImages(sceneId) {
    return preloadImages(nextSceneImages[sceneId] || []);
}
