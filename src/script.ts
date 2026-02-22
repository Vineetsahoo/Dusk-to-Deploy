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

document.addEventListener("DOMContentLoaded", () => {
  new MotionController();
});
