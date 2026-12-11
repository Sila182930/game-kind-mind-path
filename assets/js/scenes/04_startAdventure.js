export function render(container) {
    container.innerHTML = "<img class=\"bg\" id=\"background\" src=\"assets/images/04_Start_Adventure/BG.jpg\" alt=\"\">\n    <section class=\"story-panel\" id=\"introPanel\" aria-live=\"polite\">\n        <p id=\"introText\"></p>\n    </section>\n    <section class=\"story-panel final-panel\" id=\"finalPanel\" aria-live=\"polite\" hidden>\n        <p id=\"finalText\"></p>\n        <a href=\"#05-sapan-break\"><p class=\"continue-prompt\">กดเพื่อดำเนินการต่อ</p></a>\n    </section>\n    \n    ";

    const queryName = sessionStorage.getItem("playerName");
            const playerName = queryName && queryName.trim() ? queryName.trim() : "à¸œà¸¹à¹‰à¸à¸¥à¹‰à¸²";
            const background = document.getElementById("background");
            const introPanel = document.getElementById("introPanel");
            const finalPanel = document.getElementById("finalPanel");

            document.getElementById("introText").textContent =
                `${playerName} และทีมได้รับภารกิจให้เดินทางไปสู่ดินแดนแห่งความสุข เพื่อตามหาหัวใจแห่งความสุข`;
            document.getElementById("finalText").textContent =
                `Light, Stress, Fear และ Blues คือเพื่อนร่วมทางของ ${playerName} ในภารกิจตามหา หัวใจแห่งความสุข
แต่ละคนมีนิสัยและมุมมองที่แตกต่างกัน ตลอดการผจญภัย เพื่อนแต่ละคนอาจเสียสมดุลเมื่อต้องเผชิญกับบททดสอบ หน้าที่ของผู้กล้าไม่ใช่การกำจัดหรือทอดทิ้งพวกเขา แต่คือการเรียนรู้ว่าจะอยู่ร่วมกันอย่างไร จนค้นหัวใจแห่งความสุข`;

            window.setTimeout(() => {
                background.classList.add("fade-out");
            }, 5000);

            background.addEventListener("transitionend", (event) => {
                if (event.propertyName !== "opacity") {
                    return;
                }

                introPanel.hidden = true;
                finalPanel.hidden = false;
            });
}
