(function () {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "fullscreen-toggle";
    button.setAttribute("aria-label", "ขยายเต็มหน้าจอ");
    button.title = "ขยายเต็มหน้าจอ";
    button.textContent = "\u26f6";

    const isFullscreen = () => Boolean(
        document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.msFullscreenElement
    );

    function updateButton() {
        const active = isFullscreen();
        button.textContent = active ? "\u2715" : "\u26f6";
        button.setAttribute("aria-label", active ? "ออกจากโหมดเต็มหน้าจอ" : "ขยายเต็มหน้าจอ");
        button.title = active ? "ออกจากโหมดเต็มหน้าจอ" : "ขยายเต็มหน้าจอ";
    }

    async function toggleFullscreen() {
        try {
            if (!isFullscreen()) {
                const root = document.documentElement;
                if (root.requestFullscreen) await root.requestFullscreen();
                else if (root.webkitRequestFullscreen) await root.webkitRequestFullscreen();
                else if (root.msRequestFullscreen) await root.msRequestFullscreen();
            } else if (document.exitFullscreen) {
                await document.exitFullscreen();
            } else if (document.webkitExitFullscreen) {
                await document.webkitExitFullscreen();
            } else if (document.msExitFullscreen) {
                await document.msExitFullscreen();
            }
        } catch (error) {
            button.title = "ไม่สามารถขยายเต็มหน้าจอได้";
        }
    }

    button.addEventListener("click", toggleFullscreen);
    document.addEventListener("fullscreenchange", updateButton);
    document.addEventListener("webkitfullscreenchange", updateButton);
    document.body.appendChild(button);
})();
