export function render(container) {
    container.innerHTML = `
        <img class="bg" src="assets/images/03_meeting_friend/BG.jpg" alt="Scene 3">
        <div class="info" id="friends">
            <img class="friend friend-light" src="assets/images/03_meeting_friend/Light.png" alt="Light" data-name="Light">
            <img class="friend friend-stress" src="assets/images/03_meeting_friend/Stress.png" alt="Stress" data-name="Stress">
            <img class="friend friend-fear" src="assets/images/03_meeting_friend/Fear.png" alt="Fear" data-name="Fear">
            <img class="friend friend-blues" src="assets/images/03_meeting_friend/Blues.png" alt="Blues" data-name="Blues">
        </div>
        <section class="story-panel" id="storyPanel" aria-live="polite" hidden>
            <h2 id="storyTitle">เพื่อนร่วมทาง</h2>
            <p id="storyText"></p>
        </section>
    `;

    const friends = Array.from(document.querySelectorAll(".friend"));
            const storyPanel = document.getElementById("storyPanel");
            const storyTitle = document.getElementById("storyTitle");
            const storyText = document.getElementById("storyText");
            const descriptions = {
                Light: "เพื่อนร่วมทางที่ช่วยให้มีนิสัยสงบ ช่างสังเกต และใส่ใจสิ่งที่เกิดขึ้นรอบตัว ไม่รีบร้อนตัดสินว่าความคิดหรือความรู้สึกใดดีหรือไม่ดี สามารถรับรู้ความเปลี่ยนแปลงของร่างกายและจิตใจโดยไม่ตื่นตระหนก เมื่อเผชิญปัญหามักหยุดสังเกตสิ่งที่เกิดขึ้นก่อนเลือกว่าจะตอบสนองอย่างไร",
                Stress: "เพื่อนร่วมทางที่มีนิสัยเร่งรีบ รู้สึกกดดันและต้องตื่นตัวอยู่ตลอดเวลา ร่างกายตึงเครียด เหนื่อยล้าง่าย และมักหยุดคิดถึงเรื่องที่ค้างคาใจไม่ได้",
                Fear: "เพื่อนร่วมทางที่มีนิสัยขี้กังวลและระแวดระวังสิ่งรอบตัว มักคิดถึงเหตุการณ์ร้ายที่อาจเกิดขึ้น รู้สึกไม่มั่นใจเมื่อต้องเผชิญความไม่แน่นอน หัวใจเต้นเร็ว และกระวนกระวายจนอยู่นิ่งได้ยาก",
                Blues: "เพื่อนร่วมทางที่มีนิสัยเงียบขรึมและเก็บตัว รู้สึกเศร้าหมอง อ่อนล้า และไม่ค่อยมีแรงทำอะไร สิ่งที่เคยสนุกกลับไม่น่าสนใจเหมือนเดิม มักคิดถึงเรื่องที่ผิดหวังหรือสูญเสีย และอยากอยู่ตามลำพัง"
            };

            friends.forEach((friend) => {
                friend.addEventListener("animationstart", (event) => {
                    if (event.animationName !== "bounce-in") {
                        return;
                    }

                    storyTitle.textContent = friend.dataset.name;
                    storyText.textContent = descriptions[friend.dataset.name];
                    storyPanel.hidden = false;

                    if (friend.classList.contains("friend-blues")) {
                        window.setTimeout(() => {
                            window.location.hash = "#04-start-adventure";
                        }, 7000);
                    }
                });
            });
}
