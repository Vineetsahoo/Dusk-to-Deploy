class MotionController {
    constructor() {
        this.body = document.body;
        this.mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        this.revealTargets = document.querySelectorAll(".reveal-on-scroll");
        this.observer = null;
        this.onMotionPreferenceChange = (event) => {
            this.applyMotionPreference(event.matches);
            this.setupRevealObserver(event.matches);
        };
        this.init();
    }

    init() {
        const prefersReducedMotion = this.mediaQuery.matches;
        this.applyMotionPreference(prefersReducedMotion);
        this.setupRevealObserver(prefersReducedMotion);

        if (typeof this.mediaQuery.addEventListener === "function") {
            this.mediaQuery.addEventListener("change", this.onMotionPreferenceChange);
            return;
        }

        this.mediaQuery.addListener(this.onMotionPreferenceChange);
    }

    applyMotionPreference(prefersReducedMotion) {
        this.body.classList.toggle("reduced-motion", prefersReducedMotion);
    }

    setupRevealObserver(prefersReducedMotion) {
        if (this.observer) {
            this.observer.disconnect();
            this.observer = null;
        }

        if (prefersReducedMotion) {
            this.revealTargets.forEach((element) => element.classList.add("is-visible"));
            return;
        }

        this.observer = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) {
                        return;
                    }

                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                });
            },
            {
                root: null,
                rootMargin: "0px 0px -10% 0px",
                threshold: 0.15
            }
        );

        this.revealTargets.forEach((element) => {
            element.classList.remove("is-visible");
            this.observer.observe(element);
        });
    }
}

function initScreenLoader() {
    const loader = document.getElementById("screen-loader");
    const minDisplayMs = 2000;
    const startTime = performance.now();

    if (!loader) {
        return;
    }

    document.body.classList.add("is-loading");

    const hideLoader = () => {
        if (loader.classList.contains("is-hidden")) {
            return;
        }

        loader.classList.add("is-hidden");
        document.body.classList.remove("is-loading");

        window.setTimeout(() => {
            loader.remove();
        }, 650);
    };

    const finishLoading = () => {
        const elapsed = performance.now() - startTime;
        const waitTime = Math.max(0, minDisplayMs - elapsed);
        window.setTimeout(hideLoader, waitTime);
    };

    if (document.readyState === "complete") {
        finishLoading();
    } else {
        window.addEventListener("load", finishLoading, { once: true });
    }

    window.setTimeout(hideLoader, minDisplayMs + 2500);
}

document.addEventListener("DOMContentLoaded", () => {
    initScreenLoader();
    new MotionController();
});
