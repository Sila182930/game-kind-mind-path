import { getState } from "../core/state.js";

const thoughtOptions = [
    "เพื่อนจะเป็นอะไรหรือเปล่า",
    "ต้องรีบไปตามหาทุกคน",
    "ถ้าไปไม่ทันจะทำอย่างไร"
];

export function render(container) {
    const { gender, playerName } = getState();
    const characterImage = gender === "girl"
        ? "assets/images/characters/c_girl.png"
        : "assets/images/characters/c_boy.png";

    container.innerHTML = `
        <main class="thought-game" id="thoughtGame">
            <img class="bg thought-background" src="assets/images/08_minigame1_second/BG.png" alt="">
            <header class="thought-heading">
                <p class="thought-kicker">ม้วนคัมภีร์สีทอง · ชิ้นส่วนที่ 2</p>
                <h1>สังเกตความคิด</h1>
                <p class="thought-instructions">ลองนึกว่าเมื่อเกิดเหตุการณ์นี้ มีความคิดอะไรเกิดขึ้น แล้วลากข้อความหนึ่งใบไปวางบนศีรษะผู้กล้า</p>
            </header>

            <aside class="thought-scroll" aria-label="ความคืบหน้าชิ้นส่วนความเข้าใจ">
                <p>ชิ้นส่วนความเข้าใจ</p>
                <ol class="scroll-slots">
                    <li class="scroll-slot found" aria-label="พบชิ้นส่วนที่ 1">1</li>
                    <li class="scroll-slot" id="secondFragmentSlot" aria-label="ชิ้นส่วนที่ 2 ยังไม่พบ">2</li>
                    <li class="scroll-slot" aria-label="ชิ้นส่วนที่ 3">3</li>
                    <li class="scroll-slot" aria-label="ชิ้นส่วนที่ 4">4</li>
                    <li class="scroll-slot" aria-label="ชิ้นส่วนที่ 5">5</li>
                </ol>
            </aside>

            <img class="hero-character" src="${characterImage}" alt="ผู้กล้า">
            <div class="head-target" id="headTarget" role="region" aria-label="พื้นที่วางความคิดที่เลือก">
                <span class="target-prompt" id="targetPrompt">วางความคิด<br>ตรงนี้</span>
                <span class="target-thought" id="targetThought" hidden></span>
            </div>

            <section class="thought-clouds" id="thoughtClouds" aria-label="เลือกความคิดที่เกิดขึ้น">
                ${thoughtOptions.map((thought, index) => `
                    <button class="thought-card thought-card-${index + 1}" type="button"
                        draggable="true" data-thought-index="${index}" aria-pressed="false">
                        <span>${thought}</span>
                    </button>
                `).join("")}
            </section>

            <p class="thought-status" id="thoughtStatus" role="status" aria-live="polite" tabindex="-1">
                แตะข้อความเพื่อเลือก หรือใช้เมาส์ลากไปวางบนศีรษะ
            </p>
            <button class="thought-confirm" id="confirmThought" type="button" disabled>ยืนยันความคิดนี้</button>
            <div class="thought-fragment" id="thoughtFragment" aria-hidden="true" hidden></div>

            <div class="storyboard-overlay" id="storyboardOverlay" hidden></div>
            <img class="light-character" id="lightCharacter" src="assets/images/characters/light.png" alt="" hidden>
            <section class="storyboard-dialog" id="storyboardDialog" role="dialog"
                aria-modal="true" aria-labelledby="dialogTitle" hidden>
                <p class="dialog-speaker">Light</p>
                <h2 id="dialogTitle">ความคิดกำลังพยายามช่วยเรา</h2>
                <p>หลังเหตุการณ์หนึ่งเกิดขึ้น จิตใจอาจสร้างทั้งคำถาม คำเตือน และเรื่องราวเกี่ยวกับสิ่งที่จะเกิดขึ้นต่อไป</p>
                <p>ความคิดเหล่านี้อาจกำลังพยายามช่วย <span id="playerNameInDialog"></span> ปกป้องเพื่อน แต่ทุกความคิดไม่จำเป็นต้องเป็นความจริง หรือเป็นคำสั่งที่ต้องทำตามทันที</p>
                <p class="fragment-message">การสังเกตเห็นความคิดเป็นจุดเริ่มต้นของการดูแลตนเอง ช่วยให้เรามองความคิดเป็นสิ่งที่กำลังเกิดขึ้นในจิตใจ แทนที่จะถูกความคิดบงการหรือควบคุมเราไปโดยไม่ทันรู้ตัว</p>
                <p class="fragment-found" id="fragmentFoundMessage">พบชิ้นส่วนความเข้าใจ 2/5</p>
                <a class="dialog-next" href="#09-minigame1-third">เดินทางต่อ</a>
            </section>
        </main>
    `;

    const thoughtGame = container.querySelector("#thoughtGame");
    const thoughtCards = Array.from(thoughtGame.querySelectorAll(".thought-card"));
    const headTarget = thoughtGame.querySelector("#headTarget");
    const targetPrompt = thoughtGame.querySelector("#targetPrompt");
    const targetThought = thoughtGame.querySelector("#targetThought");
    const thoughtStatus = thoughtGame.querySelector("#thoughtStatus");
    const confirmButton = thoughtGame.querySelector("#confirmThought");
    const fragment = thoughtGame.querySelector("#thoughtFragment");
    const fragmentSlot = thoughtGame.querySelector("#secondFragmentSlot");
    const overlay = thoughtGame.querySelector("#storyboardOverlay");
    const lightCharacter = thoughtGame.querySelector("#lightCharacter");
    const dialog = thoughtGame.querySelector("#storyboardDialog");
    const closeDialogButton = thoughtGame.querySelector("#closeDialog");
    const continueLink = thoughtGame.querySelector(".dialog-next");
    let selectedThoughtIndex = -1;
    let sequenceStarted = false;
    let resultShown = false;
    let resultTimeout;

    thoughtGame.querySelector("#playerNameInDialog").textContent = playerName || "ผู้กล้า";

    function selectThought(index) {
        if (sequenceStarted || !thoughtOptions[index]) return;

        selectedThoughtIndex = index;
        thoughtCards.forEach((card, cardIndex) => {
            const isSelected = cardIndex === index;
            card.classList.toggle("selected", isSelected);
            card.setAttribute("aria-pressed", String(isSelected));
        });
        targetPrompt.hidden = true;
        targetThought.hidden = false;
        targetThought.textContent = thoughtOptions[index];
        headTarget.classList.add("has-thought");
        confirmButton.disabled = false;
        thoughtStatus.textContent = "เลือกได้อีกครั้งหากต้องการเปลี่ยน ก่อนกดยืนยัน";
    }

    thoughtCards.forEach((card, index) => {
        card.addEventListener("click", () => selectThought(index));
        card.addEventListener("dragstart", (event) => {
            if (sequenceStarted) {
                event.preventDefault();
                return;
            }
            event.dataTransfer.setData("text/plain", String(index));
            event.dataTransfer.effectAllowed = "copy";
            headTarget.classList.add("drop-ready");
        });
        card.addEventListener("dragend", () => {
            headTarget.classList.remove("drop-ready", "drag-over");
        });
    });

    headTarget.addEventListener("dragover", (event) => {
        if (sequenceStarted) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "copy";
        headTarget.classList.add("drag-over");
    });
    headTarget.addEventListener("dragleave", () => {
        headTarget.classList.remove("drag-over");
    });
    headTarget.addEventListener("drop", (event) => {
        event.preventDefault();
        headTarget.classList.remove("drop-ready", "drag-over");
        const index = Number(event.dataTransfer.getData("text/plain"));
        if (Number.isInteger(index)) selectThought(index);
    });

    function revealResult() {
        if (resultShown) return;
        resultShown = true;
        window.clearTimeout(resultTimeout);
        fragment.hidden = true;
        fragmentSlot.classList.add("found");
        fragmentSlot.setAttribute("aria-label", "พบชิ้นส่วนที่ 2");
        thoughtGame.classList.add("showing-result");
        overlay.hidden = false;
        lightCharacter.hidden = false;
        dialog.hidden = false;
        closeDialogButton.focus();
    }

    confirmButton.addEventListener("click", () => {
        if (sequenceStarted || selectedThoughtIndex < 0) return;

        sequenceStarted = true;
        thoughtStatus.textContent = "ความคิดกลายเป็นชิ้นส่วนแสงและกำลังเข้าสู่ม้วนคัมภีร์";
        thoughtCards.forEach((card) => {
            card.disabled = true;
            card.draggable = false;
        });
        confirmButton.disabled = true;
        confirmButton.hidden = true;

        const selectedCard = thoughtCards[selectedThoughtIndex];
        const cardBounds = selectedCard.getBoundingClientRect();
        const slotBounds = fragmentSlot.getBoundingClientRect();
        const startX = cardBounds.left + cardBounds.width / 2;
        const startY = cardBounds.top + cardBounds.height / 2;
        fragment.textContent = thoughtOptions[selectedThoughtIndex];
        fragment.style.left = `${startX}px`;
        fragment.style.top = `${startY}px`;
        fragment.style.setProperty("--fly-x", `${slotBounds.left + slotBounds.width / 2 - startX}px`);
        fragment.style.setProperty("--fly-y", `${slotBounds.top + slotBounds.height / 2 - startY}px`);
        fragment.hidden = false;
        window.requestAnimationFrame(() => fragment.classList.add("flying"));
        fragment.addEventListener("animationend", revealResult, { once: true });
        resultTimeout = window.setTimeout(revealResult, 1600);
    });

    closeDialogButton.addEventListener("click", () => {
        dialog.hidden = true;
        overlay.hidden = true;
        lightCharacter.hidden = true;
        thoughtGame.classList.remove("showing-result");
        thoughtStatus.textContent = "พบชิ้นส่วนความเข้าใจ 2/5 แล้ว";
        thoughtStatus.focus();
    });

    dialog.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeDialogButton.click();
        } else if (event.key === "Tab") {
            if (event.shiftKey && document.activeElement === closeDialogButton) {
                event.preventDefault();
                continueLink.focus();
            } else if (!event.shiftKey && document.activeElement === continueLink) {
                event.preventDefault();
                closeDialogButton.focus();
            }
        }
    });
}
