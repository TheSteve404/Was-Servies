
(() => {
    // skinview3d automatisch laden
    const ENGINE_URL =
        "https://cdn.jsdelivr.net/npm/skinview3d@3.4.2/bundles/skinview3d.bundle.js";

    // Standard-Skin: Steve
    const DEFAULT_SKIN =
        "https://crafatar.com/skins/8667ba71b85a4004af54457a9734eed7";

    // Mausposition im Browserfenster
    let mouseX = 0;
    let mouseY = 0;

    window.addEventListener("pointermove", event => {
        mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        mouseY = (event.clientY / window.innerHeight) * 2 - 1;
    });

    // Engine nur einmal laden
    function loadEngine() {
        if (window.skinview3d) {
            return Promise.resolve();
        }

        if (window.playerEngineLoading) {
            return window.playerEngineLoading;
        }

        window.playerEngineLoading = new Promise((resolve, reject) => {
            const script = document.createElement("script");

            script.src = ENGINE_URL;

            script.onload = resolve;
            script.onerror = reject;

            document.head.appendChild(script);
        });

        return window.playerEngineLoading;
    }

    // Alle .Player-Elemente erstellen
    async function initializePlayers() {
        await loadEngine();

        document.querySelectorAll(".Player").forEach(element => {
            if (element.dataset.playerReady) return;

            element.dataset.playerReady = "true";

            const canvas = document.createElement("canvas");
            element.appendChild(canvas);

            const viewer = new skinview3d.SkinViewer({
                canvas: canvas,
                width: 200,
                height: 300,
                skin: DEFAULT_SKIN,
                enableControls: false,
                fov: 40,
                zoom: 0.8
            });

            // Alles statisch halten
            viewer.autoRotate = false;
            viewer.animation = null;
            viewer.controls.enabled = false;

            // Größe an das HTML-Element anpassen
            function resize() {
                const rect = element.getBoundingClientRect();

                viewer.width = Math.max(1, Math.round(rect.width));
                viewer.height = Math.max(1, Math.round(rect.height));
            }

            const observer = new ResizeObserver(resize);
            observer.observe(element);
            resize();

            // Nur den Kopf zum Cursor drehen
            const head = viewer.playerObject.skin.head;

            let lastTime = performance.now();

            function updateHead(time) {
                if (!element.isConnected) {
                    observer.disconnect();
                    viewer.dispose();
                    return;
                }

                const delta = Math.min((time - lastTime) / 1000, 0.05);
                lastTime = time;

                const smooth = 1 - Math.exp(-delta * 10);

                const targetYaw = mouseX * 0.65;
                const targetPitch = mouseY * 0.35;

                head.rotation.y +=
                    (targetYaw - head.rotation.y) * smooth;

                head.rotation.x +=
                    (targetPitch - head.rotation.x) * smooth;

                requestAnimationFrame(updateHead);
            }

            requestAnimationFrame(updateHead);
        });
    }

    // Warten, bis HTML geladen ist
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initializePlayers);
    } else {
        initializePlayers();
    }
})();
