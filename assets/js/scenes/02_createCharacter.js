export function render(container) {
    container.innerHTML = "<img class=\"bg\" src=\"assets/images/02_create_character/01.jpg\" alt=\"Scene 2\">\n    <main class=\"character-menu\" aria-label=\"Scene 2\">\n        <section class=\"gender-panel\" aria-labelledby=\"genderTitle\">\n            <h1 class=\"gender-title\" id=\"genderTitle\">เลือกเพศ</h1>\n            <div class=\"gender-options\">\n                <button class=\"gender-option girl\" type=\"button\" aria-label=\"option girl\" aria-pressed=\"false\">\n                    <img src=\"assets/images/02_create_character/girl.png\" alt=\"girl\">\n                </button>\n                <button class=\"gender-option boy\" type=\"button\" aria-label=\"option boy\" aria-pressed=\"false\">\n                    <img src=\"assets/images/02_create_character/boy.png\" alt=\"boy\">\n                </button>\n            </div>\n        </section>\n        <button class=\"start\" type=\"button\" aria-label=\"start\">\n            <img src=\"assets/images/02_create_character/start.png\" alt=\"start\">\n        </button>\n        <p class=\"selection-warning\" id=\"selectionWarning\" role=\"alert\" hidden>กรุณาเลือกเพศก่อน</p>\n    </main>\n    <img class=\"character-preview\" id=\"characterPreview\" alt=\"\" hidden>\n    <div class=\"name-modal\" id=\"nameModal\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"nameTitle\" aria-describedby=\"nameDescription\" hidden>\n        <form class=\"name-panel\" id=\"nameForm\">\n            <button class=\"name-close\" id=\"closeNameModal\" type=\"button\" aria-label=\"close\">X</button>\n            <h1 id=\"nameTitle\">ตั้งชื่อนักผจญภัย</h1>\n            <p id=\"nameDescription\">จารึกชื่อของคุณลงในตำนาน ก่อนออกเดินทางสู่โลกแฟนตาซี</p>\n            <label for=\"characterName\">ชื่อตัวละคร </label>\n            <input id=\"characterName\" name=\"characterName\" type=\"text\" maxlength=\"24\" placeholder=\"พิมชื่อที่ต้องการ...\" autocomplete=\"off\" required>\n            <div class=\"name-actions\">\n                <button class=\"name-cancel\" id=\"cancelName\" type=\"button\">ย้อนกลับ</button>\n                <button class=\"name-submit\" type=\"submit\">ยืนยันชื่อ</button>\n            </div>\n        </form>\n    </div>\n    \n    ";

    const characters = container.querySelectorAll(".girl, .boy");
    const characterPreview = container.querySelector("#characterPreview");
    const startImage = container.querySelector(".start");
    const nameModal = container.querySelector("#nameModal");
    const nameForm = container.querySelector("#nameForm");
    const characterName = container.querySelector("#characterName");
    const selectionWarning = container.querySelector("#selectionWarning");
    let selectedCharacter = "";

    function selectCharacter(character) {
        characters.forEach((option) => {
            const isSelected = option === character;
            option.classList.toggle("selected", isSelected);
            option.setAttribute("aria-pressed", String(isSelected));
        });
        selectionWarning.hidden = true;
        selectedCharacter = character.classList.contains("girl") ? "girl" : "boy";
        characterPreview.src = `assets/images/characters/c_${selectedCharacter}.png`;
        characterPreview.alt = `${selectedCharacter} character preview`;
        characterPreview.hidden = false;
    }

    characters.forEach((character) => {
        character.addEventListener("click", () => selectCharacter(character));
    });

    function openNameModal() {
        if (!selectedCharacter) {
            selectionWarning.hidden = false;
            return;
        }
        nameModal.hidden = false;
        characterName.focus();
    }

    function closeNameModal() {
        nameModal.hidden = true;
        startImage.focus();
    }

    startImage.addEventListener("click", openNameModal);
    container.querySelector("#closeNameModal").addEventListener("click", closeNameModal);
    container.querySelector("#cancelName").addEventListener("click", closeNameModal);
    nameModal.addEventListener("click", (event) => {
        if (event.target === nameModal) {
            closeNameModal();
        }
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !nameModal.hidden) {
            closeNameModal();
        }
    });
    nameForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const playerName = characterName.value.trim();
        if (!playerName || !selectedCharacter) {
            characterName.focus();
            return;
        }
        window.gameState?.setPlayer({ name: playerName, gender: selectedCharacter });
        window.location.hash = "#03-meeting-friend";
    });
}
