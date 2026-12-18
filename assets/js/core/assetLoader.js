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
        "assets/images/07_minigame1_First/BG.png",
        "assets/images/07_minigame1_First/sapan.png",
        ...Array.from({ length: 4 }, (_, index) => `assets/images/07_minigame1_First/${index + 1}.png`),
        "assets/images/characters/light.png"
    ],
    "07-minigame1-first": [
        "assets/images/07_minigame1_First/BG.png",
        "assets/images/characters/c_boy.png"
    ],
    "08-minigame1-second": [],
    "09-minigame1-third": [
        "assets/images/09_minigame1_third/BG.png",
        "assets/images/characters/light.png",
        "assets/images/characters/Stress.png",
        "assets/images/characters/FEAR.png",
        "assets/images/characters/Blues.png",
        "assets/images/characters/c_boy.png",
        "assets/images/characters/c_girl.png"
    ],
    "09-four-inner-powers": [
        "assets/images/09_minigame1_third/BG.png",
        "assets/images/characters/light.png",
        "assets/images/characters/Stress.png",
        "assets/images/characters/FEAR.png",
        "assets/images/characters/Blues.png",
        "assets/images/characters/c_boy.png",
        "assets/images/characters/c_girl.png"
    ]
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
