export function render(container) {
    container.innerHTML = "<div class=\"story\">\n        <img class=\"frame\" src=\"assets/images/06_Player_Fall/Frame.png\" alt=\"\">\n        <img class=\"imgstory img1\" src=\"assets/images/06_Player_Fall/1.png\" alt=\"\">\n        <img class=\"imgstory img2\" src=\"assets/images/06_Player_Fall/2.png\" alt=\"\">\n        <img class=\"imgstory img3\" src=\"assets/images/06_Player_Fall/3.png\" alt=\"\">\n        <img class=\"imgstory img4\" src=\"assets/images/06_Player_Fall/4.png\" alt=\"\">\n        <img class=\"imgstory img5\" src=\"assets/images/06_Player_Fall/5.png\" alt=\"\">\n        <img class=\"imgstory img6\" src=\"assets/images/06_Player_Fall/6.png\" alt=\"\">\n        <img class=\"imgstory img7\" src=\"assets/images/06_Player_Fall/7.png\" alt=\"\">\n        <img class=\"imgstory img8\" src=\"assets/images/06_Player_Fall/8.png\" alt=\"\">\n    </div>\n    <section class=\"story-popup\" id=\"storyPopup\" role=\"dialog\" aria-label=\"à¹€à¸£à¸·à¹ˆà¸­à¸‡à¸£à¸²à¸§à¸«à¸¥à¸±à¸‡à¸•à¸à¸ˆà¸²à¸à¸ªà¸°à¸žà¸²à¸™\" aria-live=\"polite\" hidden>\n        <p>ผู้กล้า Light Press, Fire, Blues ตกลงจากสะพานต่างคนต่างกระเด็นไปคนละทิศละทาง</p>\n        <p>ผู้กล้าเดินตามทางน้ำมา ยิ่งเดินไกล ก็ยิ่งกลัว ผู้เล่นทั้งรู้สึกตกใจ กลัว กังวล เป็นห่วงเพื่อน ผู้เล่นเดินจน Light ผู้เล่นก็โล่งใจและพยายามจะเร่งให้ Light ไปพร้อมกับตัวเอง</p>\n        <p>Light ห้ามผู้กล้าไว้ พร้อมบอกว่ายิ่งเร่ง ยิ่งแย่นะ ค่อยกลับมาดูก่อนว่าตอนนี้เกิดอะไรขึ้นกับเธอบ้างนะ</p>\n        <a class=\"continue-prompt\" href=\"#07-first-minigame\">กดเพื่อดำเนินการต่อ­</a>\n    </section>\n    \n    ";

    const lastImage = document.querySelector(".img8");
            const storyPopup = document.getElementById("storyPopup");

            lastImage.addEventListener("animationend", (event) => {
                if (event.animationName !== "bounce-in") {
                    return;
                }

                window.setTimeout(() => {
                    storyPopup.hidden = false;
                }, 5000);
            });
}
