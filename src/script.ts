class MotionController {
  private readonly body: HTMLElement;
  private readonly mediaQuery: MediaQueryList;
  private observer: IntersectionObserver | null = null;
  private readonly revealTargets: NodeListOf<HTMLElement>;

  constructor() {
    this.body = document.body;
    this.mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.revealTargets = document.querySelectorAll<HTMLElement>(".reveal-on-scroll");
    this.init();
  }

  private init(): void {
    const prefersReducedMotion = this.mediaQuery.matches;
    this.applyMotionPreference(prefersReducedMotion);
    this.setupRevealObserver(prefersReducedMotion);

    if (typeof this.mediaQuery.addEventListener === "function") {
      this.mediaQuery.addEventListener("change", this.onMotionPreferenceChange);
      return;
    }

    this.mediaQuery.addListener(this.onMotionPreferenceChange);
  }

  private readonly onMotionPreferenceChange = (event: MediaQueryListEvent): void => {
    this.applyMotionPreference(event.matches);
    this.setupRevealObserver(event.matches);
  };

  private applyMotionPreference(prefersReducedMotion: boolean): void {
    this.body.classList.toggle("reduced-motion", prefersReducedMotion);
  }

  private setupRevealObserver(prefersReducedMotion: boolean): void {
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
      this.observer?.observe(element);
    });
  }
}

function initScreenLoader(): void {
  const loader = document.getElementById("screen-loader");
  const minDisplayMs = 5000;
  const startTime = performance.now();

  if (!loader) {
    return;
  }

  document.body.classList.add("is-loading");

  const hideLoader = (): void => {
    if (loader.classList.contains("is-hidden")) {
      return;
    }

    loader.classList.add("is-hidden");
    document.body.classList.remove("is-loading");

    window.setTimeout(() => {
      loader.remove();
    }, 650);
  };

  const finishLoading = (): void => {
    const elapsed = performance.now() - startTime;
    const waitTime = Math.max(0, minDisplayMs - elapsed);
    window.setTimeout(hideLoader, waitTime);
  };

  if (document.readyState === "complete") {
    finishLoading();
  } else {
    window.addEventListener("load", finishLoading, { once: true });
  }

  // Fallback so loader never gets stuck.
  window.setTimeout(hideLoader, minDisplayMs + 2500);
}

document.addEventListener("DOMContentLoaded", () => {
  initScreenLoader();
  new MotionController();
});
