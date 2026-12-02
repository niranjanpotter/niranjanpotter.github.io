/* Option A: Futuristic 3D Neural Knowledge Core + GSAP KPI Counters
 * Scoped strictly to D:\niranjanpotter.github.io\index.html.
 * Guardrails: lazy-loaded post-FCP, IntersectionObserver pause, DPR <= 1.75,
 * static 3D frame on prefers-reduced-motion, lightweight fallback on mobile (<768px).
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
        y: 14,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      const cards = document.querySelectorAll(".metric-deck-compact .metric-card");
      if (cards.length) {
        gsap.from(cards, {
          y: 16,
          opacity: 0,
          duration: 0.55,
          stagger: 0.07,
          delay: 0.16,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }

      // Animate KPI counters (0 -> 46, 320, 26, 159)
      document.querySelectorAll(".metric-deck-compact .metric-val").forEach((el) => {
        const raw = (el.textContent || "").trim();
        const target = parseInt(raw, 10);
        if (!Number.isFinite(target) || target <= 0) return;
        const state = { v: 0 };
        gsap.to(state, {
          v: target,
          duration: 1.1,
          delay: 0.22,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = String(Math.round(state.v));
          },
        });
      });
    } catch (_) {
      // Static HTML renders cleanly without GSAP
    }
  }

  async function initThreeHero() {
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
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      camera.position.set(0, 0.1, 9.4);

      // Position neural core cleanly in upper-right open area beside the hero headline
      const coreGroup = new THREE.Group();
      coreGroup.position.set(3.45, 1.65, -0.4);
      scene.add(coreGroup);

      // Outer crystalline geodesic sphere
      const outerSphere = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.75, 2),
        new THREE.MeshBasicMaterial({
          color: 0x00f0ff,
          wireframe: true,
          transparent: true,
          opacity: 0.22,
        })
      );
      coreGroup.add(outerSphere);

      // Inner glowing indigo dodecahedron
      const innerCore = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.95, 0),
        new THREE.MeshBasicMaterial({
          color: 0x6366f1,
          wireframe: true,
          transparent: true,
          opacity: 0.42,
        })
      );
      coreGroup.add(innerCore);

      // Dual tilted telemetry halos
      const halo1 = new THREE.Mesh(
        new THREE.TorusGeometry(2.45, 0.014, 12, 96),
        new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.28,
        })
      );
      halo1.rotation.set(Math.PI * 0.42, Math.PI * 0.14, 0);
      coreGroup.add(halo1);

      const halo2 = new THREE.Mesh(
        new THREE.TorusGeometry(3.05, 0.01, 12, 100),
        new THREE.MeshBasicMaterial({
          color: 0xd65db1,
          transparent: true,
          opacity: 0.2,
        })
      );
      halo2.rotation.set(-Math.PI * 0.3, Math.PI * 0.38, 0);
      coreGroup.add(halo2);

      // Orbiting knowledge nodes (representing 46 modules / 320 Q&As)
      const palette = [0x00f0ff, 0x3e63dd, 0x10b981, 0xd65db1];
      const nodeGeo = new THREE.SphereGeometry(0.068, 12, 12);
      const orbiters = [];
      for (let i = 0; i < 16; i++) {
        const radius = 2.0 + (i % 3) * 0.65;
        const angle = (i / 16) * Math.PI * 2;
        const yOff = ((i % 5) - 2) * 0.42;
        const mesh = new THREE.Mesh(
          nodeGeo,
          new THREE.MeshBasicMaterial({
            color: palette[i % palette.length],
            transparent: true,
            opacity: 0.85,
          })
        );
        mesh.position.set(
          Math.cos(angle) * radius,
          yOff,
          Math.sin(angle) * radius * 0.7
        );
        coreGroup.add(mesh);
        orbiters.push({ mesh, radius, angle, yOff, speed: 0.003 + (i % 4) * 0.0012 });
      }

      // Soft ambient particle field
      const pCount = 120;
      const pPos = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        pPos[i * 3] = (Math.random() - 0.5) * 16;
        pPos[i * 3 + 1] = (Math.random() - 0.5) * 8;
        pPos[i * 3 + 2] = (Math.random() - 0.5) * 5 - 2;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
      const particles = new THREE.Points(
        pGeo,
        new THREE.PointsMaterial({
          color: 0x7dd3fc,
          size: 0.042,
          transparent: true,
          opacity: 0.38,
        })
      );
      scene.add(particles);

      function resize() {
        const w = hero.clientWidth || window.innerWidth;
        const h = hero.clientHeight || 560;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        coreGroup.position.x = w < 1024 ? 2.2 : 3.45;
      }
      resize();
      if (window.ResizeObserver) {
        new ResizeObserver(resize).observe(hero);
      } else {
        window.addEventListener("resize", resize, { passive: true });
      }

      let tx = 0;
      let ty = 0;
      hero.addEventListener(
        "pointermove",
        (e) => {
          const r = hero.getBoundingClientRect();
          tx = ((e.clientX - r.left) / r.width - 0.5) * 0.6;
          ty = ((e.clientY - r.top) / r.height - 0.5) * 0.4;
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

        outerSphere.rotation.y += 0.0028;
        outerSphere.rotation.x += 0.0011;
        innerCore.rotation.y -= 0.0046;
        innerCore.rotation.z += 0.0018;
        halo1.rotation.z += 0.002;
        halo2.rotation.z -= 0.0014;

        for (let i = 0; i < orbiters.length; i++) {
          const o = orbiters[i];
          o.angle += o.speed;
          o.mesh.position.x = Math.cos(o.angle) * o.radius;
          o.mesh.position.z = Math.sin(o.angle) * o.radius * 0.7;
        }

        coreGroup.rotation.y += (tx * 0.5 - coreGroup.rotation.y) * 0.045;
        coreGroup.rotation.x += (ty * 0.35 - coreGroup.rotation.x) * 0.045;
        particles.rotation.y += 0.0005;

        renderer.render(scene, camera);
      }

      renderer.render(scene, camera);
      canvas.style.opacity = "1";
      if (!prefersReduced) {
        loop();
      }
    } catch (_) {
      // Graceful static fallback
    }
  }

  function boot() {
    initCursorSpotlights();
    initGSAP();
    setTimeout(initThreeHero, 80);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
