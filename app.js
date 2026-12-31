/* ==========================================================================
   AETHER — Interactive Spatial Spheres, Multi-Directional Track & Live AI Lab
   ========================================================================== */

(function () {
  "use strict";

  const AI_SYSTEMS = [
    {
      id: "core",
      index: "01",
      name: "Aether Core v4",
      shortName: "Core v4",
      domain: "AUTONOMOUS REASONING",
      tagline: "Multimodal spatial reasoning engine engineered for sub-20ms planning.",
      metric: "14.2 ms",
      metricLabel: "Edge Latency",
      palette: {
        light: "#b3d1ff",
        mid: "#2d5bff",
        deep: "#0b1437",
        shadow: "rgba(45, 91, 255, 0.42)",
        rgb: "66, 130, 255"
      },
      kpis: [
        { label: "Context Window", value: "2.4M tok" },
        { label: "Mean Latency", value: "14.2 ms" },
        { label: "Throughput", value: "192 tok/s" },
        { label: "Alignment", value: "99.94%" }
      ],
      overview:
        "Aether Core v4 unifies symbolic planning, long-horizon spatial memory, and speculative photonic decoding into a single coherent engine capable of continuous autonomous execution.",
      layers: [
        { name: "01. Optical Tokenizer", spec: "Sparse 128k latent patch router" },
        { name: "02. Spatial Transformer", spec: "2.4M continuous holographic context" },
        { name: "03. Speculative Head", spec: "4-step parallel lookahead verification" }
      ],
      benchmarks: [
        { name: "Spatial Reasoning (ARC-3D)", spec: "94.8% (+18.4%)" },
        { name: "Multi-Step Tool Synthesis", spec: "97.2% success" },
        { name: "Energy per 1M Tokens", spec: "0.19 kWh" }
      ],
      samplePrompt: "Architect an autonomous zero-carbon orbital habitat grid"
    },
    {
      id: "synthetix",
      index: "02",
      name: "Synthetix Vision",
      shortName: "Synthetix",
      domain: "NEURAL WORLD MODEL",
      tagline: "Real-time volumetric scene synthesis and causal physics prediction.",
      metric: "120 Hz",
      metricLabel: "World Frame Rate",
      palette: {
        light: "#b8f4ff",
        mid: "#00a8e8",
        deep: "#04233b",
        shadow: "rgba(0, 178, 255, 0.42)",
        rgb: "0, 198, 255"
      },
      kpis: [
        { label: "Frame Rate", value: "120 Hz" },
        { label: "Spatial Precision", value: "0.4 mm" },
        { label: "Horizon Depth", value: "60 sec" },
        { label: "Memory Footprint", value: "3.1 GB" }
      ],
      overview:
        "Synthetix simulates continuous 3D environments with learned Newtonian and fluid physics, allowing robotics and spatial interfaces to test actions before committing to hardware.",
      layers: [
        { name: "01. Gaussian Encoder", spec: "Dynamic 4D splat stream" },
        { name: "02. Causal Dynamics", spec: "Hamiltonian physics prior" },
        { name: "03. Ray-Refract Decoder", spec: "Zero-aliasing glass shader pass" }
      ],
      benchmarks: [
        { name: "Physics Rollout Stability", spec: "99.1% @ 60s" },
        { name: "Depth Reconstruction Error", spec: "0.38 mm RMSE" },
        { name: "Sim-to-Real Transfer", spec: "96.4% zero-shot" }
      ],
      samplePrompt: "Generate a spatial glass UI protocol for zero-latency HUDs"
    },
    {
      id: "chronos",
      index: "03",
      name: "Chronos Agents",
      shortName: "Chronos",
      domain: "SWARM ORCHESTRATION",
      tagline: "Self-healing multi-agent choreography with deterministic consensus.",
      metric: "1,240",
      metricLabel: "Parallel Agents",
      palette: {
        light: "#decaff",
        mid: "#7c4dff",
        deep: "#1b0b42",
        shadow: "rgba(124, 77, 255, 0.44)",
        rgb: "145, 98, 255"
      },
      kpis: [
        { label: "Active Agents", value: "1,240+" },
        { label: "Consensus Time", value: "4.6 ms" },
        { label: "Recovery Rate", value: "99.98%" },
        { label: "Graph Hops", value: "Sub-2 ms" }
      ],
      overview:
        "Chronos enables thousands of specialized reasoning spheres to negotiate constraints, allocate compute dynamically, and self-recover from tool or network faults without human intervention.",
      layers: [
        { name: "01. Intent Router", spec: "Zero-copy semantic task sharding" },
        { name: "02. Latent Arbiter", spec: "Byzantine-tolerant vector voting" },
        { name: "03. Checkpoint Mesh", spec: "Transactional rollback memory" }
      ],
      benchmarks: [
        { name: "Swarm Throughput Scaling", spec: "0.94 linear @ 1k nodes" },
        { name: "Fault Recovery Latency", spec: "11.4 ms median" },
        { name: "Deadlock Incidents", spec: "0 in 10M runs" }
      ],
      samplePrompt: "Simulate real-time multi-agent swarm consensus under packet loss"
    },
    {
      id: "helix",
      index: "04",
      name: "Helix Bio-Sim",
      shortName: "Helix",
      domain: "MOLECULAR AI",
      tagline: "Generative protein folding and programmable catalyst simulation.",
      metric: "0.41 Å",
      metricLabel: "Fold Precision",
      palette: {
        light: "#bcfce0",
        mid: "#08c783",
        deep: "#042b20",
        shadow: "rgba(8, 199, 131, 0.4)",
        rgb: "16, 214, 142"
      },
      kpis: [
        { label: "Backbone RMSD", value: "0.41 Å" },
        { label: "Speedup", value: "14.5x" },
        { label: "Ligand Affinity", value: "94.7%" },
        { label: "Solvent Model", value: "Explicit" }
      ],
      overview:
        "Helix models quantum-aware molecular interactions in real time, cutting candidate enzyme discovery cycles from months to interactive afternoon sessions.",
      layers: [
        { name: "01. Equivariant Graph", spec: "SE(3)-invariant atomic attention" },
        { name: "02. Diffusion Field", spec: "Continuous torsional flow matching" },
        { name: "03. Thermal Validator", spec: "Accelerated MD stability sweep" }
      ],
      benchmarks: [
        { name: "CASP-Style Blind Fold", spec: "95.3 GDT-TS" },
        { name: "Thermostability Prediction", spec: "r = 0.91" },
        { name: "Candidate Yield Rate", spec: "4.8x wet-lab hit" }
      ],
      samplePrompt: "Synthesize a folding protein lattice for cryogenic enzyme stability"
    },
    {
      id: "echo",
      index: "05",
      name: "Echo Acoustic",
      shortName: "Echo",
      domain: "SPATIAL VOICE AI",
      tagline: "Zero-latency emotional acoustic synthesis in full 3D binaural space.",
      metric: "6.8 ms",
      metricLabel: "Voice Response",
      palette: {
        light: "#ffd1dc",
        mid: "#ff4f87",
        deep: "#38091b",
        shadow: "rgba(255, 79, 135, 0.4)",
        rgb: "255, 92, 146"
      },
      kpis: [
        { label: "Roundtrip Audio", value: "6.8 ms" },
        { label: "Sample Depth", value: "48 kHz" },
        { label: "Spatial Channels", value: "Ambisonic" },
        { label: "Barge-in Precision", value: "99.6%" }
      ],
      overview:
        "Echo bypasses intermediate text transcription, reasoning directly over continuous acoustic waveforms so dialogue feels natural, spatialized, and interruptible.",
      layers: [
        { name: "01. Neural Codec", spec: "1.5 kbps ultra-low-bit audio tokens" },
        { name: "02. Prosody Field", spec: "Affect-aware vocal resonance" },
        { name: "03. HRTF Renderer", spec: "Head-tracked 3D acoustic projection" }
      ],
      benchmarks: [
        { name: "MOS Naturalness Score", spec: "4.88 / 5.00" },
        { name: "Cross-Talk Separation", spec: "32.4 dB SNR" },
        { name: "Turn-Taking Latency", spec: "6.8 ms median" }
      ],
      samplePrompt: "Design an interruptible spatial acoustic interface for mission control"
    },
    {
      id: "prism",
      index: "06",
      name: "Prism Shield",
      shortName: "Prism",
      domain: "ZK ALIGNMENT",
      tagline: "Cryptographic inference verification and boundary proof enforcement.",
      metric: "0.9 ms",
      metricLabel: "Proof Overhead",
      palette: {
        light: "#eef3ff",
        mid: "#7d8da8",
        deep: "#121722",
        shadow: "rgba(110, 130, 165, 0.42)",
        rgb: "145, 165, 200"
      },
      kpis: [
        { label: "Verify Overhead", value: "0.9 ms" },
        { label: "Policy Coverage", value: "100%" },
        { label: "Proof Size", value: "1.2 KB" },
        { label: "Audit Trail", value: "Immutable" }
      ],
      overview:
        "Prism wraps every model forward pass in lightweight zero-knowledge attestations, proving safety constraints were satisfied without exposing proprietary weights or user secrets.",
      layers: [
        { name: "01. Policy Compiler", spec: "Formal invariant circuit generator" },
        { name: "02. Attestation Kernel", spec: "Hardware-bound SNARK prover" },
        { name: "03. Sandbox Gate", spec: "Pre-execution capability firewall" }
      ],
      benchmarks: [
        { name: "Red-Team Jailbreak Block", spec: "99.99%" },
        { name: "Zero-Knowledge Verify Time", spec: "0.91 ms" },
        { name: "False Positive Refusal", spec: "< 0.04%" }
      ],
      samplePrompt: "Design a zero-knowledge verification pipeline for autonomous robotics"
    }
  ];

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const animatedSpheres = [];

  /* ========================================================================
     1. Theme Switcher (Pearl / Obsidian) & Navigation Polish
     ======================================================================== */

  function initTheme() {
    const root = document.documentElement;
    const toggleBtn = document.getElementById("theme-toggle");
    const themeLabel = document.getElementById("theme-label");

    const saved = localStorage.getItem("aether-theme");
    const initial = saved === "obsidian" || saved === "pearl" ? saved : "pearl";
    applyTheme(initial);

    function applyTheme(theme) {
      root.setAttribute("data-theme", theme);
      themeLabel.textContent = theme === "pearl" ? "Pearl" : "Obsidian";
      localStorage.setItem("aether-theme", theme);
    }

    toggleBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "pearl" ? "obsidian" : "pearl";
      applyTheme(next);
    });
  }

  function initMobileMenu() {
    const btn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    const links = drawer.querySelectorAll("a");

    btn.addEventListener("click", () => {
      const isHidden = drawer.hasAttribute("hidden");
      if (isHidden) {
        drawer.removeAttribute("hidden");
        btn.setAttribute("aria-expanded", "true");
      } else {
        drawer.setAttribute("hidden", "");
        btn.setAttribute("aria-expanded", "false");
      }
    });

    links.forEach((link) => {
      link.addEventListener("click", () => {
        drawer.setAttribute("hidden", "");
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initPointerAura() {
    if (prefersReducedMotion || window.matchMedia("(pointer: coarse)").matches) return;
    const aura = document.getElementById("cursor-aura");
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;

    window.addEventListener("pointermove", (e) => {
      document.body.classList.add("has-pointer");
      targetX = e.clientX;
      targetY = e.clientY;
    }, { passive: true });

    function tick() {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      aura.style.left = currentX + "px";
      aura.style.top = currentY + "px";
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ========================================================================
     2. Glossy Floating 3D Sphere Factory & Shared 60fps Refraction Loop
     ======================================================================== */

  function createGlossySphereElement(system, options = {}) {
    const size = options.size || 120;
    const floatDur = options.floatDur || 6.2;
    const floatDelay = options.floatDelay || 0;
    const withShadow = options.withShadow !== false;

    const wrap = document.createElement("div");
    wrap.className = "sphere-float-wrap";
    wrap.style.setProperty("--sphere-size", size + "px");
    wrap.style.setProperty("--float-dur", floatDur + "s");
    wrap.style.setProperty("--float-delay", floatDelay + "s");

    const sphere = document.createElement("div");
    sphere.className = "glossy-sphere";
    sphere.style.setProperty("--orb-light", system.palette.light);
    sphere.style.setProperty("--orb-mid", system.palette.mid);
    sphere.style.setProperty("--orb-deep", system.palette.deep);
    sphere.style.setProperty("--orb-shadow", system.palette.shadow);

    const canvas = document.createElement("canvas");
    canvas.className = "sphere-inner-canvas";
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    sphere.appendChild(canvas);

    wrap.appendChild(sphere);

    const holder = document.createElement("div");
    holder.style.display = "flex";
    holder.style.flexDirection = "column";
    holder.style.alignItems = "center";
    holder.appendChild(wrap);

    if (withShadow) {
      const shadow = document.createElement("div");
      shadow.className = "sphere-shadow";
      shadow.style.setProperty("--sphere-size", size + "px");
      shadow.style.setProperty("--float-dur", floatDur + "s");
      shadow.style.setProperty("--float-delay", floatDelay + "s");
      shadow.style.setProperty("--orb-shadow", system.palette.shadow);
      holder.appendChild(shadow);
    }

    animatedSpheres.push({
      canvas,
      ctx: canvas.getContext("2d"),
      sphereEl: sphere,
      size,
      dpr,
      rgb: system.palette.rgb,
      phase: Math.random() * Math.PI * 2,
      speed: 0.55 + Math.random() * 0.45
    });

    return { holder, sphere };
  }

  function startSphereCanvasLoop() {
    let time = 0;

    function render() {
      time += prefersReducedMotion ? 0 : 0.018;
      for (const item of animatedSpheres) {
        if (!item.canvas.isConnected) continue;
        const { ctx, size, dpr, rgb, phase, speed } = item;
        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, size, size);

        const cx = size / 2;
        const cy = size / 2;
        const r = size * 0.48;

        // Draw luminous internal neural caustic ribbons
        for (let i = 0; i < 3; i++) {
          const t = time * speed + phase + i * 2.1;
          const ox = cx + Math.cos(t * 0.9) * r * 0.34;
          const oy = cy + Math.sin(t * 1.15) * r * 0.34;
          const rad = r * (0.48 + 0.14 * Math.sin(t));

          const grad = ctx.createRadialGradient(ox, oy, 2, ox, oy, rad);
          grad.addColorStop(0, "rgba(255, 255, 255, 0.78)");
          grad.addColorStop(0.45, `rgba(${rgb}, 0.52)`);
          grad.addColorStop(1, "rgba(255, 255, 255, 0)");

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(ox, oy, rad, 0, Math.PI * 2);
          ctx.fill();
        }

        // Subtle internal equatorial filament ring
        ctx.strokeStyle = "rgba(255, 255, 255, 0.36)";
        ctx.lineWidth = Math.max(1, size * 0.012);
        ctx.beginPath();
        ctx.ellipse(
          cx,
          cy,
          r * 0.78,
          r * (0.24 + 0.12 * Math.sin(time + phase)),
          Math.sin(time * 0.4 + phase) * 0.45,
          0,
          Math.PI * 2
        );
        ctx.stroke();

        ctx.restore();
      }
      requestAnimationFrame(render);
    }

    requestAnimationFrame(render);
  }

  function attachInteractiveGlare(container, sphereEl) {
    if (prefersReducedMotion) return;
    container.addEventListener("pointermove", (e) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      const ry = (nx - 0.5) * 22;
      const rx = (0.5 - ny) * 22;
      sphereEl.style.setProperty("--rx", rx.toFixed(2) + "deg");
      sphereEl.style.setProperty("--ry", ry.toFixed(2) + "deg");
      sphereEl.style.setProperty("--glare-x", (20 + nx * 35).toFixed(1) + "%");
      sphereEl.style.setProperty("--glare-y", (15 + ny * 35).toFixed(1) + "%");
    });

    container.addEventListener("pointerleave", () => {
      sphereEl.style.setProperty("--rx", "0deg");
      sphereEl.style.setProperty("--ry", "0deg");
      sphereEl.style.setProperty("--glare-x", "30%");
      sphereEl.style.setProperty("--glare-y", "26%");
    });
  }

  /* ========================================================================
     3. Hero Orbit Constellation (5 Interactive Clickable Spheres)
     ======================================================================== */

  function initHeroOrbit() {
    const stage = document.getElementById("hero-orbit-stage");
    const heroLayouts = [
      { id: "core", x: 0, y: 0, size: 162, isCenter: true, dur: 6.2, delay: 0 },
      { id: "synthetix", x: -0.35, y: -0.29, size: 88, isCenter: false, dur: 5.4, delay: 0.7 },
      { id: "chronos", x: 0.36, y: -0.24, size: 94, isCenter: false, dur: 6.8, delay: 1.4 },
      { id: "helix", x: -0.32, y: 0.32, size: 82, isCenter: false, dur: 5.9, delay: 2.1 },
      { id: "echo", x: 0.33, y: 0.31, size: 78, isCenter: false, dur: 6.5, delay: 1.1 }
    ];

    const nodes = [];

    heroLayouts.forEach((cfg) => {
      const sys = AI_SYSTEMS.find((s) => s.id === cfg.id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sphere-node" + (cfg.isCenter ? " is-center" : "");
      btn.setAttribute("aria-label", `Inspect ${sys.name} case study`);

      const { holder, sphere } = createGlossySphereElement(sys, {
        size: cfg.size,
        floatDur: cfg.dur,
        floatDelay: cfg.delay
      });
      attachInteractiveGlare(btn, sphere);

      const label = document.createElement("span");
      label.className = "sphere-label-pill";
      label.textContent = sys.shortName;

      btn.appendChild(holder);
      btn.appendChild(label);
      btn.addEventListener("click", () => openCaseStudy(sys.id));

      stage.appendChild(btn);
      nodes.push({ btn, cfg });
    });

    function positionOrbit() {
      const w = stage.clientWidth || 460;
      const scaleFactor = Math.min(1, w / 480);
      nodes.forEach(({ btn, cfg }) => {
        const px = cfg.x * w;
        const py = cfg.y * w;
        btn.style.transform = `translate(calc(-50% + ${px}px), calc(-50% + ${py}px)) scale(${scaleFactor})`;
      });
    }

    positionOrbit();
    window.addEventListener("resize", positionOrbit);

    if (!prefersReducedMotion) {
      stage.addEventListener("pointermove", (e) => {
        const rect = stage.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) / rect.width;
        const dy = (e.clientY - (rect.top + rect.height / 2)) / rect.height;
        const w = stage.clientWidth || 460;
        const scaleFactor = Math.min(1, w / 480);

        nodes.forEach(({ btn, cfg }) => {
          const depth = cfg.isCenter ? 14 : 26;
          const px = cfg.x * w + dx * depth;
          const py = cfg.y * w + dy * depth;
          btn.style.transform = `translate(calc(-50% + ${px}px), calc(-50% + ${py}px)) scale(${scaleFactor})`;
        });
      });

      stage.addEventListener("pointerleave", positionOrbit);
    }
  }

  /* ========================================================================
     4. Multi-Directional Horizontal Spatial Track
     ======================================================================== */

  function initHorizontalTrack() {
    const track = document.getElementById("systems-track");
    const inner = document.getElementById("systems-track-inner");
    const prevBtn = document.getElementById("track-prev");
    const nextBtn = document.getElementById("track-next");
    const progressFill = document.getElementById("track-progress-fill");
    const counterEl = document.getElementById("track-counter");

    AI_SYSTEMS.forEach((sys) => {
      const card = document.createElement("article");
      card.className = "system-card glass-panel";

      const top = document.createElement("div");
      top.className = "system-card-top";
      top.innerHTML = `<span class="mono-tag">${sys.index} // ${sys.domain}</span><span class="mono-tag">${sys.metric}</span>`;

      const preview = document.createElement("div");
      preview.className = "card-sphere-preview";
      const { holder, sphere } = createGlossySphereElement(sys, {
        size: 96,
        floatDur: 5.5 + Math.random() * 1.5,
        floatDelay: Math.random() * 2
      });
      attachInteractiveGlare(card, sphere);
      preview.appendChild(holder);

      const copy = document.createElement("div");
      copy.innerHTML = `<h3>${sys.name}</h3><p>${sys.tagline}</p>`;

      const footer = document.createElement("div");
      footer.className = "system-card-footer";
      const metricSpan = document.createElement("span");
      metricSpan.className = "mono-tag";
      metricSpan.textContent = sys.metricLabel;

      const openBtn = document.createElement("button");
      openBtn.type = "button";
      openBtn.className = "card-open-btn";
      openBtn.innerHTML = `<span>Open Study</span><span aria-hidden="true">&#8599;</span>`;
      openBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openCaseStudy(sys.id);
      });

      footer.appendChild(metricSpan);
      footer.appendChild(openBtn);

      card.appendChild(top);
      card.appendChild(preview);
      card.appendChild(copy);
      card.appendChild(footer);

      card.addEventListener("click", () => {
        if (!didDrag) openCaseStudy(sys.id);
      });

      inner.appendChild(card);
    });

    function updateProgress() {
      const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
      const ratio = Math.min(1, Math.max(0, track.scrollLeft / maxScroll));
      progressFill.style.width = (16 + ratio * 84).toFixed(1) + "%";
      const activeIdx = Math.min(AI_SYSTEMS.length, Math.max(1, Math.round(ratio * (AI_SYSTEMS.length - 1)) + 1));
      counterEl.textContent = `0${activeIdx} / 0${AI_SYSTEMS.length}`;
    }

    track.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    const stepSize = () => Math.min(410, track.clientWidth * 0.78);
    prevBtn.addEventListener("click", () => track.scrollBy({ left: -stepSize(), behavior: "smooth" }));
    nextBtn.addEventListener("click", () => track.scrollBy({ left: stepSize(), behavior: "smooth" }));

    // Drag-to-scroll horizontal interaction
    let isDown = false;
    let didDrag = false;
    let startX = 0;
    let scrollStart = 0;

    track.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      isDown = true;
      didDrag = false;
      startX = e.clientX;
      scrollStart = track.scrollLeft;
      track.classList.add("is-dragging");
    });

    window.addEventListener("pointermove", (e) => {
      if (!isDown) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) didDrag = true;
      track.scrollLeft = scrollStart - dx * 1.15;
    });

    window.addEventListener("pointerup", () => {
      isDown = false;
      track.classList.remove("is-dragging");
      setTimeout(() => { didDrag = false; }, 40);
    });
  }

  /* ========================================================================
     5. Smooth Animated Case-Study Transition Overlay
     ======================================================================== */

  let activeModalId = "core";
  let activeModalTab = "overview";

  function openCaseStudy(systemId) {
    const sys = AI_SYSTEMS.find((s) => s.id === systemId) || AI_SYSTEMS[0];
    activeModalId = sys.id;
    activeModalTab = "overview";

    const backdrop = document.getElementById("case-modal-backdrop");
    const sphereHolder = document.getElementById("modal-sphere-holder");
    const kpisEl = document.getElementById("modal-kpis");

    document.getElementById("modal-tag").textContent = `SPHERE ${sys.index} // ${sys.domain}`;
    document.getElementById("modal-title").textContent = sys.name;
    document.getElementById("modal-lead").textContent = sys.tagline;

    sphereHolder.innerHTML = "";
    const { holder, sphere } = createGlossySphereElement(sys, {
      size: 168,
      floatDur: 5.8
    });
    attachInteractiveGlare(sphereHolder, sphere);
    sphereHolder.appendChild(holder);

    kpisEl.innerHTML = sys.kpis
      .map(
        (kpi) =>
          `<div class="modal-kpi"><span class="mono-tag">${kpi.label}</span><strong>${kpi.value}</strong></div>`
      )
      .join("");

    renderModalTab();

    backdrop.removeAttribute("hidden");
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => {
      backdrop.classList.add("is-visible");
    });
  }

  function renderModalTab() {
    const sys = AI_SYSTEMS.find((s) => s.id === activeModalId) || AI_SYSTEMS[0];
    const contentEl = document.getElementById("modal-tab-content");
    const tabs = document.querySelectorAll(".modal-tab");

    tabs.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === activeModalTab);
    });

    if (activeModalTab === "overview") {
      contentEl.innerHTML = `<p>${sys.overview}</p>`;
    } else if (activeModalTab === "layers") {
      contentEl.innerHTML = `<ul class="modal-spec-list">${sys.layers
        .map((l) => `<li><strong>${l.name}</strong><span>${l.spec}</span></li>`)
        .join("")}</ul>`;
    } else {
      contentEl.innerHTML = `<ul class="modal-spec-list">${sys.benchmarks
        .map((b) => `<li><strong>${b.name}</strong><span>${b.spec}</span></li>`)
        .join("")}</ul>`;
    }
  }

  function closeCaseStudy() {
    const backdrop = document.getElementById("case-modal-backdrop");
    backdrop.classList.remove("is-visible");
    document.body.classList.remove("modal-open");
    setTimeout(() => {
      backdrop.setAttribute("hidden", "");
    }, 340);
  }

  function initCaseStudyModal() {
    const backdrop = document.getElementById("case-modal-backdrop");
    document.getElementById("modal-close").addEventListener("click", closeCaseStudy);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeCaseStudy();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !backdrop.hasAttribute("hidden")) {
        closeCaseStudy();
      }
    });

    document.querySelectorAll(".modal-tab").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        activeModalTab = tabBtn.dataset.tab;
        renderModalTab();
      });
    });

    document.getElementById("modal-next-sphere").addEventListener("click", () => {
      const idx = AI_SYSTEMS.findIndex((s) => s.id === activeModalId);
      const next = AI_SYSTEMS[(idx + 1) % AI_SYSTEMS.length];
      openCaseStudy(next.id);
    });

    document.getElementById("modal-launch-lab").addEventListener("click", () => {
      const sys = AI_SYSTEMS.find((s) => s.id === activeModalId) || AI_SYSTEMS[0];
      closeCaseStudy();
      selectLabModel(sys.id);
      const labEl = document.getElementById("live-lab");
      labEl.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        executeLivePrompt(sys.samplePrompt);
      }, 450);
    });
  }

  /* ========================================================================
     6. Live Interactive AI Neural Playground & Topology Visualizer
     ======================================================================== */

  let activeLabModelId = "core";
  let isStreaming = false;
  let neuralPulseIntensity = 0.2;

  function selectLabModel(id) {
    const selectable = AI_SYSTEMS.slice(0, 4);
    const chosen = selectable.find((s) => s.id === id) || selectable[0];
    activeLabModelId = chosen.id;

    document.querySelectorAll(".model-tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.modelId === chosen.id);
    });

    document.getElementById("hud-active-model").textContent = `MODEL // ${chosen.name.toUpperCase()}`;
    document.getElementById("tel-lat").textContent = chosen.kpis[1].value;
  }

  function initNeuralCanvas() {
    const canvas = document.getElementById("neural-canvas");
    const ctx = canvas.getContext("2d");

    const nodes = Array.from({ length: 46 }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 46);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return {
        ox: Math.cos(theta) * Math.sin(phi),
        oy: Math.sin(theta) * Math.sin(phi),
        oz: Math.cos(phi),
        energy: Math.random()
      };
    });

    let rot = 0;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, rect.width * dpr);
      canvas.height = Math.max(1, rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    function draw() {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const sys = AI_SYSTEMS.find((s) => s.id === activeLabModelId) || AI_SYSTEMS[0];
      const rgb = sys.palette.rgb;

      if (!prefersReducedMotion) {
        rot += 0.0045 + neuralPulseIntensity * 0.012;
      }
      neuralPulseIntensity += (0.18 - neuralPulseIntensity) * 0.03;

      const radius = Math.min(w, h) * 0.34;
      const cx = w / 2;
      const cy = h / 2;

      const projected = nodes.map((n, idx) => {
        const cosR = Math.cos(rot);
        const sinR = Math.sin(rot);
        const x = n.ox * cosR - n.oz * sinR;
        const z = n.ox * sinR + n.oz * cosR;
        const y = n.oy * Math.cos(rot * 0.4) - z * Math.sin(rot * 0.4);
        const depth = (z + 1.6) / 2.6;
        n.energy = Math.max(0.15, n.energy * 0.96 + (isStreaming ? Math.random() * 0.14 : 0.01));
        return {
          idx,
          px: cx + x * radius,
          py: cy + y * radius,
          depth,
          energy: n.energy
        };
      });

      // Draw synaptic edges
      ctx.lineWidth = 1;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].px - projected[j].px;
          const dy = projected[i].py - projected[j].py;
          const dist = Math.hypot(dx, dy);
          if (dist < radius * 0.72) {
            const alpha = (1 - dist / (radius * 0.72)) * (0.14 + neuralPulseIntensity * 0.35);
            ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(projected[i].px, projected[i].py);
            ctx.lineTo(projected[j].px, projected[j].py);
            ctx.stroke();
          }
        }
      }

      // Draw neural nodes
      projected
        .sort((a, b) => a.depth - b.depth)
        .forEach((p) => {
          const size = 2.1 + p.depth * 3.1 + (isStreaming ? p.energy * 2 : 0);
          const alpha = 0.35 + p.depth * 0.65;
          ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(p.px, p.py, size, 0, Math.PI * 2);
          ctx.fill();

          if (p.energy > 0.68 || isStreaming) {
            ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
            ctx.beginPath();
            ctx.arc(p.px, p.py, size * 0.44, 0, Math.PI * 2);
            ctx.fill();
          }
        });

      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  function buildAIResponse(promptText, model, depth, temp) {
    const p = promptText.toLowerCase();
    const tVal = parseFloat(temp);
    const modeTone = tVal > 0.65 ? "exploratory synthesis" : tVal < 0.35 ? "deterministic engineering" : "balanced spatial reasoning";

    let body = "";
    if (p.includes("orbital") || p.includes("habitat") || p.includes("grid") || p.includes("space")) {
      body = `Architecture Blueprint [Orbital Microgrid // ${model.name}]:\n\n1. Photonic Power Ring: Dual-axis concentrated solar concentrators feeding solid-state sodium cells with 98.4% thermal recovery.\n2. Autonomous Load Balancer: ${depth}-tier predictive routing redistributes surplus kilowatts across life-support & compute clusters in 4.2ms.\n3. Structural Envelope: Self-healing graphene-silica composite ribs monitored continuously via embedded acoustic tensors.`;
    } else if (p.includes("swarm") || p.includes("agent") || p.includes("consensus")) {
      body = `Swarm Telemetry Protocol [${depth * 256} Virtual Agents // ${modeTone}]:\n\n• Topology: Hierarchical gossip mesh with sub-5ms quorum recovery under 18% simulated packet loss.\n• Arbitration: Agents exchange compressed latent constraint vectors rather than verbose text, trimming bandwidth by 87%.\n• Fault Invariant: Isolated nodes auto-checkpoint state and rejoin consensus within two heartbeat intervals.`;
    } else if (p.includes("protein") || p.includes("bio") || p.includes("enzyme") || p.includes("fold")) {
      body = `Molecular Simulation Output [${model.name} // SE(3) Diffusion]:\n\n• Candidate Scaffold: 184-residue beta-barrel core reinforced by dual engineered disulfide bridges.\n• Cryogenic Stability: Solvent-accessible surface optimization raises catalytic retention to 94.2% at 240K.\n• Validation: Predicted backbone RMSD = 0.41 Å across 12 independent thermal trajectory rollouts.`;
    } else if (p.includes("ui") || p.includes("glass") || p.includes("hud") || p.includes("interface")) {
      body = `Spatial Glass Protocol [Optical HUD Spec // ${modeTone}]:\n\n• Material Stack: 28px backdrop blur + 185% chroma saturation + 1px directional specular hairline.\n• Depth Cues: Pointer-tracked Fresnel light refraction keeps peripheral widgets calm while elevating active focus spheres.\n• Latency Budget: 120Hz frame pacing via GPU-composited transforms and zero-layout-thrash transitions.`;
    } else {
      body = `Spatial Synthesis for "${promptText}":\n\n• Mode: ${model.name} running in ${modeTone} (Depth ${depth}, Entropy ${temp}).\n• Execution Plan: Decomposed directive into ${depth + 2} parallel constraint manifolds, verified boundary invariants via Prism Shield, and projected optimal solution path.\n• Result: Ready for live edge deployment at ${model.kpis[1].value} mean latency with 99.4% alignment confidence.`;
    }

    return {
      traces: [
        `[01/03] Tokenizing spatial context via ${model.shortName} (depth=${depth})...`,
        `[02/03] Activating ${depth * 1024} latent nodes @ entropy ${temp}...`,
        `[03/03] Prism ZK boundary verification passed (0.9ms). Streaming synthesis:`
      ],
      body
    };
  }

  function executeLivePrompt(promptText) {
    const clean = promptText.trim();
    if (!clean || isStreaming) return;

    const streamEl = document.getElementById("console-stream");
    const submitBtn = document.getElementById("console-submit");
    const hudPhase = document.getElementById("hud-phase");
    const telTps = document.getElementById("tel-tps");
    const telNodes = document.getElementById("tel-nodes");

    const welcome = streamEl.querySelector(".stream-welcome");
    if (welcome) welcome.remove();

    const model = AI_SYSTEMS.find((s) => s.id === activeLabModelId) || AI_SYSTEMS[0];
    const depth = parseInt(document.getElementById("depth-slider").value, 10);
    const temp = document.getElementById("temp-slider").value;

    const entry = document.createElement("div");
    entry.className = "stream-entry";

    const userMsg = document.createElement("div");
    userMsg.className = "stream-user";
    userMsg.textContent = clean;

    const aiMsg = document.createElement("div");
    aiMsg.className = "stream-ai";
    const traceEl = document.createElement("div");
    traceEl.className = "stream-trace";
    const textEl = document.createElement("div");
    textEl.className = "stream-text";

    aiMsg.appendChild(traceEl);
    aiMsg.appendChild(textEl);
    entry.appendChild(userMsg);
    entry.appendChild(aiMsg);
    streamEl.appendChild(entry);
    streamEl.scrollTop = streamEl.scrollHeight;

    isStreaming = true;
    neuralPulseIntensity = 1.0;
    submitBtn.disabled = true;
    hudPhase.textContent = "PHASE: REASONING";
    telNodes.textContent = (depth * 1024 + 1024).toLocaleString();

    const plan = buildAIResponse(clean, model, depth, temp);
    let traceIdx = 0;

    function runTraces() {
      if (traceIdx < plan.traces.length) {
        traceEl.textContent = plan.traces[traceIdx];
        traceIdx++;
        neuralPulseIntensity = 0.9;
        setTimeout(runTraces, prefersReducedMotion ? 40 : 320);
      } else {
        hudPhase.textContent = "PHASE: STREAMING";
        streamTokens();
      }
    }

    const words = plan.body.split(/(\s+)/);
    let wordIdx = 0;

    function streamTokens() {
      if (wordIdx < words.length) {
        const chunk = words.slice(wordIdx, wordIdx + 2).join("");
        textEl.textContent += chunk;
        wordIdx += 2;
        neuralPulseIntensity = 0.85;
        telTps.textContent = `${176 + Math.floor(Math.random() * 28)} tok/s`;
        streamEl.scrollTop = streamEl.scrollHeight;
        setTimeout(streamTokens, prefersReducedMotion ? 1 : 22);
      } else {
        isStreaming = false;
        submitBtn.disabled = false;
        hudPhase.textContent = "PHASE: COMPLETE";
        telTps.textContent = `${182 + depth * 6} tok/s`;
      }
    }

    runTraces();
  }

  function initLiveLab() {
    const selector = document.getElementById("lab-model-selector");
    AI_SYSTEMS.slice(0, 4).forEach((sys, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "model-tab-btn" + (i === 0 ? " active" : "");
      btn.dataset.modelId = sys.id;
      btn.innerHTML = `<span class="tiny-orb" style="background: linear-gradient(135deg, ${sys.palette.light}, ${sys.palette.mid});"></span><span>${sys.shortName}</span>`;
      btn.addEventListener("click", () => selectLabModel(sys.id));
      selector.appendChild(btn);
    });

    const depthSlider = document.getElementById("depth-slider");
    const tempSlider = document.getElementById("temp-slider");
    const depthVal = document.getElementById("depth-val");
    const tempVal = document.getElementById("temp-val");

    depthSlider.addEventListener("input", () => {
      depthVal.textContent = depthSlider.value;
    });

    tempSlider.addEventListener("input", () => {
      tempVal.textContent = parseFloat(tempSlider.value).toFixed(2);
    });

    document.querySelectorAll(".chip-btn").forEach((chip) => {
      chip.addEventListener("click", () => {
        const prompt = chip.dataset.prompt;
        document.getElementById("console-input").value = prompt;
        executeLivePrompt(prompt);
      });
    });

    const form = document.getElementById("console-form");
    const input = document.getElementById("console-input");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = input.value;
      input.value = "";
      executeLivePrompt(val);
    });

    initNeuralCanvas();
  }

  /* ========================================================================
     7. Ambient Atmospheric Light Field & Scroll Reveals
     ======================================================================== */

  function initAmbientBackground() {
    const canvas = document.getElementById("ambient-canvas");
    const ctx = canvas.getContext("2d");

    const orbs = [
      { x: 0.18, y: 0.22, r: 0.34, vx: 0.00022, vy: 0.00018, color: "rgba(59, 130, 246, 0.12)" },
      { x: 0.82, y: 0.28, r: 0.32, vx: -0.00018, vy: 0.00024, color: "rgba(139, 92, 246, 0.11)" },
      { x: 0.55, y: 0.78, r: 0.38, vx: 0.00015, vy: -0.00016, color: "rgba(6, 182, 212, 0.10)" }
    ];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    function render() {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const minDim = Math.max(w, h);
      for (const orb of orbs) {
        if (!prefersReducedMotion) {
          orb.x += orb.vx;
          orb.y += orb.vy;
          if (orb.x < 0.05 || orb.x > 0.95) orb.vx *= -1;
          if (orb.y < 0.05 || orb.y > 0.95) orb.vy *= -1;
        }

        const cx = orb.x * w;
        const cy = orb.y * h;
        const rad = orb.r * minDim;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) requestAnimationFrame(render);
    }

    requestAnimationFrame(render);
  }

  function initScrollEffects() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    document.querySelectorAll(".reveal-on-scroll").forEach((el) => observer.observe(el));

    // Active section link highlight
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");

    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((a) => {
              a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((sec) => navObs.observe(sec));
  }

  function initAccessPortal() {
    const form = document.getElementById("access-form");
    const email = document.getElementById("access-email");
    const feedback = document.getElementById("access-feedback");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!email.value.trim()) return;
      const key = "aether_live_" + Math.random().toString(36).slice(2, 10);
      feedback.textContent = `WORKSPACE RESERVED FOR ${email.value.trim().toUpperCase()} // KEY: ${key}`;
      feedback.removeAttribute("hidden");
      email.value = "";
    });
  }

  function initShareModal() {
    const backdrop = document.getElementById("share-modal-backdrop");
    const closeBtn = document.getElementById("share-modal-close");
    const openBtns = [
      document.getElementById("share-qr-btn"),
      document.getElementById("mobile-share-btn"),
      document.getElementById("footer-share-btn")
    ].filter(Boolean);

    const tabVercel = document.getElementById("share-tab-vercel");
    const tabGh = document.getElementById("share-tab-gh");
    const qrImg = document.getElementById("share-qr-img");
    const urlLink = document.getElementById("share-url-link");
    const copyBtn = document.getElementById("share-copy-btn");
    const dlBtn = document.getElementById("share-download-btn");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");

    const hosts = {
      vercel: {
        url: "https://aether-ai-dusky.vercel.app/",
        svg: "aether-ai-vercel-qr.svg",
        png: "aether-ai-vercel-qr.png"
      },
      gh: {
        url: "https://abhilashkarlapati.github.io/aether-ai/",
        svg: "aether-ai-qr.svg",
        png: "aether-ai-qr.png"
      }
    };

    let activeHost = window.location.hostname.includes("github.io") ? "gh" : "vercel";

    function renderHost(key) {
      activeHost = key;
      const cfg = hosts[key];
      qrImg.src = cfg.svg;
      urlLink.href = cfg.url;
      urlLink.textContent = cfg.url;
      dlBtn.href = cfg.png;
      dlBtn.setAttribute("download", cfg.png);
      tabVercel.classList.toggle("active", key === "vercel");
      tabGh.classList.toggle("active", key === "gh");
    }

    function openShare() {
      renderHost(activeHost);
      if (mobileDrawer && !mobileDrawer.hasAttribute("hidden")) {
        mobileDrawer.setAttribute("hidden", "");
        if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", "false");
      }
      backdrop.removeAttribute("hidden");
      document.body.classList.add("modal-open");
      requestAnimationFrame(() => backdrop.classList.add("is-visible"));
    }

    function closeShare() {
      backdrop.classList.remove("is-visible");
      document.body.classList.remove("modal-open");
      setTimeout(() => backdrop.setAttribute("hidden", ""), 320);
    }

    openBtns.forEach((b) => b.addEventListener("click", openShare));
    closeBtn.addEventListener("click", closeShare);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeShare();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !backdrop.hasAttribute("hidden")) closeShare();
    });

    tabVercel.addEventListener("click", () => renderHost("vercel"));
    tabGh.addEventListener("click", () => renderHost("gh"));

    copyBtn.addEventListener("click", async () => {
      const targetUrl = hosts[activeHost].url;
      try {
        await navigator.clipboard.writeText(targetUrl);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = targetUrl;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      const labelEl = copyBtn.querySelector("span");
      if (labelEl) {
        labelEl.textContent = "Copied!";
        setTimeout(() => { labelEl.textContent = "Copy Link"; }, 1800);
      }
    });
  }

  /* ========================================================================
     Bootstrap
     ======================================================================== */

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initMobileMenu();
    initPointerAura();
    initAmbientBackground();
    initHeroOrbit();
    initHorizontalTrack();
    initCaseStudyModal();
    initLiveLab();
    initScrollEffects();
    initAccessPortal();
    initShareModal();
    startSphereCanvasLoop();
  });
})();
