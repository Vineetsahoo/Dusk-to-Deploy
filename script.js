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
    new ShaderAnimation();
    new AnimatedDock();
});

class ShaderAnimation {
    constructor() {
        this.container = document.getElementById("shader-container");
        if (!this.container) return;

        this.init();
        this.animate = this.animate.bind(this);
        this.onWindowResize = this.onWindowResize.bind(this);
        
        window.addEventListener("resize", this.onWindowResize, false);
        this.onWindowResize();
        this.animate();
    }

    init() {
        // Vertex shader
        const vertexShader = `
          void main() {
            gl_Position = vec4( position, 1.0 );
          }
        `;

        // Fragment shader
        const fragmentShader = `
          #define TWO_PI 6.2831853072
          #define PI 3.14159265359

          precision highp float;
          uniform vec2 resolution;
          uniform float time;

          void main(void) {
            vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);
            float t = time*0.05;
            float lineWidth = 0.002;

            vec3 color = vec3(0.0);
            for(int j = 0; j < 3; j++){
              for(int i=0; i < 5; i++){
                color[j] += lineWidth*float(i*i) / abs(fract(t - 0.01*float(j)+float(i)*0.01)*5.0 - length(uv) + mod(uv.x+uv.y, 0.2));
              }
            }
            
            vec3 accent = vec3(0.788, 1.0, 0.2); // Matches #c9ff33
            vec3 bg = vec3(0.035, 0.035, 0.035); // Matches #090909
            gl_FragColor = vec4(bg + color * accent, 1.0);
          }
        `;

        this.camera = new THREE.Camera();
        this.camera.position.z = 1;

        this.scene = new THREE.Scene();
        this.geometry = new THREE.PlaneGeometry(2, 2);

        this.uniforms = {
            time: { type: "f", value: 1.0 },
            resolution: { type: "v2", value: new THREE.Vector2() }
        };

        this.material = new THREE.ShaderMaterial({
            uniforms: this.uniforms,
            vertexShader: vertexShader,
            fragmentShader: fragmentShader
        });

        this.mesh = new THREE.Mesh(this.geometry, this.material);
        this.scene.add(this.mesh);

        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setPixelRatio(window.devicePixelRatio);
        
        this.container.appendChild(this.renderer.domElement);
    }

    onWindowResize() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        this.renderer.setSize(width, height);
        this.uniforms.resolution.value.x = this.renderer.domElement.width;
        this.uniforms.resolution.value.y = this.renderer.domElement.height;
    }

    animate() {
        this.animationId = requestAnimationFrame(this.animate);
        this.uniforms.time.value += 0.05;
        this.renderer.render(this.scene, this.camera);
    }
}

class AnimatedDock {
    constructor() {
        this.dock = document.querySelector('.animated-dock');
        if (!this.dock) return;
        this.items = Array.from(this.dock.querySelectorAll('.dock-item'));
        
        this.baseWidth = 40;
        this.maxWidth = 80;
        this.maxDistance = 150;
        
        this.itemsData = this.items.map(item => ({
            el: item,
            svg: item.querySelector('svg'),
            targetWidth: this.baseWidth,
            currentWidth: this.baseWidth
        }));

        this.mousePos = { x: null };
        this.isHovering = false;

        this.bindEvents();
        this.loop();
    }

    bindEvents() {
        this.dock.addEventListener('mouseenter', () => {
            this.isHovering = true;
        });

        this.dock.addEventListener('mousemove', (e) => {
            this.mousePos.x = e.clientX;
        });
        
        this.dock.addEventListener('mouseleave', () => {
            this.isHovering = false;
            this.mousePos.x = null;
        });
    }

    loop() {
        requestAnimationFrame(() => this.loop());

        this.itemsData.forEach(data => {
            if (this.isHovering && this.mousePos.x !== null) {
                const bounds = data.el.getBoundingClientRect();
                const itemCenterX = bounds.left + bounds.width / 2;
                const distance = Math.abs(this.mousePos.x - itemCenterX);

                if (distance < this.maxDistance) {
                    const weight = 1 - (distance / this.maxDistance);
                    const ease = Math.pow(weight, 1.2);
                    data.targetWidth = this.baseWidth + (this.maxWidth - this.baseWidth) * ease;
                } else {
                    data.targetWidth = this.baseWidth;
                }
            } else {
                data.targetWidth = this.baseWidth;
            }

            // Spring interpolation
            data.currentWidth += (data.targetWidth - data.currentWidth) * 0.25; 

            // Apply size
            data.el.style.width = `${data.currentWidth}px`;
            data.el.style.height = `${data.currentWidth}px`;
            
            // Apply scale to icon proportionally
            const iconScale = 1 + ((data.currentWidth - this.baseWidth) / (this.maxWidth - this.baseWidth)) * 0.5;
            data.svg.style.transform = `scale(${iconScale})`;
        });
    }
}
