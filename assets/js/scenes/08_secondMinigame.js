export function render(container) {
    container.innerHTML = `
        <img class="bg" src="assets/images/07_First_minigame/BG.png" alt="">
        <div class="minigame">
            <img class="character" src="assets/images/characters/c_boy.png" alt="">
        </div>
        <div class="thought-clouds" id="thoughtClouds" aria-label="The thoughts of the brave">
            <button class="thought-cloud thought-one" type="button">
                <span class="thought-label">Would it be okay to be friends?</span>
            </button>
            <button class="thought-cloud thought-two" type="button">
                <span class="thought-label">Must hurry to go find everyone.</span>
            </button>
            <button class="thought-cloud thought-three" type="button">
                <span class="thought-label">What should I do if I don't make it in time?</span>
            </button>
        </div>
    `;

    const thoughtClouds = document.getElementById("thoughtClouds");

            thoughtClouds.querySelectorAll(".thought-cloud").forEach((cloud) => {
                cloud.addEventListener("click", () => {
                    thoughtClouds.classList.add("settled");
                });
            });
}
