export function render(container) {
    container.innerHTML = `
        <img class="bg" src="assets/images/07_minigame1_First/BG.png" alt="">
        <img class="img_minigame sapan" src="assets/images/07_minigame1_First/sapan.png" alt="Bridge – Click to show options" role="button" tabindex="0" aria-expanded="false">
        <div class="choice" hidden>
            <img class="minigame img1" src="assets/images/07_minigame1_First/1.png" alt="Component of understanding" role="button" tabindex="0" aria-label="Select a component of understanding">
            <img class="minigame img2" src="assets/images/07_minigame1_First/2.png" alt="">
            <img class="minigame img3" src="assets/images/07_minigame1_First/3.png" alt="">
        </div>
        <img class="took" src="assets/images/07_minigame1_First/4.png" alt="Understanding Component 1">
        <div class="screen-fade" id="screenFade"></div>
        <img class="light-character" id="lightCharacter" src="assets/images/characters/light.png" alt="Light" hidden>
        <section class="narration" id="narration" role="dialog" aria-label="Description Light" aria-live="polite" hidden>
            <p>Light: สิ่งที่เกิดขึ้นจริงคือ สะพานถล่มและทุกคนพลัดออกจากกัน</p>
            <p>ส่วนเรื่องที่ว่าจะเกิดอะไรต่อไป ใครจะเป็นอันตราย หรือเราจะช่วยทุกคนได้หรือไม่ เป็นสิ่งที่จิตใจอาจคิดเติมต่อจากความเป็นจริงที่เกิดขึ้น การมองโลกตามเป็นจริงจะช่วยให้เรารับมือกับเรื่องต่างๆ ได้ดีมากขึ้น</p>
            <p class="fragment-found">พบชิ้นส่วนความเข้าใจ 1/5</p>
            <a class="continue-prompt" href="#08-minigame1-second">กดเพื่อดำเนินการต่อ</a>
        </section>
    `;

    const sapan = document.querySelector(".sapan");
            const choices = document.querySelector(".choice");
            const firstChoice = document.querySelector(".img1");
            const foundFragment = document.querySelector(".took");
            const screenFade = document.getElementById("screenFade");
            const lightCharacter = document.getElementById("lightCharacter");
            const narration = document.getElementById("narration");
            let sequenceStarted = false;
            let sapanPixelData = null;

            function prepareSapanHitArea() {
                const canvas = document.createElement("canvas");
                canvas.width = sapan.naturalWidth;
                canvas.height = sapan.naturalHeight;

                const context = canvas.getContext("2d", { willReadFrequently: true });
                if (!context) {
                    throw new Error("Unable to create a canvas for Sapan hit testing.");
                }

                context.drawImage(sapan, 0, 0);
                sapanPixelData = context.getImageData(0, 0, canvas.width, canvas.height).data;
            }

            function isOverSapan(event) {
                if (!sapanPixelData) {
                    return false;
                }

                const bounds = sapan.getBoundingClientRect();
                const x = Math.floor((event.clientX - bounds.left) * sapan.naturalWidth / bounds.width);
                const y = Math.floor((event.clientY - bounds.top) * sapan.naturalHeight / bounds.height);
                if (x < 0 || y < 0 || x >= sapan.naturalWidth || y >= sapan.naturalHeight) {
                    return false;
                }

                return sapanPixelData[(y * sapan.naturalWidth + x) * 4 + 3] > 16;
            }

            if (sapan.complete && sapan.naturalWidth > 0) {
                prepareSapanHitArea();
            } else {
                sapan.addEventListener("load", prepareSapanHitArea, { once: true });
                sapan.addEventListener("error", () => {
                    throw new Error("Unable to load Sapan.png for hit testing.");
                }, { once: true });
            }

            function revealChoices() {
                if (choices.hidden) {
                    choices.hidden = false;
                    choices.classList.add("bounce-in");
                }
                sapan.setAttribute("aria-expanded", "true");
            }

            function finishChoiceFade(event) {
                if (event.propertyName !== "opacity") {
                    return;
                }

                firstChoice.removeEventListener("transitionend", finishChoiceFade);
                foundFragment.classList.add("revealed");
                window.setTimeout(() => {
                    screenFade.addEventListener("transitionend", (fadeEvent) => {
                        if (fadeEvent.propertyName === "opacity") {
                            lightCharacter.hidden = false;
                            window.requestAnimationFrame(() => {
                                lightCharacter.classList.add("visible");
                            });
                            narration.hidden = false;
                        }
                    }, { once: true });
                    screenFade.classList.add("visible");
                }, 5000);
            }

            function chooseFirstFragment() {
                if (sequenceStarted) {
                    return;
                }

                sequenceStarted = true;
                choices.classList.add("interaction-locked");
                firstChoice.tabIndex = -1;
                firstChoice.classList.add("selected");

                window.setTimeout(() => {
                    firstChoice.classList.remove("selected");
                    firstChoice.addEventListener("transitionend", finishChoiceFade);
                    firstChoice.classList.add("fading");
                }, 1000);
            }

            sapan.addEventListener("pointermove", (event) => {
                sapan.classList.toggle("bridge-hovered", isOverSapan(event));
            });
            sapan.addEventListener("pointerleave", () => {
                sapan.classList.remove("bridge-hovered");
            });
            sapan.addEventListener("click", (event) => {
                if (event.detail === 0 || isOverSapan(event)) {
                    revealChoices();
                }
            });
            sapan.addEventListener("keydown", (event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    revealChoices();
                }
            });

            firstChoice.addEventListener("click", chooseFirstFragment);
            firstChoice.addEventListener("keydown", (event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    chooseFirstFragment();
                }
            });
}
