export async function preloadImages(paths) {
    await Promise.all(paths.map((src) => new Promise((resolve) => {
        const image = new Image();
        image.onload = resolve;
        image.onerror = resolve;
        image.src = src;
    })));
}

export async function preloadSceneImages(container) {
    const paths = Array.from(container.querySelectorAll("img[src]"), (image) => image.getAttribute("src"));
    await preloadImages(paths);
}
