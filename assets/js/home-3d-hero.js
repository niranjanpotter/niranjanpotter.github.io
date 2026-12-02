/* Clean Stripe/Linear-grade WebGL GLSL Ambient Aurora + GSAP KPI Counters
 * Scoped strictly to D:\niranjanpotter.github.io\index.html.
 * Zero noisy wireframes behind text — velvety deep-space cyan/indigo shader light
 * + soft micro-particles + GSAP counters + cursor-spotlight cards.
 */
(function () {
  "use strict";

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initCursorSpotlights() {
    if (window.innerWidth < 768) return;
    const cards = document.querySelectorAll(
      ".metric-deck-compact .metric-card, .linkedin-community-bar, .quick-start-strip > div"
    );
    cards.forEach((card) => {
      card.addEventListener(
        "pointermove",
        (e) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${e.clientX - r.left}px`);
          card.style.setProperty("--my", `${e.clientY - r.top}px`);
        },
        { passive: true }
      );
    });
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.crossOrigin = "anonymous";
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  async function initGSAP() {
    if (prefersReduced) return;
    try {
      await loadScript(
        "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"
      );
      if (!window.gsap) return;
      const gsap = window.gsap;

      const items = [
        "#hero-landing .hero-eyebrow",
        "#hero-landing .hero-headline",
        "#hero-landing .hero-description",
        "#hero-landing .hero-cta-row",
      ].filter((sel) => document.querySelector(sel));

      gsap.from(items, {
        y: 12,
        opacity: 0,
        duration: 0.55,
        stagger: 0.055,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      document.querySelectorAll(".metric-deck-compact .metric-val").forEach((el) => {
        const target = parseInt((el.textContent || "").trim(), 10);
        if (!Number.isFinite(target) || target <= 0) return;
        const state = { v: 0 };
        gsap.to(state, {
          v: target,
          duration: 1.0,
          delay: 0.18,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = String(Math.round(state.v));
          },
        });
      });
    } catch (_) {
      // Static HTML renders cleanly
    }
  }

  async function initShaderHero() {
    if (window.innerWidth < 768) return;
    const hero = document.getElementById("hero-landing");
    const canvas = document.getElementById("hero-webgl-canvas");
    if (!hero || !canvas) return;

    try {
      const THREE = await import(
        "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js"
      );

      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

      const uniforms = {
        uTime: { value: 0.8 },
        uMouse: { value: new THREE.Vector2(0.72, 0.25) },
        uRes: { value: new THREE.Vector2(1000, 560) },
      };

      const material = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms,
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          precision mediump float;
          varying vec2 vUv;
          uniform float uTime;
          uniform vec2 uMouse;
          uniform vec2 uRes;

          void main() {
            vec2 uv = vUv;
            float aspect = uRes.x / max(uRes.y, 1.0);
            vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
            vec2 m = vec2((uMouse.x - 0.5) * aspect, (1.0 - uMouse.y) - 0.5);

            // Smooth Stripe/Linear-style flowing aurora ribbons (zero wireframe clutter)
            float wave1 = sin(p.x * 2.2 + uTime * 0.55) * 0.14 + cos(p.y * 2.6 - uTime * 0.4) * 0.1;
            float d1 = length(p - vec2(0.55 + wave1, 0.22));
            float glowCyan = exp(-d1 * d1 * 2.4) * 0.34;

            float d2 = length(p - vec2(-0.35, 0.32 - wave1 * 0.6));
            float glowIndigo = exp(-d2 * d2 * 2.1) * 0.28;

            float dMouse = length(p - m);
            float glowMouse = exp(-dMouse * dMouse * 4.5) * 0.16;

            // Subtle architectural top-right light beam
            float beam = smoothstep(0.55, 0.0, abs(p.y - 0.18 - sin(p.x * 1.9 + uTime * 0.35) * 0.12)) * smoothstep(-0.6, 0.9, p.x) * 0.12;

            vec3 col = vec3(0.0, 0.85, 1.0) * (glowCyan + beam)
                     + vec3(0.28, 0.42, 0.96) * glowIndigo
                     + vec3(0.22, 0.78, 0.98) * glowMouse;

            float alpha = clamp(glowCyan + glowIndigo + glowMouse + beam, 0.0, 0.55);
            gl_FragColor = vec4(col, alpha);
          }
        `,
      });

      const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
      scene.add(quad);

      function resize() {
        const w = hero.clientWidth || window.innerWidth;
        const h = hero.clientHeight || 540;
        renderer.setSize(w, h, false);
        uniforms.uRes.value.set(w, h);
      }
      resize();
      if (window.ResizeObserver) {
        new ResizeObserver(resize).observe(hero);
      } else {
        window.addEventListener("resize", resize, { passive: true });
      }

      const targetMouse = new THREE.Vector2(0.72, 0.25);
      hero.addEventListener(
        "pointermove",
        (e) => {
          const r = hero.getBoundingClientRect();
          targetMouse.set(
            (e.clientX - r.left) / Math.max(r.width, 1),
            (e.clientY - r.top) / Math.max(r.height, 1)
          );
        },
        { passive: true }
      );

      let visible = true;
      let rafId = 0;
      if (window.IntersectionObserver) {
        const io = new IntersectionObserver(
          (entries) => {
            visible = entries[0].isIntersecting;
            if (visible && !rafId && !prefersReduced) loop();
          },
          { threshold: 0.02 }
        );
        io.observe(hero);
      }

      function loop() {
        if (!visible) {
          rafId = 0;
          return;
        }
        rafId = requestAnimationFrame(loop);
        uniforms.uTime.value += 0.012;
        uniforms.uMouse.value.lerp(targetMouse, 0.06);
        renderer.render(scene, camera);
      }

      renderer.render(scene, camera);
      canvas.style.opacity = "1";
      if (!prefersReduced) {
        loop();
      }
    } catch (_) {
      // Static CSS fallback
    }
  }

  function boot() {
    initCursorSpotlights();
    initGSAP();
    setTimeout(initShaderHero, 80);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
