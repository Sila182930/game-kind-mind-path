import { getState, setFragment } from "../core/state.js";

const FEELINGS = [
    { label: "ตกใจ", className: "surprise" },
    { label: "เป็นกังวล", className: "worry" },
    { label: "กลัว", className: "fear" },
    { label: "สับสน", className: "confused" }
];

export function render(container) {
    const { gender, playerName } = getState();
    const displayName = playerName || "ผู้กล้า";
    const characterImage = gender === "girl"
        ? "assets/images/characters/c_girl.png"
        : "assets/images/characters/c_boy.png";

    container.innerHTML = `
        <main class="feeling-game" id="feelingGame">
            <img class="bg feeling-background" src="assets/images/09_minigame1_third/BG.png" alt="">
            <div class="feeling-shade"></div>

            <header class="feeling-heading">
                <p class="feeling-kicker">ม้วนคัมภีร์สีทอง · ชิ้นส่วนที่ 3</p>
                <h1>สังเกตความรู้สึก</h1>
                <p>กดแสงสีรอบตัวผู้กล้าเพื่อเลือกความรู้สึกของคุณ</p>
            </header>

            <aside class="feeling-scroll" aria-label="ความคืบหน้าชิ้นส่วนความเข้าใจ">
                <p>ชิ้นส่วนความเข้าใจ</p>
                <ol class="feeling-slots">
                    <li class="feeling-slot found" aria-label="พบชิ้นส่วนที่ 1">1</li>
                    <li class="feeling-slot found" aria-label="พบชิ้นส่วนที่ 2">2</li>
                    <li class="feeling-slot" id="thirdFragmentSlot" aria-label="ชิ้นส่วนที่ 3 ยังไม่พบ">3</li>
                    <li class="feeling-slot" aria-label="ชิ้นส่วนที่ 4">4</li>
                    <li class="feeling-slot" aria-label="ชิ้นส่วนที่ 5">5</li>
                </ol>
            </aside>

            <section class="feeling-stage" aria-labelledby="feelingQuestion">
                <img class="feeling-hero" src="${characterImage}" alt="${displayName}">

                <div class="feeling-orbs" id="feelingOrbs" aria-label="เลือกความรู้สึก">
                    ${FEELINGS.map((feeling, index) => `
                        <button class="feeling-orb feeling-orb-${index + 1} ${feeling.className}"
                            type="button" data-feeling-index="${index}" aria-pressed="false">
                            <span class="orb-glow" aria-hidden="true"></span>
                            <span class="orb-label">${feeling.label}</span>
                        </button>
                    `).join("")}
                </div>

                <div class="feeling-question" role="group" aria-label="คำถามความรู้สึก">
                    <p class="question-label">System</p>
                    <h2 id="feelingQuestion">ในเหตุการณ์นี้ ${displayName} น่าจะรู้สึกอะไร?</h2>
                </div>
            </section>

            <button class="feeling-confirm" id="confirmFeeling" type="button" disabled>ยืนยันความรู้สึกนี้</button>
            <p class="feeling-status" id="feelingStatus" role="status" aria-live="polite">
                กดแสงสีเพื่อเลือกความรู้สึก สามารถเปลี่ยนคำตอบก่อนยืนยันได้
            </p>

            <div class="feeling-fragment" id="feelingFragment" aria-hidden="true" hidden></div>
            <div class="feeling-overlay" id="feelingOverlay" hidden></div>
            <img class="feeling-light" id="feelingLight" src="assets/images/characters/light.png" alt="" hidden>

            <section class="feeling-dialog" id="feelingDialog" role="dialog"
                aria-modal="true" aria-labelledby="feelingDialogTitle" hidden>
                <p class="feeling-speaker">Light</p>
                <h2 id="feelingDialogTitle">ยอมรับความรู้สึกที่กำลังมีอยู่</h2>
                <p id="selectedFeelingText"></p>
                <p>ความรู้สึกเป็นสิ่งที่เกิดขึ้นโดยธรรมชาติ ขอเพียงมองเห็นว่าตอนนี้มีความรู้สึกอะไรอยู่กับ <span class="dialog-player-name"></span></p>
                <p>ไม่ต้องรีบแก้ ไม่ต้องละเลย หรือปล่อยให้มันควบคุมทุกการตัดสินใจ ความรู้สึกสามารถอยู่ตรงนั้น ขณะที่เราค่อย ๆ เลือกว่าจะดูแลตัวเองอย่างไร</p>
                <p class="feeling-learning">การอนุญาตและยอมรับว่าเรารู้สึกอะไร คือการไม่ละเลยตัวเอง</p>
                <p class="feeling-found">พบชิ้นส่วนความเข้าใจ 3/5</p>
                <button class="feeling-close" id="closeFeelingDialog" type="button">ปิด</button>
                <a class="feeling-next" href="#09-four-inner-powers">เดินทางต่อ</a>
            </section>
        </main>
    `;

    const game = container.querySelector("#feelingGame");
    const orbs = Array.from(game.querySelectorAll(".feeling-orb"));
    const confirmButton = game.querySelector("#confirmFeeling");
    const status = game.querySelector("#feelingStatus");
    const fragment = game.querySelector("#feelingFragment");
    const fragmentSlot = game.querySelector("#thirdFragmentSlot");
    const overlay = game.querySelector("#feelingOverlay");
    const light = game.querySelector("#feelingLight");
    const dialog = game.querySelector("#feelingDialog");
    const closeButton = game.querySelector("#closeFeelingDialog");
    const nextLink = game.querySelector(".feeling-next");
    let selectedIndex = -1;
    let sequenceStarted = false;
    let resultShown = false;
    let resultTimeout;

    game.querySelectorAll(".dialog-player-name").forEach((element) => {
        element.textContent = displayName;
    });

    function selectFeeling(index) {
        if (sequenceStarted || !FEELINGS[index]) return;

        selectedIndex = index;
        orbs.forEach((orb, orbIndex) => {
            const selected = orbIndex === index;
            orb.classList.toggle("selected", selected);
            orb.setAttribute("aria-pressed", String(selected));
        });
        confirmButton.disabled = false;
        status.textContent = `เลือกความรู้สึก: ${FEELINGS[index].label} — กดยืนยันหรือเลือกใหม่ได้`;
    }

    orbs.forEach((orb, index) => {
        orb.addEventListener("click", () => selectFeeling(index));
    });

    function revealResult() {
        if (resultShown) return;
        resultShown = true;
        window.clearTimeout(resultTimeout);
        fragment.hidden = true;
        fragmentSlot.classList.add("found");
        fragmentSlot.setAttribute("aria-label", "พบชิ้นส่วนที่ 3");
        game.classList.add("showing-result");
        overlay.hidden = false;
        light.hidden = false;
        dialog.hidden = false;
        game.querySelector("#selectedFeelingText").textContent =
            `ตอนนี้คุณอาจกำลังรู้สึก${FEELINGS[selectedIndex].label}`;
        closeButton.focus();
    }

    confirmButton.addEventListener("click", () => {
        if (sequenceStarted || selectedIndex < 0) return;

        sequenceStarted = true;
        orbs.forEach((orb) => {
            orb.disabled = true;
        });
        confirmButton.disabled = true;
        confirmButton.hidden = true;
        status.textContent = "ความรู้สึกกลายเป็นเศษแสงและกำลังเข้าสู่ม้วนคัมภีร์";

        const selectedOrb = orbs[selectedIndex];
        const orbBounds = selectedOrb.getBoundingClientRect();
        const slotBounds = fragmentSlot.getBoundingClientRect();
        const startX = orbBounds.left + orbBounds.width / 2;
        const startY = orbBounds.top + orbBounds.height / 2;
        fragment.textContent = FEELINGS[selectedIndex].label;
        fragment.style.left = `${startX}px`;
        fragment.style.top = `${startY}px`;
        fragment.style.setProperty("--fly-x", `${slotBounds.left + slotBounds.width / 2 - startX}px`);
        fragment.style.setProperty("--fly-y", `${slotBounds.top + slotBounds.height / 2 - startY}px`);
        fragment.hidden = false;
        window.requestAnimationFrame(() => fragment.classList.add("flying"));
        fragment.addEventListener("animationend", revealResult, { once: true });
        resultTimeout = window.setTimeout(revealResult, 1700);

        setFragment(`feeling-${FEELINGS[selectedIndex].className}`);
        if (window.gameSave && typeof window.gameSave.saveProgress === "function") {
            const currentState = getState();
            try {
                Promise.resolve(window.gameSave.saveProgress({
                    currentScene: "09-minigame1-third",
                    nicknameInGame: currentState.playerName,
                    charGender: currentState.gender,
                    unlockedItems: currentState.unlockedItems,
                    isCompleted: currentState.isCompleted
                })).catch((error) => {
                    console.error("Unable to save MiniGame 1 fragment 3 progress:", error);
                });
            } catch (error) {
                console.error("Unable to save MiniGame 1 fragment 3 progress:", error);
            }
        }
    });

    closeButton.addEventListener("click", () => {
        dialog.hidden = true;
        overlay.hidden = true;
        light.hidden = true;
        game.classList.remove("showing-result");
        status.textContent = "พบชิ้นส่วนความเข้าใจ 3/5 แล้ว";
        status.focus();
    });

    dialog.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeButton.click();
        } else if (event.key === "Tab") {
            if (event.shiftKey && document.activeElement === closeButton) {
                event.preventDefault();
                nextLink.focus();
            } else if (!event.shiftKey && document.activeElement === nextLink) {
                event.preventDefault();
                closeButton.focus();
            }
        }
    });
}