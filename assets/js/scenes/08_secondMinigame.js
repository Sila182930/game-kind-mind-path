export function render(container) {
    container.innerHTML = "<img class=\"bg\" src=\"assets/images/08_second_minigame/bg.png\" alt=\"\">\n    <div class=\"minigame\">\n        <img class=\"character\" src=\"assets/images/characters/01_create_character/c_boy.png\" alt=\"\">\n    </div>\n    <div class=\"thought-clouds\" id=\"thoughtClouds\" aria-label=\"à¸„à¸§à¸²à¸¡à¸„à¸´à¸”à¸‚à¸­à¸‡à¸œà¸¹à¹‰à¸à¸¥à¹‰à¸²\">\n        <button class=\"thought-cloud thought-one\" type=\"button\"><span class=\"thought-label\">à¹€à¸žà¸·à¹ˆà¸­à¸™à¸ˆà¸°à¹€à¸›à¹‡à¸™à¸­à¸°à¹„à¸£à¸«à¸£à¸·à¸­à¹€à¸›à¸¥à¹ˆà¸²</span></button>\n        <button class=\"thought-cloud thought-two\" type=\"button\"><span class=\"thought-label\">à¸•à¹‰à¸­à¸‡à¸£à¸µà¸šà¹„à¸›à¸•à¸²à¸¡à¸«à¸²à¸—à¸¸à¸à¸„à¸™</span></button>\n        <button class=\"thought-cloud thought-three\" type=\"button\"><span class=\"thought-label\">à¸–à¹‰à¸²à¹„à¸›à¹„à¸¡à¹ˆà¸—à¸±à¸™à¸ˆà¸°à¸—à¸³à¸­à¸¢à¹ˆà¸²à¸‡à¹„à¸£</span></button>\n    </div>";

    const thoughtClouds = document.getElementById("thoughtClouds");

            thoughtClouds.querySelectorAll(".thought-cloud").forEach((cloud) => {
                cloud.addEventListener("click", () => {
                    thoughtClouds.classList.add("settled");
                });
            });
}
