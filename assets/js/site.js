/* AnyClear Project Page Interactive Controller (Vanilla ES6, Zero External Dependencies)
 * Powers:
 *  1. Reading scroll progress, adaptive obsidian glass nav, specular glow cards & lazy videos
 *  2. Hero video play/pause, Fullscreen Showreel Modal & Retina Figure Lightbox
 *  3. Highlights Carousel with animated progress-bar dot pager
 *  4. 15-Embodiment Cinema Gallery + AnyClear Four-Pillar Switcher
 *  5. Interactive SVG BPTT vs. PPO, Homotopy Emergence & Pareto Scrubber Chart
 *  6. Retina 2x Shared Latent Space Manifold Explorer (Split / Auto-Schema / Live Morph)
 *  7. Live In-Browser 15-URDF Dark Precision CAD Telemetry Viewport (2x Retina)
 *  8. Closer-Look Mechanism Viewer, Dual-Video Comparison, 15-URDF Table, FAQ & BibTeX
 */
(() => {
  "use strict";

  // Retina 2x HiDPI Canvas scaler (keeps CSS aspect ratio while doubling pixel sharpness)
  function setupHiDPI(canvas, cssW, cssH) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  const PRETTY = {
    scout_mini: "AgileX Scout Mini",
    go2: "Unitree Go2",
    go2w: "Unitree Go2W",
    tron1: "LimX TRON 1",
    g1: "Unitree G1 Humanoid",
    realman: "RealMan RMC-AIDA-L",
    quad5_fpv: "5-in FPV Quadrotor",
    quadx2h: "QuadX2H Foldable",
    amphibious: "Amphibious Tilt-Rotor",
    blueboat: "BlueBoat 120 USV",
    wamv16: "OSRF WAM-V 16 USV",
    bluerov2: "BlueROV2 Heavy AUV",
    forklift_3t: "Forklift 3t (3,000 kg)",
    hexapod_6leg: "Hexapod 6-Leg (9L)",
    snake_3seg: "Snake 3-Seg Crawler",
  };

  const SHORT = {
    scout_mini: "Scout Mini", go2: "Go2", go2w: "Go2W", tron1: "TRON 1",
    g1: "Unitree G1", realman: "RealMan", quad5_fpv: "5-in FPV", quadx2h: "QuadX2H",
    amphibious: "Amphibious", blueboat: "BlueBoat 120", wamv16: "WAM-V 16", bluerov2: "BlueROV2",
    forklift_3t: "Forklift 3t ★", hexapod_6leg: "Hexapod 6-Leg ★", snake_3seg: "Snake 3-Seg ★",
  };

  const PAUSE_SVG = `<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><rect x="3" y="2.5" width="3.5" height="11" rx="1"/><rect x="9.5" y="2.5" width="3.5" height="11" rx="1"/></svg>`;
  const PLAY_SVG = `<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M4.2 2.6a.8.8 0 0 1 1.2-.7l8.2 5.4a.8.8 0 0 1 0 1.4l-8.2 5.4a.8.8 0 0 1-1.2-.7V2.6z"/></svg>`;

  // 1. Scroll Reveal + Viewport-Aware Lazy Video Loader (keeps initial web payload < 1.5 MB!)
  const rvObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); });
  }, { threshold: 0.08 });
  document.querySelectorAll(".rv").forEach((el) => rvObs.observe(el));

  const vidObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) {
        if (v.dataset.src && !v.getAttribute("src")) {
          v.src = v.dataset.src;
          v.load();
        }
        if (!v.dataset.userPaused) v.play().catch(() => {});
      } else {
        if (!v.paused) v.pause();
      }
    });
  }, { rootMargin: "260px 0px", threshold: 0.02 });
  document.querySelectorAll("video.lazy-vid").forEach((v) => vidObs.observe(v));

  // 1b. Hairline Top Reading Progress Rule + Gentle Carbon Masthead Adaptation
  const progressBar = document.getElementById("scrollProgress");
  const navShell = document.getElementById("navShell");
  const carbonBands = Array.from(document.querySelectorAll(".sec.carbon"));
  let scrollRaf = false;

  function syncChromeOnScroll() {
    scrollRaf = false;
    if (progressBar) {
      const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(100, (window.scrollY / maxS) * 100));
      progressBar.style.width = `${pct.toFixed(2)}%`;
    }
    if (navShell && carbonBands.length) {
      const overCarbon = carbonBands.some((sec) => {
        const r = sec.getBoundingClientRect();
        return r.top <= 56 && r.bottom >= 28;
      });
      navShell.classList.toggle("on-carbon", overCarbon);
    }
  }
  const queueChromeSync = () => {
    if (!scrollRaf) { scrollRaf = true; requestAnimationFrame(syncChromeOnScroll); }
  };
  window.addEventListener("scroll", queueChromeSync, { passive: true });
  window.addEventListener("resize", queueChromeSync, { passive: true });
  syncChromeOnScroll();

  // 2. Nav Explore Dropdown
  const expBtn = document.getElementById("exploreBtn");
  const expMenu = document.getElementById("exploreMenu");
  if (expBtn && expMenu) {
    expBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = expMenu.classList.toggle("open");
      expBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", () => {
      expMenu.classList.remove("open");
      expBtn.setAttribute("aria-expanded", "false");
    });
    expMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => expMenu.classList.remove("open")));
  }

  // 3. Hero Video Play/Pause & Film Modal
  const heroVid = document.getElementById("heroVideo");
  const heroBtn = document.getElementById("heroPlayBtn");
  if (heroVid && heroBtn) {
    heroBtn.addEventListener("click", () => {
      if (heroVid.paused) { heroVid.play(); heroBtn.innerHTML = PAUSE_SVG; }
      else { heroVid.pause(); heroBtn.innerHTML = PLAY_SVG; }
    });
  }

  const filmDialog = document.getElementById("filmDialog") || document.getElementById("filmModal");
  const filmVid = document.getElementById("filmVideo");
  document.querySelectorAll("[data-open-film]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!filmDialog) return;
      if (filmVid && filmVid.dataset.src && !filmVid.getAttribute("src")) {
        filmVid.src = filmVid.dataset.src;
      }
      filmDialog.showModal();
      if (filmVid) { filmVid.currentTime = 0; filmVid.play().catch(() => {}); }
    });
  });
  const filmClose = document.getElementById("filmCloseBtn") || document.getElementById("filmClose");
  if (filmClose && filmDialog) {
    filmClose.addEventListener("click", () => { filmDialog.close(); if (filmVid) filmVid.pause(); });
    filmDialog.addEventListener("click", (e) => {
      if (e.target === filmDialog) { filmDialog.close(); if (filmVid) filmVid.pause(); }
    });
    filmDialog.addEventListener("close", () => { if (filmVid) filmVid.pause(); });
  }

  // 3b. Retina Figure Lightbox (#figLightbox)
  const figFrame = document.getElementById("figFrame");
  const figLightbox = document.getElementById("figLightbox");
  const figLightboxImg = document.getElementById("figLightboxImg");
  const figLightboxTitle = document.getElementById("figLightboxTitle");
  const figLightboxClose = document.getElementById("figLightboxClose");
  if (figFrame && figLightbox && figLightboxImg) {
    figFrame.addEventListener("click", (e) => {
      const clickedImg = e.target.closest("img") || document.getElementById("v3PillarImg");
      if (!clickedImg || !clickedImg.getAttribute("src")) return;
      figLightboxImg.src = clickedImg.src;
      const pTitle = document.getElementById("v3PillarTitle");
      if (figLightboxTitle) {
        const subSrc = clickedImg.getAttribute("src") || "";
        figLightboxTitle.textContent = clickedImg.id === "v3PillarSubImg"
          ? (subSrc.includes("gravity_flapping_plate")
              ? (isZh()
                  ? "Fig. 6 · 真实重力三介质力矩安全与 2,000 Hz 非定常仿生扑翼三层实证图板"
                  : "Fig. 6 · Three-Tier Physical Proof Plate: Real-Gravity Wrench Safety & 2,000 Hz Unsteady Flapping Flight")
              : "Theorem 7 · Analytical Morse Critical Homotopy Gain Phase Transition")
          : (pTitle ? pTitle.textContent : "AnyClear Theoretical Verification Figure");
      }
      figLightbox.showModal();
    });
    if (figLightboxClose) figLightboxClose.addEventListener("click", () => figLightbox.close());
    figLightbox.addEventListener("click", (e) => {
      if (e.target === figLightbox) figLightbox.close();
    });
  }

  const v3ExpandBtn = document.getElementById("v3ExpandBtn");
  if (v3ExpandBtn && figFrame) {
    v3ExpandBtn.addEventListener("click", () => figFrame.click());
  }

  const I18N = window.ANYCLEAR_I18N || null;
  const isZh = () => !!(I18N && I18N.isZh());

  // 3c. Section 07 Manuscript Architecture & Overview Plate Switcher (#archSeg + #archFigFrame)
  const archSeg = document.getElementById("archSeg");
  const archFigImg = document.getElementById("archFigImg");
  const archFigCap = document.getElementById("archFigCap");
  const archPdfLink = document.getElementById("archPdfLink");
  const archFigFrame = document.getElementById("archFigFrame");
  const archExpandBtn = document.getElementById("archExpandBtn");
  const ARCH_PLATES = {
    fig2: {
      img: "assets/media/fig2_anyclear_v3_architecture.webp?v=113",
      pdf: "assets/media/fig2_anyclear_v3_architecture.pdf?v=113",
      title: "Fig. 2 · Unified AnyClear Architecture & Teacher-Free Training Loop",
      cap: "<strong>Fig. 2 · Unified AnyClear architecture &amp; teacher-free differentiable training.</strong> (a) Boot-time URDF Auto-Encoder Φ<sub>ω</sub> (0.078 ms), single 639.2K unified policy π<sub>θ</sub> (4-layer FiLM + 2-layer Tree-GNN + 4-head attn + exact Reynolds <i>Z</i><sub>2</sub> symmetrization ½(<i>f</i>+<i>Sf</i>∘<i>R</i>) with 0.0 error + Jacobian projection <i>w</i><sub>k</sub>; 252 µs Go2 / 173–536 µs ARM64 C++17; compact 363K Π-MLP fast path 10.4 µs), and Froude-invariant real-gravity Wrench-CBF (0.14 µs C++17) before 200 Hz RK4 closed-loop execution. (b) Analytic BPTT across 256 heterogeneous URDFs/batch combining 3D ESDF ↔ Smooth-SAT clearance with Morse-index homotopy saddle escape and epistemic PNR halting."
    },
    fig1: {
      img: "assets/media/fig1_anyclear_teaser.webp?v=119",
      pdf: "assets/media/fig1_anyclear_teaser.pdf?v=119",
      title: "Fig. 1 · AnyClear 15-URDF Cross-Embodiment Fleet & 1.16×10¹⁰× Mass-Span Overview",
      cap: "<strong>Fig. 1 · One unified differentiable body-schema policy across 15 heterogeneous URDFs and 1.16×10<sup>10</sup>× in mass.</strong> (a) All 12 real terrestrial, aerial, surface, and subsea platforms alongside 3 completely unseen zero-shot URDFs (Hexapod 6-Leg, Snake 3-Seg, 3,000 kg Forklift; 100.0% completion, 0.0% collision) and exact allometric Buckingham-Π invariance spanning 259 mg Harvard RoboBee X-Wing and 93 g Bat Bot B2 through 3,000 t Mega-Forklift (99.4% isometric across 4.17×10<sup>9</sup>×; 95.0% 4-tier bio-flapping). (b) Chronophotographic 3-pose strobes of emergent teacher-free 200 Hz RK4 whole-body 3D clearance across all four physical media."
    },
    fig10: {
      img: "assets/media/fig_v3_gravity_flapping_plate.webp?v=119",
      pdf: "assets/media/fig_v3_gravity_flapping_plate.pdf?v=119",
      title: "Fig. 6 · Three-Tier Physical Proof Plate: Real-Gravity Wrench Safety & 2,000 Hz Unsteady Flapping Flight",
      cap: "<strong>Fig. 6 · Three-tier physical proof of real-gravity wrench safety &amp; 2,000 Hz unsteady bio-inspired flapping flight.</strong> (a–d) Photorealistic ray-traced frames with paired geometry-only failure or 3D ∞ loop insets directly above aligned free-body mechanics schematics across Forklift 3t ZMP braking (42° tip → 0° halt), 5-in FPV 90° vertical-slit pre-heave (4.3× less drop), BlueBoat 120 Fossen Munk cancellation (T0 100%), and Bat Bot B2 2,000 Hz 324-tri BEMT free flight (−53° bank, +7.2 cm clearance). (e–g) Zero-shot 1,625× bio-flapping ladder (95.0% vs. 63.1% w/o Π, +31.9 pp), 40-episode ±10% DR BEMT stress test (97.5%; 95.0% vs. 60.0% on 3D climb/dive; 0.0% level-wing), and live 3D ∞ bank tracking with +6.9 to +7.2 cm exact 212-vertex gate clearance."
    }
  };
  let curArchKey = "fig2";
  function renderArchPlate() {
    const spec = ARCH_PLATES[curArchKey] || ARCH_PLATES.fig2;
    const loc = isZh() && I18N.ZH_ARCH[curArchKey] ? I18N.ZH_ARCH[curArchKey] : spec;
    if (archFigImg) {
      archFigImg.src = spec.img;
      archFigImg.alt = loc.title;
    }
    if (archFigCap) archFigCap.innerHTML = loc.cap;
    if (archPdfLink) archPdfLink.href = spec.pdf;
  }
  if (archSeg && archFigImg) {
    archSeg.querySelectorAll("button[data-arch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-arch");
        if (!ARCH_PLATES[key]) return;
        curArchKey = key;
        archSeg.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
        renderArchPlate();
      });
    });
    window.addEventListener("anyclear:langchange", renderArchPlate);
  }
  function openArchLightbox() {
    if (!figLightbox || !figLightboxImg) return;
    const spec = ARCH_PLATES[curArchKey] || ARCH_PLATES.fig2;
    const loc = isZh() && I18N.ZH_ARCH[curArchKey] ? I18N.ZH_ARCH[curArchKey] : spec;
    figLightboxImg.src = spec.img;
    if (figLightboxTitle) figLightboxTitle.textContent = loc.title;
    figLightbox.showModal();
  }
  if (archFigFrame) archFigFrame.addEventListener("click", openArchLightbox);
  if (archExpandBtn) archExpandBtn.addEventListener("click", openArchLightbox);

  // 4. Highlights Carousel — Manual Horizontal Swipe / Prev-Next / Dot Pager (No Auto-Rotation)
  const hlSec = document.getElementById("highlights");
  const hlTrack = document.getElementById("hlTrack");
  const hlDots = Array.from(document.querySelectorAll(".pdot"));
  const hlPrevBtn = document.getElementById("hlPrevBtn");
  const hlNextBtn = document.getElementById("hlNextBtn");
  const hlCards = hlTrack ? Array.from(hlTrack.querySelectorAll(".hcard")) : [];
  let hlIdx = 0;
  let hlScrollRaf = 0;

  function activateHighlightVideo(idx) {
    const card = hlCards[idx];
    if (!card) return;
    const v = card.querySelector("video.lazy-vid");
    if (v) {
      if (v.dataset.src && !v.getAttribute("src")) {
        v.src = v.dataset.src;
        v.load();
      }
      v.play().catch(() => {});
    }
  }

  function syncHighlightUI(idx) {
    hlIdx = Math.max(0, Math.min(idx, hlDots.length - 1));
    hlDots.forEach((d, i) => d.classList.toggle("active", i === hlIdx));
    if (hlPrevBtn) hlPrevBtn.disabled = hlIdx <= 0;
    if (hlNextBtn) hlNextBtn.disabled = hlIdx >= hlDots.length - 1;
    activateHighlightVideo(hlIdx);
  }

  function goHighlight(idx) {
    const clamped = Math.max(0, Math.min(idx, hlDots.length - 1));
    syncHighlightUI(clamped);
    if (hlTrack && hlCards[clamped]) {
      const card = hlCards[clamped];
      const targetLeft = card.offsetLeft - (hlTrack.clientWidth - card.offsetWidth) / 2;
      hlTrack.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  }

  if (hlTrack && hlDots.length) {
    hlDots.forEach((d, i) => d.addEventListener("click", () => goHighlight(i)));
    if (hlPrevBtn) hlPrevBtn.addEventListener("click", () => goHighlight(hlIdx - 1));
    if (hlNextBtn) hlNextBtn.addEventListener("click", () => goHighlight(hlIdx + 1));

    hlTrack.addEventListener("scroll", () => {
      if (hlScrollRaf) return;
      hlScrollRaf = requestAnimationFrame(() => {
        hlScrollRaf = 0;
        const center = hlTrack.scrollLeft + hlTrack.clientWidth / 2;
        let bestIdx = hlIdx;
        let bestDist = Infinity;
        hlCards.forEach((card, i) => {
          const dist = Math.abs((card.offsetLeft + card.offsetWidth / 2) - center);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = i;
          }
        });
        if (bestIdx !== hlIdx) syncHighlightUI(bestIdx);
      });
    }, { passive: true });

    syncHighlightUI(0);
    if (hlSec) {
      const hlObs = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) activateHighlightVideo(hlIdx);
      }, { threshold: 0.2 });
      hlObs.observe(hlSec);
    }
  }

  // 4b. Complete 15/15 Embodiment 360-Degree Circuit Gallery Explorer (on-click lazy MP4 loading)
  const FLEET15 = [
    { key: "forklift_3t",  dom: "novel",  novel: true,  label: "Forklift 3t ★",        title: "Counterbalanced Forklift (3t · 3,000 kg) ★",      desc: "Unseen zero-shot URDF · 360° 6-gate thin-panel circuit · lowers hydraulic mast & pallet dynamically under low overhead gates (100.0%)." },
    { key: "hexapod_6leg", dom: "novel",  novel: true,  label: "Hexapod 6-Leg ★",      title: "6-Legged Industrial Hexapod (9 Links) ★",          desc: "Unseen zero-shot URDF · 3-tier 12-riser oak stairs (0.70 m) + 8-gate pavilion · climbs with zero-slip tripod IK, crouch-splays under crest low gates, and un-splays for narrow pinches (100.0%)." },
    { key: "snake_3seg",   dom: "novel",  novel: true,  label: "Snake 3-Seg ★",        title: "3-Segment Articulated Tracked Snake ★",            desc: "Unseen zero-shot URDF · 360° 6-gate thin-panel circuit · retracts lateral sensor pods flush along flanks through narrow structural slits (100.0%)." },
    { key: "scout_mini",   dom: "ground", novel: false, label: "AgileX Scout Mini",    title: "AgileX Scout Mini (4-Wheel UGV · 23 kg)",          desc: "360° 6-gate thin-panel circuit · precision centerline tracking and speed modulation through consecutive narrow pinches and low gates (100.0%)." },
    { key: "go2",          dom: "ground", novel: false, label: "Unitree Go2",      title: "Unitree Go2 (12-DoF Quadruped · 15.2 kg)",     desc: "3-tier 12-riser oak stairs (1.26 m) + 8-gate pavilion · zero-slip diagonal trot stair ascent, mid-flight low-gate crouch-splay, mezzanine & 12.5° ramp descent (100.0%)." },
    { key: "go2w",         dom: "ground", novel: false, label: "Unitree Go2W",         title: "Unitree Go2W (16-DoF Wheel-Legged · 18.0 kg)",     desc: "3-tier 12-riser oak stairs (1.26 m) + 8-gate pavilion · hybrid wheeled stair-stepping seamlessly transitioning to active-leveling 4-wheel rolling down the warm-oak ramp." },
    { key: "tron1",        dom: "ground", novel: false, label: "LimX TRON 1",          title: "LimX TRON 1 (Wheel-Biped · 20.5 kg)",              desc: "3-tier 12-riser oak stairs (1.26 m) + 8-gate pavilion · alternating wheel-biped stair climbing, active-suspension rolling across skybridge/mezzanine & deep low-gate crouch (100.0%)." },
    { key: "g1",           dom: "ground", novel: false, label: "Unitree G1 Humanoid",  title: "Unitree G1 Humanoid (29-DoF · 35.0 kg)",           desc: "3-tier 12-riser oak stairs (1.74 m) + 8-gate pavilion · zero-slip 6-DoF bipedal stair ascent, emergent 45° waist-bow ducking across the skybridge crest & 13.5° ramp stride." },
    { key: "realman",      dom: "ground", novel: false, label: "RealMan RMC-AIDA-L",   title: "RealMan RMC-AIDA-L (16-DoF Dual-Arm · 110 kg)",    desc: "360° 6-gate thin-panel circuit · simultaneous prismatic spine lift (q1) and bilateral arm tucking (q2) through compound height-and-width gates (100.0%)." },
    { key: "quad5_fpv",    dom: "aerial", novel: false, label: "5-in FPV Quadrotor",   title: "5-in TBS Source One FPV Quadrotor (0.72 kg)",      desc: "360° 6-gate tilted aerial circuit · high-speed SE(3) ±40° banked agile flight through narrow tilted thin-panel windows with depth-occluded 3D trajectory ribbon (100.0%)." },
    { key: "quadx2h",      dom: "aerial", novel: false, label: "QuadX2H Morph UAV",    title: "QuadX2H Foldable Morphing Quadrotor (1.45 kg)",    desc: "360° 6-gate tilted aerial circuit · actively folds all four carbon arms from wide X-config (0.44 m) to narrow H-config (0.26 m) through ±36° tilted slits (100.0%)." },
    { key: "amphibious",   dom: "aerial", novel: false, label: "Amphibious Wheel-Wing",title: "Amphibious Tilt-Rotor Wheel-Wing UAV (2.15 kg)",   desc: "360° 6-gate land–air amphibious circuit · drives on four zero-slip wheels through narrow ground gates, pre-morphs 0°→90° in open space to clear Cor. 1.1 arc-bulge, takes off in horizontal quadrotor mode through ±36° tilted aerial gates, and lands back to wheel drive (97.5%)." },
    { key: "blueboat",     dom: "marine", novel: false, label: "BlueBoat 120 USV",     title: "BlueRobotics BlueBoat 120 Compact USV (22.0 kg)",  desc: "360° 6-gate surface pool circuit · Fossen quadratic hydrodynamics and motorized 74° D435i/LiDAR mast folding beneath low thin-panel bridges (100.0%)." },
    { key: "wamv16",       dom: "marine", novel: false, label: "OSRF WAM-V 16 USV",    title: "OSRF WAM-V 16 Heavy Twin-Hull USV (310.0 kg)",     desc: "360° 6-gate surface pool circuit · Fossen Crab-Boost speed surging under cross-current shear through wide twin-hull gates (100.0%)." },
    { key: "bluerov2",     dom: "marine", novel: false, label: "BlueROV2 Heavy AUV",   title: "BlueROV2 Heavy 6-DoF Subsea AUV (13.5 kg)",        desc: "360° 6-gate subsea circuit · alternating ±45° diagonal rolls and ±86° vertical knife-edge slit slicing with 0.0 N contact (100.0%)." },
  ];
  const fleetPills = document.getElementById("fleetPills");
  const fleetDomBtns = Array.from(document.querySelectorAll("#fleetDomainSeg button"));
  const fleetVid = document.getElementById("fleetVideo");
  const fleetName = document.getElementById("fleetName");
  const fleetDesc = document.getElementById("fleetDesc");
  const fleetPlayBtn = document.getElementById("fleetPlayBtn");
  let curFleetKey = "forklift_3t";
  let curFleetDom = "all";

  function fleetLoc(item) {
    return (isZh() && I18N.ZH_FLEET[item.key]) ? I18N.ZH_FLEET[item.key] : item;
  }

  function selectFleetRobot(key, autoPlay) {
    const item = FLEET15.find((x) => x.key === key) || FLEET15[0];
    curFleetKey = item.key;
    if (fleetPills) {
      fleetPills.querySelectorAll(".fpill").forEach((b) => b.classList.toggle("active", b.dataset.key === item.key));
    }
    if (fleetVid) {
      const mp4 = `assets/media/emb_${item.key}.mp4?v=97`;
      const webp = `assets/media/emb_${item.key}.webp?v=97`;
      fleetVid.poster = webp;
      fleetVid.dataset.src = mp4;
      if (autoPlay || fleetVid.getAttribute("src")) {
        fleetVid.src = mp4;
        fleetVid.dataset.userPaused = "";
        fleetVid.currentTime = 0;
        fleetVid.play().catch(() => {});
        if (fleetPlayBtn) fleetPlayBtn.innerHTML = PAUSE_SVG;
      }
    }
    const loc = fleetLoc(item);
    if (fleetName) fleetName.textContent = loc.title;
    if (fleetDesc) fleetDesc.textContent = loc.desc;
  }

  function renderFleetPills() {
    if (!fleetPills) return;
    const list = curFleetDom === "all" ? FLEET15 : FLEET15.filter((x) => x.dom === curFleetDom);
    fleetPills.innerHTML = list.map((x) => {
      const loc = fleetLoc(x);
      return `<button class="fpill${x.novel ? " novel" : ""}${x.key === curFleetKey ? " active" : ""}" data-key="${x.key}">${loc.label}</button>`;
    }).join("");
    fleetPills.querySelectorAll(".fpill").forEach((b) => {
      b.addEventListener("click", () => selectFleetRobot(b.dataset.key, true));
    });
    if (!list.some((x) => x.key === curFleetKey) && list.length) {
      selectFleetRobot(list[0].key, true);
    } else {
      const curItem = FLEET15.find((x) => x.key === curFleetKey) || FLEET15[0];
      const loc = fleetLoc(curItem);
      if (fleetName) fleetName.textContent = loc.title;
      if (fleetDesc) fleetDesc.textContent = loc.desc;
    }
  }

  if (fleetPills) {
    renderFleetPills();
    window.addEventListener("anyclear:langchange", renderFleetPills);
    fleetDomBtns.forEach((b) => b.addEventListener("click", () => {
      curFleetDom = b.dataset.dom;
      fleetDomBtns.forEach((x) => x.classList.toggle("active", x === b));
      renderFleetPills();
    }));
    if (fleetPlayBtn && fleetVid) {
      fleetPlayBtn.addEventListener("click", () => {
        if (fleetVid.paused) {
          if (!fleetVid.getAttribute("src") && fleetVid.dataset.src) fleetVid.src = fleetVid.dataset.src;
          fleetVid.dataset.userPaused = "";
          fleetVid.play().catch(() => {});
          fleetPlayBtn.innerHTML = PAUSE_SVG;
        } else {
          fleetVid.dataset.userPaused = "1";
          fleetVid.pause();
          fleetPlayBtn.innerHTML = PLAY_SVG;
        }
      });
    }
  }

  // 5. Closer-Look Mechanism Accordion Viewer
  const CLOSER_ITEMS = [
    { src: "assets/media/closer_crouch.mp4?v=97", poster: "assets/media/closer_crouch.webp?v=97", label: "Hexapod 6-Leg (Unseen Zero-Shot) · 12-Riser Stairs + Crest Crouch-Splay" },
    { src: "assets/media/closer_realman.mp4?v=97", poster: "assets/media/closer_realman.webp?v=97", label: "RealMan RMC-AIDA-L (110 kg) · Independent Lift q1 + Arm Tuck q2" },
    { src: "assets/media/closer_roll_bulge.mp4?v=97", poster: "assets/media/closer_roll_bulge.webp?v=97", label: "Amphibious Tilt-Rotor (Land–Air) · Ground Drive → Cor. 1.1 Open-Space Morph → Takeoff & ±36° Aerial Gate" },
    { src: "assets/media/closer_pnr.mp4?v=97", poster: "assets/media/closer_pnr.webp?v=97", label: "Forklift 3t (3,000 kg, Unseen) · Theorem 4 Epistemic Blackout PNR Halt" },
  ];
  const closerVid = document.getElementById("closerVideo");
  const closerLabel = document.getElementById("closerLabel");
  const closerFill = document.getElementById("closerFill");
  const closerTime = document.getElementById("closerTime");
  const closerProg = document.getElementById("closerProg");
  const closerPlayBtn = document.getElementById("closerPlayBtn");
  const chips = Array.from(document.querySelectorAll(".chip"));

  let curCloserIdx = 0;
  function updateCloserLabel() {
    if (!closerLabel || !CLOSER_ITEMS[curCloserIdx]) return;
    closerLabel.textContent = (isZh() && I18N.ZH_CLOSER[curCloserIdx])
      ? I18N.ZH_CLOSER[curCloserIdx]
      : CLOSER_ITEMS[curCloserIdx].label;
  }
  chips.forEach((ch, i) => {
    ch.addEventListener("click", () => {
      curCloserIdx = i;
      chips.forEach((c) => { c.classList.remove("active"); c.removeAttribute("data-open"); });
      ch.classList.add("active");
      ch.setAttribute("data-open", "");
      if (closerVid && CLOSER_ITEMS[i]) {
        closerVid.poster = CLOSER_ITEMS[i].poster;
        closerVid.src = CLOSER_ITEMS[i].src;
        closerVid.dataset.src = CLOSER_ITEMS[i].src;
        closerVid.dataset.userPaused = "";
        closerVid.currentTime = 0;
        closerVid.play().catch(() => {});
        if (closerPlayBtn) closerPlayBtn.innerHTML = PAUSE_SVG;
      }
      updateCloserLabel();
    });
  });
  window.addEventListener("anyclear:langchange", updateCloserLabel);

  if (closerVid) {
    closerVid.addEventListener("timeupdate", () => {
      const dur = closerVid.duration || 1;
      const pct = Math.min(100, (closerVid.currentTime / dur) * 100);
      if (closerFill) closerFill.style.width = `${pct}%`;
      if (closerTime) closerTime.textContent = `${closerVid.currentTime.toFixed(1)}s / ${dur.toFixed(1)}s`;
    });
    if (closerProg) {
      let dragging = false;
      const seekAt = (clientX) => {
        const rect = closerProg.getBoundingClientRect();
        const frac = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        if (closerVid.duration) closerVid.currentTime = frac * closerVid.duration;
        if (closerFill) closerFill.style.width = `${frac * 100}%`;
      };
      closerProg.addEventListener("pointerdown", (e) => {
        dragging = true;
        closerProg.setPointerCapture(e.pointerId);
        seekAt(e.clientX);
      });
      closerProg.addEventListener("pointermove", (e) => { if (dragging) seekAt(e.clientX); });
      closerProg.addEventListener("pointerup", () => { dragging = false; });
      closerProg.addEventListener("pointercancel", () => { dragging = false; });
    }
    if (closerPlayBtn) {
      closerPlayBtn.addEventListener("click", () => {
        if (closerVid.paused) { closerVid.play(); closerPlayBtn.innerHTML = PAUSE_SVG; }
        else { closerVid.pause(); closerPlayBtn.innerHTML = PLAY_SVG; }
      });
    }
  }

  // 6. Side-by-Side Synchronized Dual-Video Switcher
  const CMP_PAIRS = [
    {
      baseSrc: "assets/media/cmp_forklift_base.mp4?v=97",
      oursSrc: "assets/media/cmp_forklift_ours.mp4?v=97",
      basePoster: "assets/media/cmp_forklift_base.webp?v=97",
      oursPoster: "assets/media/cmp_forklift_ours.webp?v=97",
      baseLbl: "<strong>Rigid-Naive</strong> · raised 2.90 m mast collides",
      oursLbl: "<strong>AnyClear Zero-Shot</strong> · drops 0.90 m mast (100.0%)",
      caption: "<strong>3,000 kg Forklift (unseen URDF, 10× heavier than any training robot).</strong> Rigid-Naive fails 100% of low overhead gates; AnyClear achieves 100.0% zero-shot.",
    },
    {
      baseSrc: "assets/media/cmp_hexapod_base.mp4?v=97",
      oursSrc: "assets/media/cmp_hexapod_ours.mp4?v=97",
      basePoster: "assets/media/cmp_hexapod_base.webp?v=97",
      oursPoster: "assets/media/cmp_hexapod_ours.webp?v=97",
      baseLbl: "<strong>Rigid-Naive</strong> · upright chassis collides at 12-riser skybridge crest",
      oursLbl: "<strong>AnyClear Zero-Shot</strong> · climbs 12 risers + crouch-splay recovery (100.0%)",
      caption: "<strong>9-Link 6-Legged Hexapod (unseen URDF topology).</strong> Climbs the 12-riser oak staircase, crouch-splays beneath the bronze crest gate, and stands tall before the narrow skybridge pinch.",
    },
    {
      baseSrc: "assets/media/cmp_realman_base.mp4?v=97",
      oursSrc: "assets/media/cmp_realman_ours.mp4?v=97",
      basePoster: "assets/media/cmp_realman_base.webp?v=97",
      oursPoster: "assets/media/cmp_realman_ours.webp?v=97",
      baseLbl: "<strong>Single-Axis / No-Homotopy</strong> · arm clips gate jamb (50.0%)",
      oursLbl: "<strong>AnyClear Teacher-Free</strong> · simultaneous lift + tuck (100.0%)",
      caption: "<strong>RealMan RMC-AIDA-L (110 kg, 16-DoF dual-arm manipulator).</strong> Annealed geometric homotopy unlocks simultaneous spine lift (q1) and bilateral arm tucking (q2) for a +50.0 pp causal gain.",
    },
    {
      baseSrc: "assets/media/cmp_g1_base.mp4?v=97",
      oursSrc: "assets/media/cmp_g1_ours.mp4?v=97",
      basePoster: "assets/media/cmp_g1_base.webp?v=97",
      oursPoster: "assets/media/cmp_g1_ours.webp?v=97",
      baseLbl: "<strong>Fixed-PSF Baseline</strong> · blocked upright at 1.74 m skybridge crest",
      oursLbl: "<strong>AnyClear</strong> · climbs 12 risers + 45° waist bow clears cleanly",
      caption: "<strong>Unitree G1 29-DoF Humanoid (12-riser 1.74 m skybridge crest gate).</strong> Fixed-envelope planners stall upright at the lintel; active body-clearance navigation bows cleanly through.",
    },
    {
      baseSrc: "assets/media/cmp_bluerov2_base.mp4?v=97",
      oursSrc: "assets/media/cmp_bluerov2_ours.mp4?v=97",
      basePoster: "assets/media/cmp_bluerov2_base.webp?v=97",
      oursPoster: "assets/media/cmp_bluerov2_ours.webp?v=97",
      baseLbl: "<strong>Limited-Roll Baseline</strong> · hits narrow vertical slit (0.0% T1)",
      oursLbl: "<strong>AnyClear Teacher-Free</strong> · +86° knife-edge roll (100.0%)",
      caption: "<strong>BlueROV2 Heavy 6-DoF Subsea AUV.</strong> Executes +86° knife-edge roll in open water to slice cleanly through the narrow vertical subsea slit with 0.0 N contact.",
    },
  ];
  const cmpBtns = Array.from(document.querySelectorAll("#cmpSeg button"));
  const cmpBaseVid = document.getElementById("cmpBaseVid");
  const cmpOursVid = document.getElementById("cmpOursVid");
  const cmpBaseLbl = document.getElementById("cmpBaseLbl");
  const cmpOursLbl = document.getElementById("cmpOursLbl");
  const cmpCaption = document.getElementById("cmpCaption");
  const cmpPlayBtn = document.getElementById("cmpPlayBtn");

  let curCmpIdx = 0;
  function updateCmpText() {
    const p = CMP_PAIRS[curCmpIdx];
    if (!p) return;
    const loc = (isZh() && I18N.ZH_CMP[curCmpIdx]) ? I18N.ZH_CMP[curCmpIdx] : p;
    if (cmpBaseLbl) cmpBaseLbl.innerHTML = loc.baseLbl;
    if (cmpOursLbl) cmpOursLbl.innerHTML = loc.oursLbl;
    if (cmpCaption) cmpCaption.innerHTML = loc.caption;
  }

  function selectCmp(idx) {
    const p = CMP_PAIRS[idx];
    if (!p) return;
    curCmpIdx = idx;
    cmpBtns.forEach((b, i) => b.classList.toggle("active", i === idx));
    if (cmpBaseVid) {
      cmpBaseVid.poster = p.basePoster;
      cmpBaseVid.src = p.baseSrc;
      cmpBaseVid.dataset.src = p.baseSrc;
      cmpBaseVid.dataset.userPaused = "";
      cmpBaseVid.currentTime = 0;
      cmpBaseVid.play().catch(() => {});
    }
    if (cmpOursVid) {
      cmpOursVid.poster = p.oursPoster;
      cmpOursVid.src = p.oursSrc;
      cmpOursVid.dataset.src = p.oursSrc;
      cmpOursVid.dataset.userPaused = "";
      cmpOursVid.currentTime = 0;
      cmpOursVid.play().catch(() => {});
    }
    updateCmpText();
    if (cmpPlayBtn) cmpPlayBtn.innerHTML = PAUSE_SVG;
  }

  cmpBtns.forEach((b, i) => b.addEventListener("click", () => selectCmp(i)));
  if (cmpPlayBtn && cmpBaseVid && cmpOursVid) {
    cmpPlayBtn.addEventListener("click", () => {
      if (cmpBaseVid.paused) {
        cmpBaseVid.play(); cmpOursVid.play(); cmpPlayBtn.innerHTML = PAUSE_SVG;
      } else {
        cmpBaseVid.pause(); cmpOursVid.pause(); cmpPlayBtn.innerHTML = PLAY_SVG;
      }
    });
  }

  // 7. Why-It-Works Carousel Prev/Next Arrows
  const wTrack = document.getElementById("wTrack");
  const wPrev = document.getElementById("wPrev");
  const wNext = document.getElementById("wNext");
  if (wTrack && wPrev && wNext) {
    wPrev.addEventListener("click", () => wTrack.scrollBy({ left: -540, behavior: "smooth" }));
    wNext.addEventListener("click", () => wTrack.scrollBy({ left: 540, behavior: "smooth" }));
  }

  // 8. FAQ Expand All + BibTeX Copy
  window.addEventListener("anyclear:langchange", updateCmpText);
  const faqBtn = document.getElementById("faqExpandBtn");
  const faqList = document.getElementById("faqList");
  if (faqBtn && faqList) {
    let allOpen = false;
    const syncFaqLabel = () => {
      faqBtn.textContent = allOpen
        ? (isZh() ? I18N.ZH_UI.faq_collapse : "Collapse all")
        : (isZh() ? I18N.ZH_UI.faq_expand : "Expand all");
    };
    faqBtn.addEventListener("click", () => {
      allOpen = !allOpen;
      faqList.querySelectorAll("details").forEach((d) => { d.open = allOpen; });
      syncFaqLabel();
    });
    window.addEventListener("anyclear:langchange", syncFaqLabel);
  }

  const copyBtn = document.getElementById("bibCopyBtn");
  const bibText = document.getElementById("bibText");
  if (copyBtn && bibText) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(bibText.textContent.trim());
        copyBtn.textContent = isZh() ? I18N.ZH_UI.copied : "Copied";
        setTimeout(() => { copyBtn.textContent = isZh() ? I18N.ZH_UI.copy : "Copy"; }, 1800);
      } catch {
        copyBtn.textContent = isZh() ? "请手动复制" : "Select & Copy";
      }
    });
  }

  // 9. Load Real 15-URDF Data (works seamlessly via BOTH file:// double-click AND http/GitHub Pages!)
  const dataPromise = window.ANYCLEAR_SITE_DATA
    ? Promise.resolve(window.ANYCLEAR_SITE_DATA)
    : fetch("assets/data/anyclear_site_data.json?v=97").then((r) => r.json());
  dataPromise
    .then((DATA) => {
      buildMainCharts(DATA);
      buildLatentManifoldExplorer(DATA);
      buildTable15(DATA);
      buildWhySVGs(DATA);
      buildPlayground(DATA);
    })
    .catch((err) => console.error("Failed to load AnyClear site data:", err));

  /* ---------- Interactive SVG Scrubber Chart (#scale: BPTT vs PPO / Emergence / Pareto) ---------- */
  function buildMainCharts(DATA) {
    const svg = document.getElementById("scaleSvg");
    const tip = document.getElementById("scrubTip");
    const segBtns = Array.from(document.querySelectorAll("#scaleSeg button"));
    const titleEl = document.getElementById("scaleChartTitle");
    const subEl = document.getElementById("scaleChartSub");
    if (!svg) return;

    let mode = "ppo";

    function renderBpttVsPpo() {
      if (titleEl) titleEl.textContent = isZh() ? I18N.ZH_UI.scale_ppo_t : "Differentiable BPTT vs. Model-Free PPO across 3.0M interaction steps";
      if (subEl) subEl.textContent = isZh() ? I18N.ZH_UI.scale_ppo_s : "Same 269k FiLM-MLP architecture · Hover or drag across steps to inspect real BPTT emergence vs. PPO per-robot collapse";
      const W = 960, H = 376, padL = 62, padR = 30, padT = 46, padB = 48;
      const pw = W - padL - padR, ph = H - padT - padB;
      const maxM = 3.05;
      const sx = (m) => padL + (Math.min(maxM, m) / maxM) * pw;
      const sy = (pct) => padT + ph - (pct / 106) * ph;

      // Exact real measured series mapped to identical Environment Transition Steps (Millions)!
      const ppoPts = (DATA.ppo_scaling || []).map((p) => ({
        m: p.env_steps / 1e6,
        sr: p.pooled_success_pct,
        elapsed_s: p.elapsed_s,
        per: p.per_embodiment || {},
      }));
      const bpttV2 = (DATA.hist_full || [])
        .map((r) => ({ m: (r.u * 7168) / 1e6, sr: r.safe, u: r.u, elapsed_s: r.elapsed_s || 0 }))
        .filter((r) => r.m <= 3.15);
      const bpttV3 = (DATA.hist_v3_pi || [])
        .map((r) => ({ m: r.steps_m, sr: r.safe, u: r.u, elapsed_s: r.elapsed_s || 0 }))
        .filter((r) => r.m <= 3.15);

      const pathV2 = bpttV2.map((r, i) => `${i ? "L" : "M"}${sx(r.m).toFixed(1)},${sy(r.sr).toFixed(1)}`).join(" ");
      const pathV3 = bpttV3.map((r, i) => `${i ? "L" : "M"}${sx(r.m).toFixed(1)},${sy(r.sr).toFixed(1)}`).join(" ");
      const pathPpo = ppoPts.map((r, i) => `${i ? "L" : "M"}${sx(r.m).toFixed(1)},${sy(r.sr).toFixed(1)}`).join(" ");

      // Shaded sample-efficiency gap polygon between AnyClear BPTT (v2) and PPO!
      const ppoInterp = (m) => {
        if (!ppoPts.length) return 4.2;
        if (m <= ppoPts[0].m) return ppoPts[0].sr;
        for (let i = 0; i < ppoPts.length - 1; i++) {
          if (m <= ppoPts[i + 1].m) {
            const t = (m - ppoPts[i].m) / Math.max(1e-6, ppoPts[i + 1].m - ppoPts[i].m);
            return ppoPts[i].sr * (1 - t) + ppoPts[i + 1].sr * t;
          }
        }
        return ppoPts[ppoPts.length - 1].sr;
      };
      const gapPolyPts = [
        ...bpttV2.map((r) => `${sx(r.m).toFixed(1)},${sy(r.sr).toFixed(1)}`),
        ...bpttV2.slice().reverse().map((r) => `${sx(r.m).toFixed(1)},${sy(ppoInterp(r.m)).toFixed(1)}`),
      ].join(" ");

      let grid = "";
      [0, 20, 40, 60, 80, 100].forEach((v) => {
        const y = sy(v);
        grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#eceae4" stroke-width="1"/>`;
        grid += `<text x="${padL - 10}" y="${y + 4}" text-anchor="end" font-size="11" fill="#6e6e73" font-family="'SF Mono',ui-monospace,Menlo,monospace">${v}%</text>`;
      });
      [0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0].forEach((m) => {
        const x = sx(m);
        grid += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + ph}" stroke="#f3f1ec" stroke-width="1"/>`;
        grid += `<text x="${x}" y="${H - 22}" text-anchor="middle" font-size="11" fill="#6e6e73" font-family="'SF Mono',ui-monospace,Menlo,monospace">${m.toFixed(1)}M</text>`;
      });

      const ppoDots = ppoPts.map((p) => {
        const x = sx(p.m), y = sy(p.sr);
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.8" fill="#d93025" stroke="#fff" stroke-width="1.8"/>
                <text x="${x.toFixed(1)}" y="${(y - 10).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#d93025" font-family="'SF Mono',ui-monospace,Menlo,monospace">${p.sr.toFixed(1)}%</text>`;
      }).join("");

      const yV1 = sy(92.7);
      const xGap = sx(1.36);
      const yGapMid = 0.5 * (sy(85.0) + sy(6.0));

      const zh = isZh();
      const legV2 = zh ? "AnyClear（有量纲）BPTT (94.5%)" : "AnyClear (SI) BPTT (94.5%)";
      const legV3 = zh ? "AnyClear（Π-尺度）BPTT (97.7%)" : "AnyClear (Π-Scale) BPTT (97.7%)";
      const legV1 = zh ? "固定描述子 (92.7%)" : "20-D Fixed (92.7%)";
      const legPpo = zh ? "无模型 PPO（修复后停滞 16.1%）" : "Model-Free PPO (Fixed, 16.1%)";
      const callTop = zh ? "Phase-1 同构对比：92.7% vs. 16.1%（+76.6 pp）" : "Phase-1 Same-Net: 92.7% vs. 16.1% (+76.6 pp)";
      const callSub = zh ? "精确解析物理梯度对比标量强化学习" : "Exact analytical gradients vs. scalar RL";
      const xAxisLbl = zh ? "环境交互步数（百万步）· 相同 12 款多连杆物理引擎" : "Environment Interaction Steps (Millions) · Identical 12-Embodiment Multi-Link Physics";

      svg.innerHTML = `
        <defs>
          <linearGradient id="bpttGapGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0071e3" stop-opacity="0.11"/>
            <stop offset="100%" stop-color="#0071e3" stop-opacity="0.01"/>
          </linearGradient>
        </defs>
        <!-- Clean Apple Horizontal Legend Strip -->
        <g transform="translate(${padL}, 8)">
          <rect x="0" y="0" width="${pw}" height="28" rx="8" fill="#f5f5f7" stroke="#e5e5ea"/>
          <line x1="16" y1="14" x2="36" y2="14" stroke="#0071e3" stroke-width="2.6" stroke-linecap="round"/>
          <text x="43" y="18" font-size="11" font-weight="600" fill="#1d1d1f">${legV2}</text>
          <line x1="244" y1="14" x2="264" y2="14" stroke="#1d8348" stroke-width="2.2" stroke-dasharray="5 3" stroke-linecap="round"/>
          <text x="271" y="18" font-size="11" font-weight="600" fill="#1d8348">${legV3}</text>
          <line x1="478" y1="14" x2="498" y2="14" stroke="#5a7d7c" stroke-width="1.6" stroke-dasharray="6 4"/>
          <text x="505" y="18" font-size="11" font-weight="500" fill="#424245">${legV1}</text>
          <line x1="636" y1="14" x2="656" y2="14" stroke="#d93025" stroke-width="2.5" stroke-linecap="round"/>
          <text x="663" y="18" font-size="11" font-weight="600" fill="#d93025">${legPpo}</text>
        </g>

        ${grid}
        <polygon points="${gapPolyPts}" fill="url(#bpttGapGrad)"/>
        <line x1="${padL}" y1="${yV1.toFixed(1)}" x2="${W - padR}" y2="${yV1.toFixed(1)}" stroke="#5a7d7c" stroke-width="1.3" stroke-dasharray="6 4" opacity="0.8"/>
        ${pathV3 ? `<path d="${pathV3}" fill="none" stroke="#1d8348" stroke-width="2.2" stroke-dasharray="5 3" stroke-linecap="round"/>` : ""}
        <path d="${pathV2}" fill="none" stroke="#0071e3" stroke-width="2.8" stroke-linecap="round"/>
        <path d="${pathPpo}" fill="none" stroke="#d93025" stroke-width="2.5" stroke-linecap="round"/>
        ${ppoDots}

        <!-- Clean Sample-Efficiency Gap Callout -->
        <line x1="${xGap.toFixed(1)}" y1="${sy(86.0).toFixed(1)}" x2="${xGap.toFixed(1)}" y2="${sy(9.0).toFixed(1)}" stroke="#0071e3" stroke-width="1.2" stroke-dasharray="3 3"/>
        <rect x="${(xGap - 118).toFixed(1)}" y="${(yGapMid - 19).toFixed(1)}" width="236" height="38" rx="8" fill="#ffffff" stroke="#d2d2d7"/>
        <text x="${xGap.toFixed(1)}" y="${(yGapMid - 2).toFixed(1)}" text-anchor="middle" font-size="11.2" font-weight="700" fill="#0071e3">${callTop}</text>
        <text x="${xGap.toFixed(1)}" y="${(yGapMid + 12).toFixed(1)}" text-anchor="middle" font-size="10.2" fill="#6e6e73">${callSub}</text>

        <line id="scrubLine" x1="${sx(3.0)}" y1="${padT}" x2="${sx(3.0)}" y2="${padT + ph}" stroke="#1d1d1f" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.55"/>
        <circle id="scrubHaloB" cx="${sx(3.0)}" cy="${sy(91.4)}" r="10" fill="rgba(0,113,227,0.12)"/>
        <circle id="scrubDotB" cx="${sx(3.0)}" cy="${sy(91.4)}" r="5" fill="#0071e3" stroke="#fff" stroke-width="2"/>
        <circle id="scrubDotP" cx="${sx(3.0)}" cy="${sy(4.17)}" r="5" fill="#d93025" stroke="#fff" stroke-width="2"/>
        <rect id="scrubHit" x="${padL}" y="${padT}" width="${pw}" height="${ph}" fill="transparent" style="cursor:ew-resize"/>
        <text x="${padL + pw / 2}" y="${H - 4}" text-anchor="middle" font-size="11.5" fill="#6e6e73">${xAxisLbl}</text>
      `;

      const updatePpoTip = (mQuery) => {
        let bBest = bpttV2[bpttV2.length - 1], bd = 1e9;
        bpttV2.forEach((r) => { const d = Math.abs(r.m - mQuery); if (d < bd) { bd = d; bBest = r; } });
        let pBest = ppoPts[ppoPts.length - 1], pd = 1e9;
        ppoPts.forEach((p) => { const d = Math.abs(p.m - mQuery); if (d < pd) { pd = d; pBest = p; } });

        const x = sx(mQuery);
        const yB = sy(bBest.sr), yP = sy(ppoInterp(mQuery));
        const ln = svg.querySelector("#scrubLine"), dB = svg.querySelector("#scrubDotB"), hB = svg.querySelector("#scrubHaloB"), dP = svg.querySelector("#scrubDotP");
        if (ln) { ln.setAttribute("x1", x); ln.setAttribute("x2", x); }
        if (dB) { dB.setAttribute("cx", x); dB.setAttribute("cy", yB); }
        if (hB) { hB.setAttribute("cx", x); hB.setAttribute("cy", yB); }
        if (dP) { dP.setAttribute("cx", x); dP.setAttribute("cy", yP); }
        const nZero = Object.values(pBest.per || {}).filter((v) => v <= 0.01).length;
        const ratio = (bBest.sr / Math.max(1.0, ppoInterp(mQuery))).toFixed(1);
        if (tip) {
          tip.innerHTML = isZh()
            ? `<strong>${mQuery.toFixed(2)}M 交互步</strong><br>`
              + `AnyClear BPTT：<strong style="color:#0071e3">${bBest.sr.toFixed(1)}%</strong>（第 ${bBest.u} 步）<br>`
              + `无模型 PPO：<strong style="color:#d93025">${ppoInterp(mQuery).toFixed(1)}%</strong>（${nZero}/12 构型归零）<br>`
              + `效率领先：<strong style="color:#1d8348">${ratio}× 倍</strong>`
            : `<strong>@ ${mQuery.toFixed(2)}M Env Steps</strong><br>`
              + `AnyClear BPTT: <strong style="color:#0071e3">${bBest.sr.toFixed(1)}%</strong> (u=${bBest.u})<br>`
              + `Model-Free PPO: <strong style="color:#d93025">${ppoInterp(mQuery).toFixed(1)}%</strong> (${nZero}/12 at 0%)<br>`
              + `Efficiency Gain: <strong style="color:#1d8348">${ratio}× higher</strong>`;
        }
      };
      updatePpoTip(2.98);

      const hit = svg.querySelector("#scrubHit");
      const onMove = (ev) => {
        const rect = svg.getBoundingClientRect();
        const clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
        const svgX = ((clientX - rect.left) / rect.width) * W;
        const mEst = Math.max(0.05, Math.min(3.0, ((svgX - padL) / pw) * maxM));
        updatePpoTip(mEst);
      };
      if (hit) {
        hit.addEventListener("mousemove", onMove);
        hit.addEventListener("touchmove", onMove, { passive: true });
      }
    }

    function renderEmergence() {
      if (titleEl) titleEl.textContent = isZh() ? I18N.ZH_UI.scale_em_t : "Teacher-free emergence across 1,500–1,600 BPTT updates";
      if (subEl) subEl.textContent = isZh() ? I18N.ZH_UI.scale_em_s : "256 heterogeneous URDFs × 28 steps per update · Morse homotopy annealed strictly to wₕ = 0 (zero teacher bias)";
      const W = 960, H = 365, padL = 62, padR = 26, padT = 24, padB = 46;
      const pw = W - padL - padR, ph = H - padT - padB;
      const hf = DATA.hist_full;
      const ha = DATA.hist_ab;
      const hv3 = DATA.hist_v3_pi || [];
      const maxU = 1600;
      const sx = (u) => padL + (u / maxU) * pw;
      const sySafe = (s) => padT + ph - ((s - 25) / 78) * ph;

      const xP1 = sx(300), xP2 = sx(1380);
      const pathFull = hf.map((r, i) => `${i ? "L" : "M"}${sx(r.u).toFixed(1)},${sySafe(r.safe).toFixed(1)}`).join(" ");
      const pathAb = ha.map((r, i) => `${i ? "L" : "M"}${sx(r.u).toFixed(1)},${sySafe(r.safe).toFixed(1)}`).join(" ");
      const pathV3 = hv3.map((r, i) => `${i ? "L" : "M"}${sx(r.u).toFixed(1)},${sySafe(r.safe).toFixed(1)}`).join(" ");

      let grid = "";
      [30, 50, 70, 85, 100].forEach((v) => {
        const y = sySafe(v);
        grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e8e8ed" stroke-width="1"/>`;
        grid += `<text x="${padL - 10}" y="${y + 4}" text-anchor="end" font-size="11.5" fill="#6e6e73" font-family="-apple-system,BlinkMacSystemFont,'Helvetica Neue',sans-serif">${v}%</text>`;
      });
      [0, 300, 600, 900, 1200, 1500].forEach((u) => {
        const x = sx(u);
        grid += `<text x="${x}" y="${H - 16}" text-anchor="middle" font-size="11.5" fill="#6e6e73" font-family="-apple-system,BlinkMacSystemFont,'Helvetica Neue',sans-serif">${u}</text>`;
      });

      const zh = isZh();
      svg.innerHTML = `
        <rect x="${padL}" y="${padT}" width="${xP1 - padL}" height="${ph}" fill="#f4f7fa"/>
        <rect x="${xP1}" y="${padT}" width="${xP2 - xP1}" height="${ph}" fill="#f8f6f0"/>
        <rect x="${xP2}" y="${padT}" width="${W - padR - xP2}" height="${ph}" fill="#f1f7f3"/>
        ${grid}
        <text x="${(padL + xP1) / 2}" y="${padT + 18}" text-anchor="middle" font-size="11" fill="#0071e3" font-weight="600">${zh ? "阶段 I · 巡航收敛" : "Phase I · Cruise"}</text>
        <text x="${(xP1 + xP2) / 2}" y="${padT + 18}" text-anchor="middle" font-size="11" fill="#8c6419" font-weight="600">${zh ? "阶段 II · 莫尔斯同伦退火延续" : "Phase II · Morse Homotopy Continuation"}</text>
        <text x="${(xP2 + W - padR) / 2}" y="${padT + 18}" text-anchor="middle" font-size="10.5" fill="#1d8348" font-weight="600">${zh ? "wₕ = 0 纯物理" : "wₕ = 0 Pure Physics"}</text>
        <path d="${pathAb}" fill="none" stroke="#a6a29a" stroke-width="2" stroke-dasharray="6 4"/>
        ${pathV3 ? `<path d="${pathV3}" fill="none" stroke="#1d8348" stroke-width="2.4" stroke-linecap="round"/>` : ""}
        <path d="${pathFull}" fill="none" stroke="#0071e3" stroke-width="2.8" stroke-linecap="round"/>
        <line id="scrubLine" x1="${sx(1450)}" y1="${padT}" x2="${sx(1450)}" y2="${padT + ph}" stroke="#1d1d1f" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.6"/>
        <circle id="scrubDot" cx="${sx(1450)}" cy="${sySafe(hf[hf.length - 1].safe)}" r="5.5" fill="#0071e3" stroke="#ffffff" stroke-width="2"/>
        <rect id="scrubHit" x="${padL}" y="${padT}" width="${pw}" height="${ph}" fill="transparent" style="cursor:ew-resize"/>
        <text x="${padL + pw / 2}" y="${H - 1}" text-anchor="middle" font-size="11.5" fill="#6e6e73">${zh ? "可微物理 BPTT 更新步数（绿：AnyClear Π-尺度 · 蓝：有量纲消融 · 灰：去同伦消融）" : "Differentiable Physics BPTT Updates (Green: AnyClear Π-Scale · Blue: SI Ablation · Grey: No-Homotopy)"}</text>
      `;

      const updateTip = (idx) => {
        const r = hf[Math.max(0, Math.min(hf.length - 1, idx))];
        const x = sx(r.u), y = sySafe(r.safe);
        const ln = svg.querySelector("#scrubLine"), dt = svg.querySelector("#scrubDot");
        if (ln) { ln.setAttribute("x1", x); ln.setAttribute("x2", x); }
        if (dt) { dt.setAttribute("cx", x); dt.setAttribute("cy", y); }
        if (tip) {
          tip.innerHTML = isZh()
            ? `<strong>第 ${r.u} / 1500 次更新</strong><br>AnyClear（有量纲）：<strong style="color:#0071e3">${r.safe.toFixed(1)}%</strong><br>SAT 违约：${r.clr.toFixed(4)}<br>同伦权重 wₕ：<strong style="color:#1d8348">${r.wh.toFixed(2)}</strong>`
            : `<strong>Update ${r.u} / 1500</strong><br>AnyClear (SI): <strong style="color:#0071e3">${r.safe.toFixed(1)}%</strong><br>SAT viol: ${r.clr.toFixed(4)}<br>w_homo: <strong style="color:#1d8348">${r.wh.toFixed(2)}</strong>`;
        }
      };
      updateTip(hf.length - 1);

      const hit = svg.querySelector("#scrubHit");
      const onMove = (ev) => {
        const rect = svg.getBoundingClientRect();
        const clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
        const svgX = ((clientX - rect.left) / rect.width) * W;
        const uEst = Math.max(0, Math.min(1500, ((svgX - padL) / pw) * maxU));
        let best = 0, bestD = 1e9;
        hf.forEach((r, i) => { const d = Math.abs(r.u - uEst); if (d < bestD) { bestD = d; best = i; } });
        updateTip(best);
      };
      if (hit) {
        hit.addEventListener("mousemove", onMove);
        hit.addEventListener("touchmove", onMove, { passive: true });
      }
    }

    function renderPareto() {
      const zh = isZh();
      if (titleEl) titleEl.textContent = zh ? I18N.ZH_UI.scale_par_t : "Accuracy vs. single-thread CPU cycle latency (log scale)";
      if (subEl) subEl.textContent = zh ? I18N.ZH_UI.scale_par_s : "Shared Python harness below: 0.113 ms (198× vs. MPPI); native zero-heap C++17 drops to 10.4 µs policy / 17.5 µs E2E (41×–61× policy vs. C++17 MPPI)";
      const W = 960, H = 372, padL = 62, padR = 32, padT = 22, padB = 48;
      const pw = W - padL - padR, ph = H - padT - padB;
      const sx = (ms) => padL + ((Math.log10(ms) - Math.log10(0.02)) / (Math.log10(45) - Math.log10(0.02))) * pw;
      const sy = (sr) => padT + ph - (sr / 110) * ph;

      const pts = [
        { name: zh ? "AnyClear（3 款未见零样本）" : "AnyClear (3 Novel URDFs Zero-Shot)", ms: 0.136, sr: 100.0, col: "#1d8348", r: 9, lx: 306, ly: 53 },
        { name: zh ? "AnyClear Π-尺度（12 款真实）" : "AnyClear Π-Scale (12 Real URDFs)",   ms: 0.136, sr: 97.7,  col: "#0071e3", r: 8.5, lx: 306, ly: 79 },
        { name: zh ? "AnyClear 去 Π 消融（12 款真实）" : "AnyClear w/o Π (12 Real URDFs)",     ms: 0.113, sr: 89.4,  col: "#4a77a8", r: 7,   lx: 306, ly: 105 },
        { name: zh ? "单步 Smooth-SAT CBF-QP"           : "1-Step Smooth-SAT CBF-QP",                 ms: 1.34,  sr: 38.3,  col: "#6e6e73", r: 7,   dx: 12,  dy: 4 },
        { name: zh ? "在线 MPPI (K=48, H=12)"           : "MPPI (K=48, H=12)",                        ms: 22.39, sr: 51.7,  col: "#6b4f8c", r: 7.5, dx: -168, dy: -14 },
        { name: zh ? "刚体朴素基线"                     : "Rigid-Naive Baseline",                     ms: 0.030, sr: 17.1,  col: "#86868b", r: 6.5, dx: 12,  dy: 4 },
        { name: zh ? "无模型 PPO（300 万步）"           : "Model-Free PPO (3.0M steps)",              ms: 0.117, sr: 16.1,   col: "#d93025", r: 7.5, dx: 12,  dy: 4 },
      ];

      let grid = "";
      [0, 25, 50, 75, 100].forEach((v) => {
        const y = sy(v);
        grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e8e8ed" stroke-width="1"/>`;
        grid += `<text x="${padL - 10}" y="${y + 4}" text-anchor="end" font-size="11.5" fill="#6e6e73" font-family="-apple-system,BlinkMacSystemFont,'Helvetica Neue',sans-serif">${v}%</text>`;
      });
      [0.03, 0.1, 0.5, 1, 5, 20].forEach((m) => {
        const x = sx(m);
        grid += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + ph}" stroke="#f0f0f4" stroke-width="1"/>`;
        grid += `<text x="${x}" y="${H - 18}" text-anchor="middle" font-size="11.5" fill="#6e6e73" font-family="-apple-system,BlinkMacSystemFont,'Helvetica Neue',sans-serif">${m} ms</text>`;
      });

      const dots = pts.map((p, idx) => {
        const x = sx(p.ms), y = sy(p.sr);
        const halo = idx <= 1 ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${p.r + 7}" fill="${p.col}" opacity="0.14"/>` : "";
        const tx = p.lx !== undefined ? p.lx : (x + p.dx);
        const ty = p.ly !== undefined ? p.ly : (y + p.dy);
        const leader = p.lx !== undefined
          ? `<polyline points="${(x + p.r + 2).toFixed(1)},${y.toFixed(1)} ${(tx - 14).toFixed(1)},${(ty - 4).toFixed(1)} ${(tx - 4).toFixed(1)},${(ty - 4).toFixed(1)}" fill="none" stroke="${p.col}" stroke-width="1" opacity="0.45"/>`
          : "";
        return `
          ${halo}
          ${leader}
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${p.r}" fill="${p.col}" stroke="#ffffff" stroke-width="2.5"/>
          <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" font-size="11.6" font-weight="600" fill="${p.col}">${p.name} (${p.sr.toFixed(1)}% · ${p.ms} ms)</text>
        `;
      }).join("");

      const frontierLbl = zh ? "亚毫秒实时前沿（> 7.6 kHz CPU）" : "Sub-ms Real-Time Frontier (> 7.6 kHz CPU)";
      const xAxisLbl = zh ? "单核 CPU 推理延迟（ms，对数坐标）" : "Single-Thread CPU Inference Latency (ms, log scale)";

      svg.innerHTML = `
        <rect x="${padL + 2}" y="${padT}" width="${(sx(0.32) - padL - 2).toFixed(1)}" height="${(sy(76) - padT).toFixed(1)}" fill="rgba(29,131,72,0.065)" stroke="rgba(29,131,72,0.22)" stroke-dasharray="4 3" rx="12"/>
        <text x="${padL + 12}" y="${padT + 15}" font-size="10.8" fill="#1d8348" font-weight="600">${frontierLbl}</text>
        ${grid}${dots}
        <text x="${padL + pw / 2}" y="${H - 1}" text-anchor="middle" font-size="12" fill="#6e6e73">${xAxisLbl}</text>
      `;
      if (tip) {
        tip.innerHTML = zh
          ? `<strong>固定预算 C++17 内核计时（不含 20.4 ms 建图）</strong><br>363K Pi x86-64：<strong style="color:#0071e3">10.4 µs 前向 / 17.5 µs 特权更新</strong><br>639K Unified ARM64：<strong style="color:#1d8348">252 µs (Go2) · 173–536 µs</strong>`
          : `<strong>Fixed-Budget C++17 Kernel Timings (excl. 20.4 ms ESDF)</strong><br>363K Pi x86-64: <strong style="color:#0071e3">10.4 µs fwd / 17.5 µs priv. tick</strong><br>639K Unified ARM64: <strong style="color:#1d8348">252 µs (Go2) · 173–536 µs</strong>`;
      }
    }

    function rerenderChart() {
      if (mode === "ppo") renderBpttVsPpo();
      else if (mode === "emergence") renderEmergence();
      else renderPareto();
    }
    segBtns.forEach((b) => {
      b.addEventListener("click", () => {
        mode = b.dataset.mode;
        segBtns.forEach((x) => x.classList.toggle("active", x === b));
        rerenderChart();
      });
    });
    window.addEventListener("anyclear:langchange", rerenderChart);
    renderBpttVsPpo();
  }

  /* ---------- Sculptural Interactive 3D Shared Latent Space Manifold Explorer (#manifold) ---------- */
  function buildLatentManifoldExplorer(DATA) {
    const mf = DATA.layer3_manifold;
    const manifoldSec = document.getElementById("manifold");
    const segBtns = Array.from(document.querySelectorAll("#manifoldSeg button"));
    const splitWrap = document.getElementById("mfSplitWrap");
    const schemaWrap = document.getElementById("mfSchemaWrap");
    const morphWrap = document.getElementById("mfMorphWrap");
    const filterBar = document.getElementById("mfFilterBar");
    const titleEl = document.getElementById("manifoldTitle");
    const subEl = document.getElementById("manifoldSub");
    const cEmb = document.getElementById("mfCanvasEmb");
    const cTier = document.getElementById("mfCanvasTier");
    const cSchema = document.getElementById("mfCanvasSchema");
    const cMorph = document.getElementById("mfCanvasMorph");
    const tierPillsBox = document.getElementById("mfTierPills");
    const embPillsBox = document.getElementById("mfEmbPills");
    const morphBtn = document.getElementById("mfMorphToggleBtn");
    const morphBadge = document.getElementById("mfMorphBadge");
    const angleEl = document.getElementById("mfAngleReadout");
    const btnIso = document.getElementById("mfViewIso");
    const btnTop = document.getElementById("mfViewTop");
    const btnSide = document.getElementById("mfViewSide");
    const btnShells = document.getElementById("mfToggleShells");
    const btnOrbit = document.getElementById("mfToggleOrbit");
    const schemaTip = document.getElementById("mfSchemaTip");
    if (!mf || !cEmb || !cTier) return;

    // Archival publication-grade distinct palettes (12 embodiments + 4 physical constraint tiers)
    const EMB_COLORS = [
      "#0071e3", "#0284c7", "#0d9488", "#1d8348", "#d93025", "#6b4f8c",
      "#8b5a2b", "#c47d1e", "#b83b6e", "#525866", "#6a9928", "#0e7490",
    ];
    const TIER_COLORS = ["#1d8348", "#0071e3", "#c47d1e", "#d93025"];
    const TIER_SHORT = ["T0 Overhead", "T1 Tight Slit", "T2 Compound", "T3 Blackout PNR"];
    const TIER_CODE = ["T0", "T1", "T2", "T3"];

    const hexToRgb = (hex) => {
      const n = parseInt(hex.slice(1), 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    };
    const EMB_RGB = EMB_COLORS.map(hexToRgb);
    const TIER_RGB = TIER_COLORS.map(hexToRgb);

    let selEmb = -1;
    let selTier = -1;
    let curView = "split";
    let morphAlpha = 1.0;
    let morphTarget = 1.0;
    let showShells = true;
    let autoOrbit = true;
    let isDragging = false;
    let lastPtrX = 0, lastPtrY = 0;
    let inView = true;
    let rafId = null;

    // Synchronized 3D camera state (radians) with smooth preset tweening
    let camYaw = -0.58;
    let camPitch = 0.36;
    let targetYaw = null;
    let targetPitch = null;
    let velYaw = 0, velPitch = 0;

    // Normalize real 3D Layer-3 points [pc1, pc2, pc3, emb_idx, tier_idx] into [-1, 1]^3
    const rawPts = mf.points;
    const bnd = mf.bounds || [[-7.05, 7.74], [-11.88, 4.87], [-5.46, 8.58]];
    const l3Center = [
      0.5 * (bnd[0][0] + bnd[0][1]),
      0.5 * (bnd[1][0] + bnd[1][1]),
      0.5 * (bnd[2][0] + bnd[2][1]),
    ];
    const l3Half = [
      Math.max(1e-4, 0.5 * (bnd[0][1] - bnd[0][0])),
      Math.max(1e-4, 0.5 * (bnd[1][1] - bnd[1][0])),
      Math.max(1e-4, 0.5 * (bnd[2][1] - bnd[2][0])),
    ];
    const normL3 = (x, y, z) => [
      ((x - l3Center[0]) / l3Half[0]) * 0.96,
      ((y - l3Center[1]) / l3Half[1]) * 0.88,
      ((z - l3Center[2]) / l3Half[2]) * 0.92,
    ];
    const pts3 = rawPts.map((p) => {
      const has3 = p.length >= 5;
      const [nx, ny, nz] = normL3(p[0], p[1], has3 ? p[2] : 0);
      return [nx, ny, nz, has3 ? p[3] : p[2], has3 ? p[4] : p[3]];
    });

    // Normalize real 3D tier covariance ellipsoids into the same unit cube
    const tierShells = (mf.tier_ellipsoids || []).map((el) => ({
      tier: el.tier,
      c: normL3(el.center[0], el.center[1], el.center[2]),
      axes: el.axes.map((a) => [
        (a[0] / l3Half[0]) * 0.96,
        (a[1] / l3Half[1]) * 0.88,
        (a[2] / l3Half[2]) * 0.92,
      ]),
    }));

    // Normalize real 3D 15-URDF Auto-Schema Phi_omega coordinates
    const schemaNodes = DATA.order.map((key) => {
      const r = DATA.robots[key];
      const p3 = r.pca3 || [r.pca[0], r.pca[1], 0];
      return {
        key,
        r,
        raw: p3,
        x: (p3[0] - 0.10) / 1.48,
        y: (p3[1] + 0.02) / 0.92,
        z: (p3[2] - 0.03) / 0.95,
      };
    });
    let selectedSchemaKey = "forklift_3t";
    let projectedSchemaHits = [];

    // 3D perspective camera projection (right-handed, +Y up, camera on +Z)
    function makeProjector(W, H, cxFrac, cyFrac, scalePx) {
      const cosY = Math.cos(camYaw), sinY = Math.sin(camYaw);
      const cosP = Math.cos(camPitch), sinP = Math.sin(camPitch);
      const camDist = 4.15;
      const ox = W * cxFrac;
      const oy = H * cyFrac;
      return (x, y, z) => {
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y2 = y * cosP - z1 * sinP;
        const z2 = y * sinP + z1 * cosP;
        const persp = camDist / Math.max(0.8, camDist - z2);
        return {
          sx: ox + x1 * scalePx * persp,
          sy: oy - y2 * scalePx * persp,
          z: z2,
          p: persp,
        };
      };
    }

    // Pre-rendered 3-point studio-lit ceramic 3D sphere sprites (fast 60 fps + physical glass/ceramic gloss!)
    const sphereCache = new Map();
    function getSphereSprite(r, g, b) {
      const key = `${r},${g},${b}`;
      let spr = sphereCache.get(key);
      if (spr) return spr;
      const S = 64;
      spr = document.createElement("canvas");
      spr.width = S; spr.height = S;
      const gctx = spr.getContext("2d");
      const cx = S * 0.5, cy = S * 0.5, rad = S * 0.44;

      // Subtle rim ambient drop halo
      const rim = gctx.createRadialGradient(cx, cy, rad * 0.72, cx, cy, rad * 1.06);
      rim.addColorStop(0, "rgba(20,18,14,0)");
      rim.addColorStop(0.85, "rgba(20,18,14,0.12)");
      rim.addColorStop(1, "rgba(20,18,14,0)");
      gctx.fillStyle = rim;
      gctx.beginPath(); gctx.arc(cx, cy, rad * 1.06, 0, Math.PI * 2); gctx.fill();

      // Core 3-point lit ceramic body (bright key highlight -> rich core -> deep AO shadow crescent)
      const hiR = Math.min(255, Math.round(r + (255 - r) * 0.58));
      const hiG = Math.min(255, Math.round(g + (255 - g) * 0.58));
      const hiB = Math.min(255, Math.round(b + (255 - b) * 0.58));
      const dkR = Math.max(0, Math.round(r * 0.42));
      const dkG = Math.max(0, Math.round(g * 0.42));
      const dkB = Math.max(0, Math.round(b * 0.42));

      const body = gctx.createRadialGradient(cx - rad * 0.34, cy - rad * 0.36, rad * 0.08, cx, cy, rad);
      body.addColorStop(0, `rgb(${hiR},${hiG},${hiB})`);
      body.addColorStop(0.48, `rgb(${r},${g},${b})`);
      body.addColorStop(0.88, `rgb(${dkR},${dkG},${dkB})`);
      body.addColorStop(1, `rgb(${Math.round(dkR * 0.85 + 28)},${Math.round(dkG * 0.85 + 26)},${Math.round(dkB * 0.85 + 22)})`);
      gctx.fillStyle = body;
      gctx.beginPath(); gctx.arc(cx, cy, rad, 0, Math.PI * 2); gctx.fill();

      // Crisp studio softbox specular reflection dot
      const spec = gctx.createRadialGradient(cx - rad * 0.34, cy - rad * 0.38, 0.5, cx - rad * 0.34, cy - rad * 0.38, rad * 0.36);
      spec.addColorStop(0, "rgba(255,255,255,0.92)");
      spec.addColorStop(0.45, "rgba(255,255,255,0.28)");
      spec.addColorStop(1, "rgba(255,255,255,0)");
      gctx.fillStyle = spec;
      gctx.beginPath(); gctx.arc(cx - rad * 0.34, cy - rad * 0.38, rad * 0.36, 0, Math.PI * 2); gctx.fill();

      sphereCache.set(key, spr);
      return spr;
    }

    // Draw architectural 3D extruded travertine plinth, glass cube & labeled coordinate triad
    function drawArchitectural3DStage(ctx, W, H, proj, axisLabels) {
      // Soft museum overhead spotlight studio backdrop
      const bg = ctx.createRadialGradient(W * 0.5, H * 0.34, 20, W * 0.5, H * 0.52, Math.max(W, H) * 0.72);
      bg.addColorStop(0, "#ffffff");
      bg.addColorStop(0.7, "#f9f9fb");
      bg.addColorStop(1, "#f2f2f7");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      const floorY = -1.04;
      const slabBotY = -1.14;
      const B = 1.06;

      // Soft cast shadow beneath the entire 3D pedestal slab
      const sh0 = proj(-B * 1.05, slabBotY - 0.03, -B * 1.05);
      const sh1 = proj(B * 1.05, slabBotY - 0.03, -B * 1.05);
      const sh2 = proj(B * 1.05, slabBotY - 0.03, B * 1.05);
      const sh3 = proj(-B * 1.05, slabBotY - 0.03, B * 1.05);
      ctx.fillStyle = "rgba(20, 18, 14, 0.055)";
      ctx.beginPath();
      ctx.moveTo(sh0.sx, sh0.sy + 6); ctx.lineTo(sh1.sx, sh1.sy + 6);
      ctx.lineTo(sh2.sx, sh2.sy + 6); ctx.lineTo(sh3.sx, sh3.sy + 6);
      ctx.closePath();
      ctx.fill();

      // Extruded 3D architectural stone plinth sides (back-to-front sorted by avgZ)
      const topC = [[-B, floorY, -B], [B, floorY, -B], [B, floorY, B], [-B, floorY, B]].map((c) => proj(c[0], c[1], c[2]));
      const botC = [[-B, slabBotY, -B], [B, slabBotY, -B], [B, slabBotY, B], [-B, slabBotY, B]].map((c) => proj(c[0], c[1], c[2]));
      const sideFaces = [
        { idx: [0, 1], shade: "#dfdcd3" },
        { idx: [1, 2], shade: "#e8e5dd" },
        { idx: [2, 3], shade: "#d8d4ca" },
        { idx: [3, 0], shade: "#e4e1d8" },
      ].map((f) => ({
        ...f,
        z: 0.5 * (topC[f.idx[0]].z + topC[f.idx[1]].z),
      })).sort((a, b) => a.z - b.z);
      sideFaces.forEach((f) => {
        const i = f.idx[0], j = f.idx[1];
        ctx.fillStyle = f.shade;
        ctx.beginPath();
        ctx.moveTo(topC[i].sx, topC[i].sy); ctx.lineTo(topC[j].sx, topC[j].sy);
        ctx.lineTo(botC[j].sx, botC[j].sy); ctx.lineTo(botC[i].sx, botC[i].sy);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "rgba(20, 18, 14, 0.12)";
        ctx.lineWidth = 0.7;
        ctx.stroke();
      });

      // Satin top face of the extruded pedestal slab
      const topGrad = ctx.createLinearGradient(topC[0].sx, topC[0].sy, topC[2].sx, topC[2].sy);
      topGrad.addColorStop(0, "#f5f3ec");
      topGrad.addColorStop(1, "#ece9e0");
      ctx.fillStyle = topGrad;
      ctx.beginPath();
      ctx.moveTo(topC[0].sx, topC[0].sy); ctx.lineTo(topC[1].sx, topC[1].sy);
      ctx.lineTo(topC[2].sx, topC[2].sy); ctx.lineTo(topC[3].sx, topC[3].sy);
      ctx.closePath();
      ctx.fill();

      // Perspective 5x5 etched architectural floor grid
      ctx.lineWidth = 0.8;
      for (let gi = -2; gi <= 2; gi++) {
        const g = (gi / 2) * B;
        ctx.strokeStyle = gi === 0 ? "rgba(20, 18, 14, 0.16)" : "rgba(20, 18, 14, 0.065)";
        const a1 = proj(g, floorY, -B), a2 = proj(g, floorY, B);
        ctx.beginPath(); ctx.moveTo(a1.sx, a1.sy); ctx.lineTo(a2.sx, a2.sy); ctx.stroke();
        const b1 = proj(-B, floorY, g), b2 = proj(B, floorY, g);
        ctx.beginPath(); ctx.moveTo(b1.sx, b1.sy); ctx.lineTo(b2.sx, b2.sy); ctx.stroke();
      }

      // Cube wireframe edges (depth-faded so back edges frame the glass vitrine cleanly)
      const corners = [
        [-B, floorY, -B], [B, floorY, -B], [B, floorY, B], [-B, floorY, B],
        [-B, B, -B], [B, B, -B], [B, B, B], [-B, B, B],
      ].map((c) => proj(c[0], c[1], c[2]));
      const edges = [
        [0, 1], [1, 2], [2, 3], [3, 0],
        [4, 5], [5, 6], [6, 7], [7, 4],
        [0, 4], [1, 5], [2, 6], [3, 7],
      ];
      edges.forEach(([i, j]) => {
        const a = corners[i], b = corners[j];
        const avgZ = 0.5 * (a.z + b.z);
        const alpha = avgZ < 0 ? 0.34 : 0.12;
        ctx.strokeStyle = `rgba(20, 18, 14, ${alpha.toFixed(2)})`;
        ctx.lineWidth = avgZ < 0 ? 0.9 : 0.65;
        ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
      });

      // Crisp 3D Axis Triad anchored to origin corner (-B, floorY, -B)
      const o = proj(-B, floorY, -B);
      const axX = proj(B + 0.10, floorY, -B);
      const axY = proj(-B, B + 0.08, -B);
      const axZ = proj(-B, floorY, B + 0.10);
      const axes = [
        { p: axX, lbl: axisLabels[0], col: "#3d3b37" },
        { p: axY, lbl: axisLabels[1], col: "#3d3b37" },
        { p: axZ, lbl: axisLabels[2], col: "#0071e3" },
      ];
      ctx.font = "600 10px 'SF Mono',ui-monospace,Menlo,monospace";
      axes.forEach((ax) => {
        ctx.strokeStyle = ax.col;
        ctx.lineWidth = 1.25;
        ctx.beginPath(); ctx.moveTo(o.sx, o.sy); ctx.lineTo(ax.p.sx, ax.p.sy); ctx.stroke();
        ctx.fillStyle = ax.col;
        const tw = ctx.measureText(ax.lbl).width;
        let lx = ax.p.sx + (ax.p.sx < o.sx ? -6 : 6);
        let ly = Math.max(14, Math.min(H - 8, ax.p.sy + 3));
        let align = ax.p.sx < o.sx ? "right" : "left";
        if (align === "right" && lx - tw < 8) {
          align = "left";
          lx = Math.max(8, ax.p.sx + 6);
        } else if (align === "left" && lx + tw > W - 8) {
          align = "right";
          lx = Math.min(W - 8, ax.p.sx - 6);
        }
        ctx.textAlign = align;
        ctx.fillText(ax.lbl, lx, ly);
      });
      ctx.textAlign = "left";
    }

    // Draw 3D geodesic covariance meridian shells (3 orthogonal great circles per tier!)
    function drawTierEllipsoidShells(ctx, proj, alphaScale) {
      if (!showShells || alphaScale <= 0.05) return;
      const segs = 36;
      const pairs = [[0, 1], [1, 2], [0, 2]];
      tierShells.forEach((sh) => {
        if (selTier >= 0 && sh.tier !== selTier) return;
        const [r, g, b] = TIER_RGB[sh.tier % TIER_RGB.length];
        const boost = selTier === sh.tier ? 1.55 : 1.0;

        // Subtle volumetric haze at centroid
        const cp = proj(sh.c[0], sh.c[1], sh.c[2]);
        const radPx = Math.max(24, 52 * cp.p);
        const grad = ctx.createRadialGradient(cp.sx, cp.sy, 2, cp.sx, cp.sy, radPx);
        grad.addColorStop(0, `rgba(${r},${g},${b},${(0.11 * alphaScale * boost).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(cp.sx, cp.sy, radPx, 0, Math.PI * 2); ctx.fill();

        // 3 orthogonal 3D meridian ellipses
        ctx.strokeStyle = `rgba(${r},${g},${b},${(0.32 * alphaScale * boost).toFixed(3)})`;
        ctx.lineWidth = selTier === sh.tier ? 1.35 : 0.95;
        pairs.forEach(([ia, ib]) => {
          const va = sh.axes[ia], vb = sh.axes[ib];
          ctx.beginPath();
          for (let k = 0; k <= segs; k++) {
            const th = (k / segs) * Math.PI * 2;
            const ct = Math.cos(th), st = Math.sin(th);
            const pt = proj(
              sh.c[0] + ct * va[0] + st * vb[0],
              sh.c[1] + ct * va[1] + st * vb[1],
              sh.c[2] + ct * va[2] + st * vb[2],
            );
            if (k === 0) ctx.moveTo(pt.sx, pt.sy);
            else ctx.lineTo(pt.sx, pt.sy);
          }
          ctx.stroke();
        });
      });
    }

    // Draw studio-lit 3D ceramic sphere via pre-rendered sprite atlas (crisp physical depth & specular gloss!)
    function draw3DSphereBead(ctx, sx, sy, rad, r, g, b, alpha, depthNorm, withOutline) {
      if (alpha < 0.03) return;
      if (rad < 2.1 || alpha < 0.18) {
        ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(sx, sy, rad, 0, Math.PI * 2); ctx.fill();
        return;
      }
      // Subtle atmospheric depth blending for distant beads
      const fog = Math.max(0, Math.min(0.32, (0.50 - depthNorm) * 0.45));
      const rf = Math.round(r * (1 - fog) + 244 * fog);
      const gf = Math.round(g * (1 - fog) + 242 * fog);
      const bf = Math.round(b * (1 - fog) + 236 * fog);
      // Quantize sprite key slightly when morphing so cache stays tiny and silky 60 fps
      const qr = (rf >> 2) << 2, qg = (gf >> 2) << 2, qb = (bf >> 2) << 2;
      const spr = getSphereSprite(qr, qg, qb);
      const drawSize = rad * 2.38;
      ctx.save();
      ctx.globalAlpha = Math.max(0.05, Math.min(1, alpha));
      ctx.drawImage(spr, sx - drawSize * 0.5, sy - drawSize * 0.5, drawSize, drawSize);
      ctx.restore();
    }

    // Render Layer-3 3D Stage (Split View & Live Morph)
    function drawLayer3Stage(canvas, colorMode, mixAlpha, cssW, cssH) {
      const ctx = setupHiDPI(canvas, cssW, cssH);
      const scalePx = Math.min(cssW, cssH) * 0.325;
      const proj = makeProjector(cssW, cssH, 0.50, 0.52, scalePx);
      const v = mf.var_pct;
      drawArchitectural3DStage(ctx, cssW, cssH, proj, [
        `PC1 (${v[0]}%)`, `PC2 (${v[1]}%)`, `PC3 (${v[2] || 8.8}%)`,
      ]);

      const floorY = -1.04;
      const hasFilter = (selEmb >= 0 || selTier >= 0);

      // 1) Soft floor drop-shadows (instantaneous 3D elevation perception!)
      for (let i = 0; i < pts3.length; i++) {
        const [x, y, z, ei, ti] = pts3[i];
        const match = !hasFilter || ((selEmb < 0 || ei === selEmb) && (selTier < 0 || ti === selTier));
        if (hasFilter && !match) continue;
        const sp = proj(x, floorY, z);
        const sRad = Math.max(1.2, 2.5 * sp.p);
        ctx.fillStyle = hasFilter ? "rgba(20, 20, 19, 0.14)" : "rgba(20, 20, 19, 0.065)";
        ctx.beginPath();
        ctx.ellipse(sp.sx, sp.sy, sRad * 1.25, sRad * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2) Translucent 3D covariance shells on Tier / Morph view
      const shellAlpha = colorMode === "tier" ? 1.0 : (colorMode === "morph" ? mixAlpha : 0.0);
      drawTierEllipsoidShells(ctx, proj, shellAlpha);

      // 3) Project all 1,122 3D points and Z-sort back-to-front (Painter's Algorithm)
      const projected = new Array(pts3.length);
      for (let i = 0; i < pts3.length; i++) {
        const [x, y, z, ei, ti] = pts3[i];
        const pr = proj(x, y, z);
        const match = (selEmb < 0 || ei === selEmb) && (selTier < 0 || ti === selTier);
        projected[i] = { x, y, z, ei, ti, sx: pr.sx, sy: pr.sy, cz: pr.z, p: pr.p, match };
      }
      projected.sort((a, b) => a.cz - b.cz);

      // 4) Draw faint vertical elevation plumb-lines for filtered subset (architectural model look!)
      if (hasFilter) {
        let stemStep = 1;
        let matchCnt = 0;
        for (let i = 0; i < projected.length; i++) if (projected[i].match) matchCnt++;
        if (matchCnt > 90) stemStep = 3;
        let seen = 0;
        for (let i = 0; i < projected.length; i++) {
          const pt = projected[i];
          if (!pt.match) continue;
          if ((seen++ % stemStep) !== 0) continue;
          const fp = proj(pt.x, floorY, pt.z);
          ctx.strokeStyle = "rgba(20, 20, 19, 0.10)";
          ctx.lineWidth = 0.75;
          ctx.beginPath(); ctx.moveTo(pt.sx, pt.sy); ctx.lineTo(fp.sx, fp.sy); ctx.stroke();
        }
      }

      // 5) Draw depth-sorted 3D glossy beads
      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        let r, g, b;
        if (colorMode === "emb") {
          [r, g, b] = EMB_RGB[pt.ei % EMB_RGB.length];
        } else if (colorMode === "tier") {
          [r, g, b] = TIER_RGB[pt.ti % TIER_RGB.length];
        } else {
          const eC = EMB_RGB[pt.ei % EMB_RGB.length];
          const tC = TIER_RGB[pt.ti % TIER_RGB.length];
          r = Math.round(eC[0] * (1 - mixAlpha) + tC[0] * mixAlpha);
          g = Math.round(eC[1] * (1 - mixAlpha) + tC[1] * mixAlpha);
          b = Math.round(eC[2] * (1 - mixAlpha) + tC[2] * mixAlpha);
        }
        const depthNorm = Math.max(0, Math.min(1, (pt.cz + 1.45) / 2.9));
        const baseRad = hasFilter ? (pt.match ? 4.2 : 1.75) : 3.25;
        const rad = Math.max(1.3, baseRad * pt.p * (0.78 + 0.32 * depthNorm));
        const alpha = hasFilter
          ? (pt.match ? (0.72 + 0.25 * depthNorm) : 0.08)
          : (0.48 + 0.44 * depthNorm);
        draw3DSphereBead(ctx, pt.sx, pt.sy, rad, r, g, b, alpha, depthNorm, !hasFilter || pt.match);
      }

      // 6) Floating 3D Tier Regime Centroid Badges on Tier view (when shells enabled)
      if (shellAlpha > 0.45 && showShells) {
        ctx.font = "700 10.5px 'SF Mono',ui-monospace,Menlo,monospace";
        ctx.textAlign = "center";
        tierShells.forEach((sh) => {
          if (selTier >= 0 && sh.tier !== selTier) return;
          const cp = proj(sh.c[0], sh.c[1] + 0.16, sh.c[2]);
          const col = TIER_COLORS[sh.tier % TIER_COLORS.length];
          const lbl = TIER_CODE[sh.tier];
          ctx.fillStyle = "rgba(255, 255, 255, 0.90)";
          ctx.strokeStyle = col;
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.roundRect(cp.sx - 15, cp.sy - 9, 30, 17, 3); ctx.fill(); ctx.stroke();
          ctx.fillStyle = col;
          ctx.fillText(lbl, cp.sx, cp.sy + 3.5);
        });
        ctx.textAlign = "left";
      }
    }

    // Render 3D Interactive 15-URDF Auto-Schema Phi_omega Stage (#mfCanvasSchema)
    function updateSchemaTip(key) {
      const r = DATA.robots[key];
      if (!r || !schemaTip) return;
      const p3 = r.pca3 || [r.pca[0], r.pca[1], 0];
      const hom = (DATA.novel_homologues && DATA.novel_homologues[key] && DATA.novel_homologues[key][0])
        ? `<br>Nearest homologue: <strong style="color:#0071e3">${PRETTY[DATA.novel_homologues[key][0].robot] || DATA.novel_homologues[key][0].robot}</strong>`
        : "";
      schemaTip.innerHTML = `<strong>${PRETTY[key] || key}</strong>${r.novel ? ' <span style="color:#d93025;">(Unseen ★)</span>' : ""}<br>`
        + `PC1=${p3[0].toFixed(2)}, PC2=${p3[1].toFixed(2)}, PC3=${p3[2].toFixed(2)}<br>`
        + `Mass: ${r.mass_kg.toFixed(1)} kg · Links: ${r.n_links}<br>`
        + `200 Hz MuJoCo: <strong style="color:#1d8348">${r.sr_v2.toFixed(1)}%</strong>${hom}`;
    }

    function draw3DAutoSchema() {
      if (!cSchema) return;
      const W = 960, H = 470;
      const ctx = setupHiDPI(cSchema, W, H);
      // Offset stage left (cx=0.39) so right telemetry card never overlaps any 3D sphere!
      const proj = makeProjector(W, H, 0.39, 0.53, 154);
      const v3 = DATA.pca_var_pct_3d || [53.0, 22.3, 11.8];
      drawArchitectural3DStage(ctx, W, H, proj, [
        `PC1 (${v3[0]}%)`, `PC2 (${v3[1]}%)`, `PC3 (${v3[2]}%)`,
      ]);

      const floorY = -1.04;

      // Subtle 3D homology dashed chords from the 3 unseen URDFs (★) to nearest training homologue!
      const homs = DATA.novel_homologues || {};
      const nodeMap = {};
      schemaNodes.forEach((nd) => { nodeMap[nd.key] = nd; });
      Object.entries(homs).forEach(([nk, arr]) => {
        if (!arr || !arr.length) return;
        const a = nodeMap[nk], b = nodeMap[arr[0].robot];
        if (!a || !b) return;
        const pa = proj(a.x, a.y, a.z), pb = proj(b.x, b.y, b.z);
        ctx.strokeStyle = "rgba(181, 48, 38, 0.65)";
        ctx.lineWidth = 1.6;
        ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(pa.sx, pa.sy); ctx.lineTo(pb.sx, pb.sy); ctx.stroke();
        ctx.setLineDash([]);
      });

      // Project & Z-sort all 15 URDF nodes
      const items = schemaNodes.map((nd) => {
        const pr = proj(nd.x, nd.y, nd.z);
        const fp = proj(nd.x, floorY, nd.z);
        return { ...nd, sx: pr.sx, sy: pr.sy, cz: pr.z, p: pr.p, fx: fp.sx, fy: fp.sy };
      });
      items.sort((a, b) => a.cz - b.cz);
      projectedSchemaHits = items;

      // Draw floor drop-shadows + crisp vertical architectural elevation stems + 3D spheres/stars + labels
      items.forEach((it) => {
        const colHex = it.r.novel ? "#d93025" : (it.r.z_free ? "#c47d1e" : (it.r.d_uu > 0.5 ? "#1d8348" : "#0071e3"));
        const [r, g, b] = hexToRgb(colHex);
        const isSel = it.key === selectedSchemaKey;
        const depthNorm = Math.max(0, Math.min(1, (it.cz + 1.4) / 2.8));

        // Floor shadow disc
        ctx.fillStyle = isSel ? "rgba(20,20,19,0.22)" : "rgba(20,20,19,0.11)";
        ctx.beginPath(); ctx.ellipse(it.fx, it.fy, 5.2 * it.p, 2.2 * it.p, 0, 0, Math.PI * 2); ctx.fill();

        // Vertical plumb elevation stem down to floor plane
        ctx.strokeStyle = isSel ? colHex : `rgba(${r},${g},${b},0.32)`;
        ctx.lineWidth = isSel ? 1.4 : 0.9;
        ctx.setLineDash([2, 2]);
        ctx.beginPath(); ctx.moveTo(it.sx, it.sy); ctx.lineTo(it.fx, it.fy); ctx.stroke();
        ctx.setLineDash([]);

        // Selection architectural reticle
        if (isSel) {
          ctx.strokeStyle = colHex;
          ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.arc(it.sx, it.sy, 14 * it.p, 0, Math.PI * 2); ctx.stroke();
        }

        if (it.r.novel) {
          // Sculptural 3D vermilion star badge
          const R = 10.5 * it.p, rIn = 4.6 * it.p;
          ctx.fillStyle = "rgba(181, 48, 38, 0.14)";
          ctx.beginPath(); ctx.arc(it.sx, it.sy, R + 4.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = colHex;
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          for (let k = 0; k < 10; k++) {
            const ang = -Math.PI / 2 + (k * Math.PI) / 5;
            const rr = k % 2 === 0 ? R : rIn;
            const px = it.sx + Math.cos(ang) * rr, py = it.sy + Math.sin(ang) * rr;
            if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.closePath(); ctx.fill(); ctx.stroke();
        } else {
          draw3DSphereBead(ctx, it.sx, it.sy, 7.2 * it.p, r, g, b, 0.85 + 0.15 * depthNorm, depthNorm, true);
        }

        // Crisp typographic label
        const lbl = SHORT[it.key] || it.key;
        ctx.font = `${it.r.novel || isSel ? "700" : "500"} ${(10.5 + 1.5 * depthNorm).toFixed(1)}px 'Helvetica Neue',-apple-system,sans-serif`;
        ctx.fillStyle = it.r.novel ? "#9c231a" : "#1d1d1f";
        ctx.textAlign = "left";
        ctx.fillText(lbl, it.sx + 10 * it.p, it.sy + 3.5);
      });

      // Right-hand subtle divider separating 3D volume from telemetry card
      ctx.strokeStyle = "#e5e5ea";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(700, 18); ctx.lineTo(700, H - 18); ctx.stroke();

      // Legend footer in right rail cleanly below tooltip card
      const lx = 716, ly = 218;
      ctx.font = "600 10.5px 'SF Mono',ui-monospace,Menlo,monospace";
      ctx.fillStyle = "#6e6e73";
      ctx.fillText("3D EMBEDDING LEGEND", lx, ly);
      const legItems = [
        { col: "#d93025", lbl: "★ Unseen Zero-Shot URDF (3)" },
        { col: "#0071e3", lbl: "● Terrestrial & Legged (6)" },
        { col: "#c47d1e", lbl: "● Aerial SE(3) & Tilt-Rotor (3)" },
        { col: "#1d8348", lbl: "● Marine & Subsea (3)" },
      ];
      ctx.font = "500 11.5px 'Helvetica Neue',-apple-system,sans-serif";
      legItems.forEach((lg, idx) => {
        ctx.fillStyle = lg.col;
        ctx.fillText(lg.lbl, lx, ly + 22 + idx * 21);
      });
      ctx.font = "500 11px 'SF Mono',ui-monospace,Menlo,monospace";
      ctx.fillStyle = "#6e6e73";
      ctx.fillText(`3D PCA Variance: ${(v3[0] + v3[1] + v3[2]).toFixed(1)}%`, lx, ly + 118);
      ctx.fillText("Drag to orbit · Click node", lx, ly + 136);
    }

    function renderActive3DViews() {
      if (angleEl) {
        const yDeg = Math.round(((camYaw * 180 / Math.PI) % 360 + 540) % 360 - 180);
        const pDeg = Math.round(camPitch * 180 / Math.PI);
        angleEl.textContent = `yaw ${yDeg >= 0 ? "+" : ""}${yDeg}° · pitch ${pDeg >= 0 ? "+" : ""}${pDeg}°`;
      }
      if (curView === "split") {
        drawLayer3Stage(cEmb, "emb", 0.0, 540, 440);
        drawLayer3Stage(cTier, "tier", 1.0, 540, 440);
      } else if (curView === "schema") {
        draw3DAutoSchema();
      } else if (cMorph) {
        drawLayer3Stage(cMorph, "morph", morphAlpha, 960, 470);
      }
    }

    // Smooth 60 fps animation loop (runs ONLY while #manifold is visible in viewport!)
    function tick3D() {
      let needsMore = false;
      if (targetYaw !== null && targetPitch !== null) {
        const dy = targetYaw - camYaw, dp = targetPitch - camPitch;
        if (Math.abs(dy) < 0.004 && Math.abs(dp) < 0.004) {
          camYaw = targetYaw; camPitch = targetPitch;
          targetYaw = null; targetPitch = null;
        } else {
          camYaw += dy * 0.14;
          camPitch += dp * 0.14;
          needsMore = true;
        }
      } else if (!isDragging) {
        if (Math.abs(velYaw) > 0.0004 || Math.abs(velPitch) > 0.0004) {
          camYaw += velYaw;
          camPitch = Math.max(-1.42, Math.min(1.48, camPitch + velPitch));
          velYaw *= 0.90;
          velPitch *= 0.90;
          needsMore = true;
        } else if (autoOrbit) {
          camYaw += 0.0036;
          needsMore = true;
        }
      }

      if (Math.abs(morphTarget - morphAlpha) > 0.008) {
        morphAlpha += (morphTarget - morphAlpha) * 0.12;
        needsMore = true;
      } else if (morphAlpha !== morphTarget) {
        morphAlpha = morphTarget;
        needsMore = true;
      }

      renderActive3DViews();
      if (inView && (needsMore || isDragging)) {
        rafId = requestAnimationFrame(tick3D);
      } else {
        rafId = null;
      }
    }

    function wake3D() {
      if (!rafId) rafId = requestAnimationFrame(tick3D);
    }

    // Bind synchronized drag-to-orbit pointer events across ALL 4 3D canvases!
    function bindOrbitDrag(canvas, enableSchemaHit) {
      if (!canvas) return;
      canvas.addEventListener("pointerdown", (e) => {
        isDragging = true;
        autoOrbit = false;
        if (btnOrbit) btnOrbit.classList.remove("active");
        targetYaw = null; targetPitch = null;
        lastPtrX = e.clientX; lastPtrY = e.clientY;
        canvas.setPointerCapture(e.pointerId);
        wake3D();
      });
      canvas.addEventListener("pointermove", (e) => {
        if (isDragging) {
          const dx = e.clientX - lastPtrX;
          const dy = e.clientY - lastPtrY;
          lastPtrX = e.clientX; lastPtrY = e.clientY;
          velYaw = dx * 0.0075;
          velPitch = dy * 0.0065;
          camYaw += velYaw;
          camPitch = Math.max(-1.42, Math.min(1.48, camPitch + velPitch));
          [btnIso, btnTop, btnSide].forEach((b) => b && b.classList.remove("active"));
          wake3D();
          return;
        }
        if (enableSchemaHit && curView === "schema" && projectedSchemaHits.length) {
          const rect = canvas.getBoundingClientRect();
          const mx = ((e.clientX - rect.left) / rect.width) * 960;
          const my = ((e.clientY - rect.top) / rect.height) * 470;
          let best = null, bestD = 22;
          projectedSchemaHits.forEach((it) => {
            const d = Math.hypot(it.sx - mx, it.sy - my);
            if (d < bestD) { bestD = d; best = it; }
          });
          if (best && best.key !== selectedSchemaKey) {
            selectedSchemaKey = best.key;
            updateSchemaTip(best.key);
            renderActive3DViews();
          }
        }
      });
      const stopDrag = () => { isDragging = false; };
      canvas.addEventListener("pointerup", stopDrag);
      canvas.addEventListener("pointercancel", stopDrag);
    }
    bindOrbitDrag(cEmb, false);
    bindOrbitDrag(cTier, false);
    bindOrbitDrag(cMorph, false);
    bindOrbitDrag(cSchema, true);

    // Camera preset buttons & shell / auto-orbit toggles
    function setPreset(yaw, pitch, activeBtn) {
      autoOrbit = false;
      if (btnOrbit) btnOrbit.classList.remove("active");
      targetYaw = yaw;
      targetPitch = pitch;
      [btnIso, btnTop, btnSide].forEach((b) => b && b.classList.toggle("active", b === activeBtn));
      wake3D();
    }
    if (btnIso) btnIso.addEventListener("click", () => setPreset(-0.58, 0.36, btnIso));
    if (btnTop) btnTop.addEventListener("click", () => setPreset(0.0, 0.0, btnTop));
    if (btnSide) btnSide.addEventListener("click", () => setPreset(0.0, 1.46, btnSide));
    const dragPrefixEl = document.getElementById("mfDragPrefix");
    function syncManifoldLabels() {
      if (dragPrefixEl) dragPrefixEl.textContent = isZh() ? I18N.ZH_UI.mf_drag_prefix : "↔ Drag stage to orbit 3D · ";
      if (btnShells) {
        btnShells.textContent = isZh()
          ? (showShells ? I18N.ZH_UI.mf_shells_on : I18N.ZH_UI.mf_shells_off)
          : (showShells ? "3D Shells: On" : "3D Shells: Off");
      }
      if (btnOrbit) {
        btnOrbit.textContent = isZh()
          ? (autoOrbit ? I18N.ZH_UI.mf_orbit_on : I18N.ZH_UI.mf_orbit_off)
          : "Auto-Orbit";
      }
      if (morphBadge) {
        morphBadge.innerHTML = isZh()
          ? (morphTarget > 0.5 ? I18N.ZH_UI.mf_morph_tier : I18N.ZH_UI.mf_morph_emb)
          : (morphTarget > 0.5
              ? 'Currently colored by: <strong style="color:#0071e3;">Physical Constraint Tier (T0–T3)</strong>'
              : 'Currently colored by: <strong style="color:#6b4f8c;">Robot Embodiment (12 Platforms)</strong>');
      }
      if (titleEl && subEl) {
        if (curView === "split") {
          titleEl.textContent = isZh() ? I18N.ZH_UI.mf_split_t : "3D Layer-3 Shared Body-Schema Manifold (PC1 × PC2 × PC3 · 62.7% variance)";
          subEl.textContent = isZh() ? I18N.ZH_UI.mf_split_s : "Drag either 3D stage to orbit both views in synchronized phase lock; click any robot or constraint tier to isolate its 3D volume.";
        } else if (curView === "schema") {
          titleEl.innerHTML = isZh() ? I18N.ZH_UI.mf_schema_t : "3D Zero-Slot URDF Auto-Encoder Manifold Φ<sub>ω</sub> (87.0% variance in 3 PCs)";
          subEl.textContent = isZh() ? I18N.ZH_UI.mf_schema_s : "Drag to rotate all 15 URDF embeddings in 3D space; red ★ unseen topologies land beside homologous training platforms.";
        } else {
          titleEl.textContent = isZh() ? I18N.ZH_UI.mf_morph_t : "3D Live Color-Morph: Watch 12 Mixed Embodiments Snap into 4 Physical Regimes";
          subEl.textContent = isZh() ? I18N.ZH_UI.mf_morph_s : "Orbit the 3D manifold while morphing bead colors smoothly in place—zero coordinate motion, pure shared 3D geometry.";
        }
      }
    }
    if (btnShells) {
      btnShells.addEventListener("click", () => {
        showShells = !showShells;
        btnShells.classList.toggle("active", showShells);
        syncManifoldLabels();
        renderActive3DViews();
      });
    }
    if (btnOrbit) {
      btnOrbit.addEventListener("click", () => {
        autoOrbit = !autoOrbit;
        btnOrbit.classList.toggle("active", autoOrbit);
        syncManifoldLabels();
        if (autoOrbit) { targetYaw = null; targetPitch = null; wake3D(); }
      });
    }

    // Build interactive Tier & Embodiment filter pills
    if (tierPillsBox) {
      const addTierBtn = (label, idx, col) => {
        const b = document.createElement("button");
        b.className = `rpill${idx === -1 ? " active" : ""}`;
        b.innerHTML = col ? `<span class="mf-dot" style="background:${col}"></span>${label}` : label;
        b.addEventListener("click", () => {
          selTier = idx;
          tierPillsBox.querySelectorAll(".rpill").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          renderActive3DViews();
        });
        tierPillsBox.appendChild(b);
      };
      addTierBtn("All Tiers", -1, null);
      TIER_SHORT.forEach((lbl, ti) => addTierBtn(lbl, ti, TIER_COLORS[ti]));
    }

    if (embPillsBox) {
      const addEmbBtn = (label, idx, col) => {
        const b = document.createElement("button");
        b.className = `rpill${idx === -1 ? " active" : ""}`;
        b.innerHTML = col ? `<span class="mf-dot" style="background:${col}"></span>${label}` : label;
        b.addEventListener("click", () => {
          selEmb = idx;
          embPillsBox.querySelectorAll(".rpill").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          renderActive3DViews();
        });
        embPillsBox.appendChild(b);
      };
      addEmbBtn("All 12 Robots", -1, null);
      mf.embodiments.forEach((nm, ei) => addEmbBtn((SHORT[nm] || nm).replace(/\s*★/g, ""), ei, EMB_COLORS[ei % EMB_COLORS.length]));
    }

    // Animated Color-Morph button (Embodiment <-> Constraint Tier in 3D!)
    if (morphBtn) {
      morphBtn.addEventListener("click", () => {
        morphTarget = morphTarget > 0.5 ? 0.0 : 1.0;
        syncManifoldLabels();
        wake3D();
      });
    }

    // View mode switching (3D Split / 3D Auto-Schema / 3D Live Morph)
    segBtns.forEach((b) => {
      b.addEventListener("click", () => {
        curView = b.dataset.mview;
        segBtns.forEach((x) => x.classList.toggle("active", x === b));
        if (splitWrap) splitWrap.style.display = curView === "split" ? "grid" : "none";
        if (schemaWrap) schemaWrap.style.display = curView === "schema" ? "block" : "none";
        if (morphWrap) morphWrap.style.display = curView === "morph" ? "block" : "none";
        if (filterBar) filterBar.style.display = curView === "schema" ? "none" : "flex";
        syncManifoldLabels();
        renderActive3DViews();
        wake3D();
      });
    });
    window.addEventListener("anyclear:langchange", syncManifoldLabels);

    if (manifoldSec && "IntersectionObserver" in window) {
      const mObs = new IntersectionObserver((entries) => {
        inView = entries.some((e) => e.isIntersecting);
        if (inView) wake3D();
      }, { rootMargin: "180px 0px", threshold: 0.01 });
      mObs.observe(manifoldSec);
    }

    updateSchemaTip("forklift_3t");
    renderActive3DViews();
    wake3D();
  }

  /* ---------- Full 15-URDF Breakdown Table (#compare) ---------- */
  function buildTable15(DATA) {
    const tbody = document.getElementById("table15Body");
    if (!tbody) return;
    const real = DATA.order.filter((n) => !DATA.robots[n].novel);
    const novel = DATA.order.filter((n) => DATA.robots[n].novel);

    function renderRows() {
      const zsText = isZh() ? I18N.ZH_UI.t1_zs : "Zero-Shot";
      const meanReal = isZh() ? I18N.ZH_UI.t1_mean_real : "Mean — 12 Real URDFs (100% Teacher-Free)";
      const meanNovel = isZh() ? I18N.ZH_UI.t1_mean_novel : "Strict Zero-Shot Mean — 3 Unseen Novel URDFs";
      const rowHtml = (n) => {
        const r = DATA.robots[n];
        const srCell = r.sr_v2 >= 99.9
          ? `<span class="tag-100">100.0%</span>`
          : `<strong>${r.sr_v2.toFixed(1)}%</strong>`;
        const zsTag = r.novel ? `<span class="tag-zs">${zsText}</span>` : "";
        const t = r.tiers_v2;
        return `<tr class="${r.novel ? "novel-row" : ""}">
          <td>${PRETTY[n] || n}${zsTag}</td>
          <td>${r.n_links}</td>
          <td>${r.mass_kg.toFixed(1)} kg</td>
          <td>${r.sr_rg.toFixed(1)}%</td>
          <td>${r.sr_ab.toFixed(1)}%</td>
          <td>${srCell}</td>
          <td style="font-variant-numeric:tabular-nums;font-size:13px;color:#5a5a60">${t.T0.toFixed(0)} / ${t.T1.toFixed(0)} / ${t.T2.toFixed(0)} / ${t.T3.toFixed(0)}</td>
        </tr>`;
      };

      const unifiedRow = isZh()
        ? "AnyClear-Unified 单权重（639.2K · 1 份模型 · Real-12 / Novel-3）"
        : "AnyClear-Unified (639.2K · Real-12 / Novel-3)";
      const html = [
        ...real.map(rowHtml),
        `<tr class="sep"><td>${meanReal}</td><td>—</td><td>0.7–310 kg</td><td>18.5%</td><td>84.8%</td><td><strong style="color:#0071e3">97.7%</strong></td><td style="font-variant-numeric:tabular-nums;font-size:13px">97.5 / 100 / 93.3 / 100</td></tr>`,
        ...novel.map(rowHtml),
        `<tr class="sep"><td>${meanNovel}</td><td>—</td><td>9.6–3,000 kg</td><td>25.0%</td><td>100.0%</td><td><span class="tag-100">100.0%</span></td><td style="font-variant-numeric:tabular-nums;font-size:13px">100 / 100 / 100 / 100</td></tr>`,
        `<tr class="sep"><td><strong style="color:#0071e3">${unifiedRow}</strong></td><td>—</td><td>0.7–3,000 kg</td><td>—</td><td>—</td><td><strong style="color:#0071e3">98.1%</strong> / <span class="tag-100">100.0%</span></td><td style="font-variant-numeric:tabular-nums;font-size:13px">98.3 / 98.3 / 95.8 / 100</td></tr>`,
      ].join("");
      tbody.innerHTML = html;
    }
    renderRows();
    window.addEventListener("anyclear:langchange", renderRows);
  }

  /* ---------- Why-It-Works Inline SVGs (15-URDF PCA Manifold + 15/15 Gradient Parity) ---------- */
  function buildWhySVGs(DATA) {
    // 1) PCA Manifold SVG
    const pcaSvg = document.getElementById("pcaSvg");
    if (pcaSvg) {
      const W = 540, H = 270, pL = 44, pR = 26, pT = 18, pB = 34;
      const sx = (x) => pL + ((x + 1.35) / 3.05) * (W - pL - pR);
      const sy = (y) => pT + (1 - (y + 0.90) / 1.78) * (H - pT - pB);
      let items = `<line x1="${pL}" y1="${sy(0)}" x2="${W - pR}" y2="${sy(0)}" stroke="#e8e8ed" stroke-dasharray="4 4"/>
                   <line x1="${sx(0)}" y1="${pT}" x2="${sx(0)}" y2="${H - pB}" stroke="#e8e8ed" stroke-dasharray="4 4"/>`;
      DATA.order.forEach((n) => {
        const r = DATA.robots[n];
        const x = sx(r.pca[0]), y = sy(r.pca[1]);
        const col = r.novel ? "#d63031" : (r.z_free ? "#e67e22" : (r.d_uu > 0.5 ? "#147d4d" : "#0071e3"));
        const dx = r.pca[0] > 1.0 ? -8 : 8;
        const anc = r.pca[0] > 1.0 ? "end" : "start";
        if (r.novel) {
          items += `<polygon points="${x},${y - 8} ${x + 2.4},${y - 2.4} ${x + 8},${y - 2.4} ${x + 3.5},${y + 1.5} ${x + 5},${y + 7.5} ${x},${y + 3.8} ${x - 5},${y + 7.5} ${x - 3.5},${y + 1.5} ${x - 8},${y - 2.4} ${x - 2.4},${y - 2.4}" fill="${col}" stroke="#fff" stroke-width="1"/>`;
        } else {
          items += `<circle cx="${x}" cy="${y}" r="5.2" fill="${col}" stroke="#fff" stroke-width="1.5"/>`;
        }
        const cleanLbl = (SHORT[n] || n).replace(/\s*★/g, "");
        items += `<text x="${x + dx}" y="${y + 3.5}" text-anchor="${anc}" font-size="10.5" font-weight="${r.novel ? 700 : 500}" fill="${r.novel ? "#b02020" : "#1d1d1f"}">${cleanLbl}</text>`;
      });
      items += `<text x="${W / 2}" y="${H - 6}" text-anchor="middle" font-size="11" fill="#6e6e73">Auto-Schema PC1 (${DATA.pca_var_pct[0]}%) · PC2 (${DATA.pca_var_pct[1]}%)</text>`;
      pcaSvg.innerHTML = items;
    }

    // 2) Gradient Audit Parity SVG
    const gSvg = document.getElementById("gradSvg");
    if (gSvg) {
      const W = 440, H = 250, pL = 48, pR = 20, pT = 18, pB = 34;
      const sx = (v) => pL + ((v + 2.4) / 3.6) * (W - pL - pR);
      const sy = (v) => pT + (1 - (v + 2.4) / 3.6) * (H - pT - pB);
      let s = `<line x1="${sx(-2.3)}" y1="${sy(-2.3)}" x2="${sx(1.05)}" y2="${sy(1.05)}" stroke="#aeaeb2" stroke-width="1.5" stroke-dasharray="5 4"/>`;
      DATA.order.forEach((n) => {
        const r = DATA.robots[n];
        const x = sx(r.grad_fd), y = sy(r.grad_ag);
        s += `<circle cx="${x}" cy="${y}" r="${r.novel ? 6 : 4.5}" fill="${r.novel ? "#d63031" : "#0071e3"}" stroke="#fff" stroke-width="1.5"/>`;
      });
      s += `<text x="${W / 2}" y="${H - 6}" text-anchor="middle" font-size="11" fill="#6e6e73">Finite Difference vs. PyTorch Autograd (15/15 PASS)</text>`;
      gSvg.innerHTML = s;
    }
  }

  /* ---------- Live In-Browser Interactive 15-URDF Dark Precision CAD Viewport (#demo) ---------- */
  function buildPlayground(DATA) {
    const pillsBox = document.getElementById("robotPills");
    const canvas = document.getElementById("simCanvas");
    const demoSec = document.getElementById("demo");
    if (!pillsBox || !canvas) return;
    const CSS_W = 760, CSS_H = 350;

    // Put the 3 unseen zero-shot URDFs right at the front for instant impact!
    const ordered = [
      "forklift_3t", "hexapod_6leg", "snake_3seg",
      "realman", "quad5_fpv", "amphibious", "go2", "go2w", "tron1", "g1", "quadx2h", "blueboat", "bluerov2", "wamv16", "scout_mini",
    ];
    let curRobot = "forklift_3t";
    let curPolicy = "v2";
    let curTier = 0;
    let gapScale = 1.0;
    let piScale = 1.0;
    let simT = 0;
    let simPaused = false;
    let demoVisible = true;
    let rafRunning = false;

    // === REAL IN-BROWSER ANYCLEAR v3.0-Pi NEURAL ENGINE (229k weights + FiLM) ===
    const nnCanvas = document.getElementById("nnCanvas");
    const nnBadge = document.getElementById("nnStatusBadge");
    const nnClock = document.getElementById("nnClock");
    const nnEdgeToggle = document.getElementById("nnEdgeToggle");
    const nnPauseBtn = document.getElementById("nnPauseBtn");
    const nnInspectNote = document.getElementById("nnInspectNote");
    let nnDenseEdges = false;
    let nnHoverNode = null; // { layer: 1|2|3, slot: 0..13, unit: 0..319 }
    let nnHitNodes = [];
    let nnFrameCount = 0;
    let nnSmoothMs = 0.22;

    const NN_W = 1120, NN_H = 444;
    let nnHoverStrip = null; // { kind: 'z', idx } | { kind: 'layer', layer: 1|2|3, unit: 0..319 }
    let nnModel = null;
    if (window.ANYCLEAR_V3_WEIGHTS) {
      const WDATA = window.ANYCLEAR_V3_WEIGHTS;
      const decodeI8Mat = (b64, scales, rows, cols) => {
        const bin = atob(b64);
        const out = new Float32Array(rows * cols);
        for (let r = 0; r < rows; r++) {
          const s = scales[r];
          const base = r * cols;
          for (let c = 0; c < cols; c++) {
            let v = bin.charCodeAt(base + c);
            if (v > 127) v -= 256;
            out[base + c] = v * s;
          }
        }
        return out;
      };
      const decodeI8Vec = (b64, scale) => {
        const bin = atob(b64);
        const out = new Float32Array(bin.length);
        for (let i = 0; i < bin.length; i++) {
          let v = bin.charCodeAt(i);
          if (v > 127) v -= 256;
          out[i] = v * scale;
        }
        return out;
      };
      const layers = WDATA.layers.map((L) => ({
        rows: L.rows, cols: L.cols,
        W: decodeI8Mat(L.w, L.ws, L.rows, L.cols),
        b: new Float32Array(L.b),
        nw: new Float32Array(L.nw),
        nb: new Float32Array(L.nb),
      }));
      const head = {
        rows: WDATA.head.rows, cols: WDATA.head.cols,
        W: decodeI8Mat(WDATA.head.w, WDATA.head.ws, WDATA.head.rows, WDATA.head.cols),
        b: new Float32Array(WDATA.head.b),
      };
      const robots = {};
      Object.entries(WDATA.robots).forEach(([rk, rv]) => {
        robots[rk] = {
          z: new Float32Array(rv.z),
          g: rv.g.map(([b64, s]) => decodeI8Vec(b64, s)),
          f: rv.f.map(([b64, s]) => decodeI8Vec(b64, s)),
          mask: rv.mask,
          v_max: rv.v_max,
          roll_max: rv.roll_max,
          scale: rv.scale,
        };
      });
      nnModel = {
        topIdx: WDATA.top_idx,
        layers,
        head,
        robots,
        xBuf: new Float32Array(70),
        h1: new Float32Array(320),
        h2: new Float32Array(320),
        h3: new Float32Array(320),
        act: new Float32Array(7),
        inVals: new Float32Array(10),
      };
    }

    function runRealAnyClearForward(robotKey, obs38) {
      if (!nnModel || !nnModel.robots[robotKey]) return;
      const t0 = performance.now();
      const rm = nnModel.robots[robotKey];
      const x = nnModel.xBuf;
      for (let i = 0; i < 38; i++) x[i] = obs38[i];
      for (let i = 0; i < 32; i++) x[38 + i] = rm.z[i];

      const bufs = [nnModel.h1, nnModel.h2, nnModel.h3];
      let inp = x;
      for (let li = 0; li < 3; li++) {
        const L = nnModel.layers[li];
        const out = bufs[li];
        const W = L.W, b = L.b, nw = L.nw, nb = L.nb;
        const g = rm.g[li], f = rm.f[li];
        const rows = L.rows, cols = L.cols;
        let mean = 0.0;
        for (let r = 0; r < rows; r++) {
          let sum = b[r];
          const base = r * cols;
          for (let c = 0; c < cols; c++) sum += W[base + c] * inp[c];
          out[r] = sum;
          mean += sum;
        }
        mean /= rows;
        let vari = 0.0;
        for (let r = 0; r < rows; r++) {
          const d = out[r] - mean;
          vari += d * d;
        }
        const invStd = 1.0 / Math.sqrt(vari / rows + 1e-5);
        for (let r = 0; r < rows; r++) {
          const ln = (out[r] - mean) * invStd * nw[r] + nb[r];
          const v = g[r] * ln + f[r];
          out[r] = v / (1.0 + Math.exp(-v)); // exact SiLU
        }
        inp = out;
      }

      const H = nnModel.head;
      const act = nnModel.act;
      for (let r = 0; r < 7; r++) {
        let sum = H.b[r];
        const base = r * 320;
        for (let c = 0; c < 320; c++) sum += H.W[base + c] * inp[c];
        act[r] = Math.tanh(sum) * rm.mask[r];
      }
      const dtMs = performance.now() - t0;
      nnSmoothMs = nnSmoothMs * 0.85 + dtMs * 0.15;
    }

    // Exact 38-D Buckingham-Pi observation matching src/anyclear/pi_similarity.py
    const obs38Buf = new Float32Array(38);
    function buildLiveObs38(r, px, gx, boX, gateH, gateW, env, q1, q2, rollDeg, speedFrac, clrM) {
      const rm = nnModel && nnModel.robots[curRobot];
      const scale = rm ? rm.scale : Math.max(r.L_nom, r.W_nom, r.H_nom, 0.25);
      const rollMax = rm ? Math.max(rm.roll_max, 0.25) : 1.0;
      const rollRad = (rollDeg * Math.PI) / 180;
      const gdx = (gx - px) * (scale * 5.2);
      const goalDx = (0.95 - px) * (scale * 5.2);
      const dLook = 3.2 * scale;
      const inBo = (curTier === 3 && px >= boX) ? 1.0 : 0.0;
      const sigmaRatio = inBo > 0.5 ? 2.4 : 0.15;
      const gTilt = (curTier === 1 && r.roll_max_deg > 30) ? (r.roll_max_deg * Math.PI) / 180 : 0.0;

      // 4-way counterfactual clearance deltas (exact URDF body-schema signals!)
      const envNom = sampleEnvelope(r, 0, 0, 0);
      const envQ1 = sampleEnvelope(r, r.has_q1 ? 1 : 0, 0, 0);
      const envQ2 = sampleEnvelope(r, 0, r.has_q2 ? 1 : 0, 0);
      const envRoll = sampleEnvelope(r, 0, 0, r.roll_max_deg > 30 ? r.roll_max_deg : 0);
      const c0 = Math.min(gateH - envNom.zTop, 0.5 * (gateW - envNom.W));
      const c1 = Math.min(gateH - envQ1.zTop, 0.5 * (gateW - envQ1.W));
      const c2 = Math.min(gateH - envQ2.zTop, 0.5 * (gateW - envQ2.W));
      const cr = Math.min(gateH - envRoll.zTop, 0.5 * (gateW - envRoll.W));
      const cfQ1 = curTier === 3 ? 0 : Math.tanh((c1 - c0) / scale);
      const cfQ2 = curTier === 3 ? 0 : Math.tanh((c2 - c0) / scale);
      const cfRoll = curTier === 3 ? 0 : Math.tanh((cr - c0) / scale);

      const pnrRisk = curTier === 3 ? Math.tanh((speedFrac * 1.4 * scale) / Math.max(0.15 * scale, gdx)) : Math.tanh((0.35 * speedFrac * scale) / Math.max(0.25 * scale, Math.abs(gdx)));
      const tGateRatio = Math.tanh(Math.max(0, gdx) / (1.8 * scale));
      const clrNorm = Math.tanh(clrM / scale);

      obs38Buf.fill(0);
      obs38Buf[0] = speedFrac;
      obs38Buf[5] = 1.0; // cos(0)
      obs38Buf[6] = Math.max(-1.2, Math.min(1.2, rollRad / rollMax));
      obs38Buf[7] = q1;
      obs38Buf[8] = q2;
      obs38Buf[9] = Math.tanh(gdx / (1.5 * scale));
      obs38Buf[10] = Math.tanh(goalDx / dLook);
      obs38Buf[15] = Math.tanh(sigmaRatio - 0.5);
      obs38Buf[16] = Math.tanh(Math.min(clrM, Math.max(0.05, gdx)) / scale);
      obs38Buf[17] = 0.75;
      obs38Buf[18] = Math.tanh(0.5 * (gateW - env.W) / scale);
      obs38Buf[19] = Math.tanh(0.5 * (gateW - env.W) / scale);
      obs38Buf[20] = Math.tanh((gateH - env.zTop) / scale);
      obs38Buf[21] = 0.65;
      obs38Buf[22] = Math.tanh(gdx / dLook);
      obs38Buf[25] = Math.tanh((gateW - r.W_nom) / Math.max(r.W_nom, 1e-4));
      obs38Buf[26] = Math.tanh((gateH - r.H_nom) / Math.max(r.H_nom, 1e-4));
      obs38Buf[27] = gTilt / (0.5 * Math.PI);
      obs38Buf[28] = clrNorm;
      obs38Buf[29] = cfQ1;
      obs38Buf[30] = cfQ2;
      obs38Buf[31] = cfRoll;
      obs38Buf[32] = (env.W - r.W_nom) / Math.max(r.W_nom, 1e-4);
      obs38Buf[33] = (env.zTop - r.H_nom) / Math.max(r.H_nom, 1e-4);
      obs38Buf[34] = Math.max(-1.5, Math.min(1.5, (gTilt - rollRad) / (0.5 * Math.PI)));
      obs38Buf[35] = tGateRatio;
      obs38Buf[37] = pnrRisk;

      if (nnModel) {
        // 10 interpretable live input channels for column 1 of Neural X-Ray
        nnModel.inVals[0] = obs38Buf[0];   // Surge v
        nnModel.inVals[1] = obs38Buf[9];   // Gate dist
        nnModel.inVals[2] = obs38Buf[26];  // Gate H Δ
        nnModel.inVals[3] = obs38Buf[25];  // Gate W Δ
        nnModel.inVals[4] = obs38Buf[28];  // Clearance
        nnModel.inVals[5] = obs38Buf[29];  // CF(q1)
        nnModel.inVals[6] = obs38Buf[30];  // CF(q2)
        nnModel.inVals[7] = obs38Buf[31];  // CF(roll)
        nnModel.inVals[8] = obs38Buf[15];  // Blackout σ
        nnModel.inVals[9] = obs38Buf[37];  // PNR risk
      }
      return obs38Buf;
    }

    const NN_IN_LABELS = ["Surge v", "Gate dist", "Gate H Δ", "Gate W Δ", "Clearance", "CF(q1)", "CF(q2)", "CF(roll)", "Blackout σ", "PNR risk"];
    const NN_IN_OBS_IDX = [0, 9, 26, 25, 28, 29, 30, 31, 15, 37];
    const NN_OUT_LABELS = ["Surge v", "Lateral", "Heave z", "Yaw ω", "Roll φ", "Morph q1", "Morph q2"];

    function drawNeuralXRay() {
      if (!nnCanvas || !nnModel || !nnModel.robots[curRobot]) return;
      const ctx = setupHiDPI(nnCanvas, NN_W, NN_H);
      const W = NN_W, H = NN_H;
      const rm = nnModel.robots[curRobot];
      const isBypassed = (curPolicy === "rg");
      const topIdx = nnModel.topIdx;
      const acts = [nnModel.h1, nnModel.h2, nnModel.h3];

      // Warm satin studio drafting backdrop
      ctx.clearRect(0, 0, W, H);
      const bg = ctx.createRadialGradient(W * 0.5, H * 0.42, 30, W * 0.5, H * 0.5, W * 0.65);
      bg.addColorStop(0, "#ffffff");
      bg.addColorStop(0.75, "#fbfbfd");
      bg.addColorStop(1, "#f5f5f7");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Column X geometry
      const xIn = 152, xL1 = 352, xL2 = 556, xL3 = 760, xOut = 934;
      const yTop = 98, yBot = 342;
      const yPos = (idx, n) => yTop + (idx / Math.max(1, n - 1)) * (yBot - yTop);

      // Unified optical DNA activation spectrum helper (shared by top-left z_auto AND bottom 3x320 strips!)
      function spectrumFill(v, scale) {
        const m = Math.min(1, Math.abs(v) * scale);
        if (m < 0.045) return null;
        if (v >= 0) {
          // Crisp satin-alabaster -> deep academic cobalt -> luminous sapphire at high excitation
          const r = Math.round(226 * (1 - m) + (m > 0.65 ? 0 : 20) * m);
          const g = Math.round(230 * (1 - m) + (m > 0.65 ? 113 : 82) * m);
          const b = Math.round(238 * (1 - m) + (m > 0.65 ? 227 : 156) * m);
          return `rgb(${r},${g},${b})`;
        } else {
          // Crisp satin-alabaster -> rich academic crimson at strong inhibition
          const r = Math.round(236 * (1 - m) + 210 * m);
          const g = Math.round(224 * (1 - m) + 46 * m);
          const b = Math.round(224 * (1 - m) + 37 * m);
          return `rgb(${r},${g},${b})`;
        }
      }

      // === 1. TOP FiLM CONDITIONING BUS: Phi_omega(URDF) -> z_auto (32-D DNA SPECTRUM) -> (gamma, beta) ===
      const busY = 34;
      const zCardX = 18, zCardY = 10, zCardW = 276, zCardH = 48;
      ctx.fillStyle = "#f9f9fb";
      ctx.strokeStyle = "rgba(20, 18, 14, 0.14)";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.roundRect(zCardX, zCardY, zCardW, zCardH, 10); ctx.fill(); ctx.stroke();

      ctx.fillStyle = "#1d1d1f";
      ctx.font = "600 10.5px 'SF Mono',ui-monospace,Menlo,monospace";
      ctx.fillText(piScale !== 1 ? "Φω(URDF) → z_auto" : "Φω(URDF) → z_auto ∈ ℝ³²", zCardX + 10, zCardY + 15);
      ctx.fillStyle = piScale !== 1 ? "#1d8348" : "#86868b";
      ctx.font = piScale !== 1 ? "600 8.8px 'SF Mono',ui-monospace,Menlo,monospace" : "500 9px 'SF Mono',ui-monospace,Menlo,monospace";
      ctx.textAlign = "right";
      const zTag = piScale !== 1 ? `${piScale}× Π · Δz<4.6e-7` : "32-D";
      ctx.fillText(zTag, zCardX + zCardW - 10, zCardY + 15);
      ctx.textAlign = "left";

      // Unified 32-D DNA spectrum strip (EXACT same aesthetic language as the bottom 3x320 strips!)
      const zStripX = zCardX + 10, zStripY = zCardY + 22, zStripW = zCardW - 20, zStripH = 19;
      ctx.save();
      ctx.beginPath(); ctx.roundRect(zStripX, zStripY, zStripW, zStripH, 4); ctx.clip();
      ctx.fillStyle = "#efeff4";
      ctx.fillRect(zStripX, zStripY, zStripW, zStripH);
      const cellW = zStripW / 32;
      for (let zi = 0; zi < 32; zi++) {
        const zv = isBypassed ? 0 : rm.z[zi];
        const col = spectrumFill(zv, 0.72);
        const cx0 = zStripX + zi * cellW;
        if (col) {
          ctx.fillStyle = col;
          ctx.fillRect(cx0 + 0.45, zStripY, Math.max(1.5, cellW - 0.9), zStripH);
        }
        // Subtle vertical cell divider for razor-sharp 32-D legibility
        if (zi > 0) {
          ctx.fillStyle = "rgba(255,255,255,0.55)";
          ctx.fillRect(cx0 - 0.35, zStripY, 0.7, zStripH);
        }
      }
      // Subtle top satin specular sheen
      ctx.fillStyle = "rgba(255,255,255,0.32)";
      ctx.fillRect(zStripX, zStripY, zStripW, 2);
      // Hover highlight on z_auto cell
      if (nnHoverStrip && nnHoverStrip.kind === "z") {
        const hx = zStripX + nnHoverStrip.idx * cellW;
        ctx.strokeStyle = "#1d1d1f";
        ctx.lineWidth = 1.6;
        ctx.strokeRect(hx + 0.5, zStripY + 0.5, cellW - 1, zStripH - 1);
      }
      ctx.restore();
      ctx.strokeStyle = "rgba(20, 18, 14, 0.16)";
      ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.roundRect(zStripX, zStripY, zStripW, zStripH, 4); ctx.stroke();

      // FiLM horizontal bus line + 3 vertical tap conduits into L1, L2, L3!
      ctx.strokeStyle = isBypassed ? "rgba(120,117,110,0.22)" : "rgba(26, 97, 64, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(zCardX + zCardW, busY);
      ctx.lineTo(xL3, busY);
      ctx.stroke();

      const filmXs = [xL1, xL2, xL3];
      filmXs.forEach((fx, fi) => {
        ctx.strokeStyle = isBypassed ? "rgba(120,117,110,0.20)" : "rgba(26, 97, 64, 0.42)";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(fx, busY);
        ctx.lineTo(fx, 62);
        ctx.stroke();
        // Crisp small downward arrow chevron above layer label
        ctx.beginPath();
        ctx.moveTo(fx - 3.5, 58.5); ctx.lineTo(fx, 62.5); ctx.lineTo(fx + 3.5, 58.5);
        ctx.stroke();

        // Travelling FiLM pulse bead
        if (!isBypassed) {
          const ph = (simT * 1.15 + fi * 0.28) % 1.0;
          const py = busY + 10 + ph * (60 - (busY + 10));
          ctx.fillStyle = "#1d8348";
          ctx.beginPath(); ctx.arc(fx, py, 2.2, 0, Math.PI * 2); ctx.fill();
        }

        // Machined FiLM badge
        ctx.fillStyle = isBypassed ? "#f1efe9" : "#ecf5f0";
        ctx.strokeStyle = isBypassed ? "#d8d4ca" : "rgba(26, 97, 64, 0.32)";
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.roundRect(fx - 34, busY - 10, 68, 20, 999); ctx.fill(); ctx.stroke();
        ctx.fillStyle = isBypassed ? "#86868b" : "#1d8348";
        ctx.font = "600 9.5px 'SF Mono',ui-monospace,Menlo,monospace";
        ctx.textAlign = "center";
        ctx.fillText(`FiLM γ${fi + 1},β${fi + 1}`, fx, busY + 3.5);
        ctx.textAlign = "left";
      });

      // Column headers (generous whitespace below z_auto card!)
      ctx.font = "600 10px 'SF Mono',ui-monospace,Menlo,monospace";
      ctx.fillStyle = "#6e6e73";
      ctx.textAlign = "center";
      ctx.fillText("LIVE STATE OBS (38-D)", 88, 79);
      ctx.fillText("LAYER 1 (320)", xL1, 79);
      ctx.fillText("LAYER 2 (320)", xL2, 79);
      ctx.fillText("LAYER 3 · MANIFOLD", xL3, 79);
      ctx.fillText("ACTION HEAD (7-D)", 1018, 79);
      ctx.textAlign = "left";

      // Helper: draw Bezier synapse + collect strong pulses
      const pulses = [];
      function drawEdge(x1, y1, x2, y2, flux, threshold, highlighted, dimmed) {
        const mag = Math.abs(flux);
        if (!highlighted && mag < threshold) return;
        const norm = Math.min(1, mag / (threshold * 3.8));
        const alpha = dimmed ? 0.04 : (highlighted ? (0.28 + 0.65 * norm) : (0.07 + 0.44 * norm));
        const lw = highlighted ? (0.9 + 1.8 * norm) : (0.55 + 1.45 * norm);
        const isPos = flux >= 0;
        ctx.strokeStyle = isBypassed
          ? `rgba(140, 136, 128, ${(alpha * 0.25).toFixed(3)})`
          : (isPos ? `rgba(25, 74, 122, ${alpha.toFixed(3)})` : `rgba(184, 50, 39, ${alpha.toFixed(3)})`);
        ctx.lineWidth = lw;
        const mx = 0.5 * (x1 + x2);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.bezierCurveTo(mx, y1, mx, y2, x2, y2);
        ctx.stroke();
        if (!isBypassed && !dimmed && mag > threshold * 1.9) {
          pulses.push({ x1, y1, x2, y2, mag, isPos });
        }
      }

      // === 2. REAL LEARNED SYNAPTIC CONNECTIONS ===
      const edgeScale = nnDenseEdges ? 0.55 : 1.0;
      const W1 = nnModel.layers[0].W;
      const W2 = nnModel.layers[1].W;
      const W3 = nnModel.layers[2].W;
      const Wo = nnModel.head.W;
      const hasHover = nnHoverNode !== null;

      // In (10) -> L1 (14) — calibrated to Layer-1 empirical RMS so left-to-right flow is continuous!
      for (let i = 0; i < 10; i++) {
        const obsIdx = NN_IN_OBS_IDX[i];
        const vIn = isBypassed ? 0 : nnModel.inVals[i];
        const y1 = yPos(i, 10);
        for (let j = 0; j < 14; j++) {
          const u1 = topIdx[0][j];
          const flux = vIn * W1[u1 * 70 + obsIdx];
          const hi = hasHover && nnHoverNode.layer === 1 && nnHoverNode.slot === j;
          drawEdge(xIn, y1, xL1, yPos(j, 14), flux, 0.032 * edgeScale, hi, hasHover && !hi);
        }
      }
      // L1 (14) -> L2 (14)
      for (let i = 0; i < 14; i++) {
        const u1 = topIdx[0][i];
        const a1 = isBypassed ? 0 : nnModel.h1[u1];
        const y1 = yPos(i, 14);
        for (let j = 0; j < 14; j++) {
          const u2 = topIdx[1][j];
          const flux = a1 * W2[u2 * 320 + u1];
          const hi = hasHover && ((nnHoverNode.layer === 1 && nnHoverNode.slot === i) || (nnHoverNode.layer === 2 && nnHoverNode.slot === j));
          drawEdge(xL1, y1, xL2, yPos(j, 14), flux, 0.036 * edgeScale, hi, hasHover && !hi);
        }
      }
      // L2 (14) -> L3 (14)
      for (let i = 0; i < 14; i++) {
        const u2 = topIdx[1][i];
        const a2 = isBypassed ? 0 : nnModel.h2[u2];
        const y1 = yPos(i, 14);
        for (let j = 0; j < 14; j++) {
          const u3 = topIdx[2][j];
          const flux = a2 * W3[u3 * 320 + u2];
          const hi = hasHover && ((nnHoverNode.layer === 2 && nnHoverNode.slot === i) || (nnHoverNode.layer === 3 && nnHoverNode.slot === j));
          drawEdge(xL2, y1, xL3, yPos(j, 14), flux, 0.085 * edgeScale, hi, hasHover && !hi);
        }
      }
      // L3 (14) -> Output Head (7)
      for (let i = 0; i < 14; i++) {
        const u3 = topIdx[2][i];
        const a3 = isBypassed ? 0 : nnModel.h3[u3];
        const y1 = yPos(i, 14);
        for (let o = 0; o < 7; o++) {
          if (!rm.mask[o]) continue;
          const flux = a3 * Wo[o * 320 + u3];
          const hi = hasHover && nnHoverNode.layer === 3 && nnHoverNode.slot === i;
          drawEdge(xL3, y1, xOut, yPos(o, 7), flux, 0.075 * edgeScale, hi, hasHover && !hi);
        }
      }

      // Travelling signal pulses along top-18 highest-flux real synapses!
      if (!isBypassed && pulses.length) {
        pulses.sort((a, b) => b.mag - a.mag);
        const nP = Math.min(18, pulses.length);
        for (let k = 0; k < nP; k++) {
          const p = pulses[k];
          const t = (simT * 1.35 + k * 0.17) % 1.0;
          const u = 1 - t;
          const mx = 0.5 * (p.x1 + p.x2);
          // Exact cubic Bezier evaluation
          const bx = u * u * u * p.x1 + 3 * u * u * t * mx + 3 * u * t * t * mx + t * t * t * p.x2;
          const by = u * u * u * p.y1 + 3 * u * u * t * p.y1 + 3 * u * t * t * p.y2 + t * t * t * p.y2;
          ctx.fillStyle = p.isPos ? "#0071e3" : "#d93025";
          ctx.beginPath(); ctx.arc(bx, by, 2.3, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "rgba(255,255,255,0.85)";
          ctx.beginPath(); ctx.arc(bx - 0.6, by - 0.6, 0.85, 0, Math.PI * 2); ctx.fill();
        }
      }

      // === 3. COLUMN 1: 10 LIVE INPUT STATE BARS ===
      ctx.font = "500 10.5px 'SF Mono',ui-monospace,Menlo,monospace";
      for (let i = 0; i < 10; i++) {
        const y = yPos(i, 10);
        const val = isBypassed ? 0 : Math.max(-1, Math.min(1, nnModel.inVals[i]));
        ctx.fillStyle = "#424245";
        ctx.textAlign = "right";
        ctx.fillText(NN_IN_LABELS[i], 86, y + 3.5);
        ctx.textAlign = "left";
        // Bipolar mini-gauge well
        const gx = 92, gw = 50, gh = 7;
        ctx.fillStyle = "#eceae3";
        ctx.beginPath(); ctx.roundRect(gx, y - gh / 2, gw, gh, 3); ctx.fill();
        const mid = gx + gw / 2;
        const bw = Math.abs(val) * (gw / 2);
        ctx.fillStyle = val >= 0 ? "#0071e3" : "#d93025";
        ctx.beginPath(); ctx.roundRect(val >= 0 ? mid : mid - bw, y - gh / 2, Math.max(1.5, bw), gh, 2); ctx.fill();
        // Terminal solder bead
        ctx.fillStyle = Math.abs(val) > 0.25 ? (val >= 0 ? "#0071e3" : "#d93025") : "#aeaeb2";
        ctx.beginPath(); ctx.arc(xIn, y, 3.2, 0, Math.PI * 2); ctx.fill();
      }

      // === 4. COLUMNS 2-4: SHARED HIDDEN NEURONS (14 TOP-VARIANCE REAL UNITS PER LAYER) ===
      nnHitNodes = [];
      const layerXs = [xL1, xL2, xL3];
      for (let li = 0; li < 3; li++) {
        const lx = layerXs[li];
        const arr = acts[li];
        const indices = topIdx[li];
        for (let j = 0; j < 14; j++) {
          const uIdx = indices[j];
          const y = yPos(j, 14);
          const a = isBypassed ? 0 : arr[uIdx];
          const norm = Math.tanh(Math.abs(a) * 0.65);
          const isHov = hasHover && nnHoverNode.layer === li + 1 && nnHoverNode.slot === j;
          const rad = (isHov ? 6.8 : 4.2 + 2.3 * norm);

          // Soft active halo on strongly firing neurons
          if (!isBypassed && norm > 0.45) {
            ctx.fillStyle = a >= 0
              ? `rgba(25, 74, 122, ${(0.14 * norm).toFixed(3)})`
              : `rgba(184, 50, 39, ${(0.14 * norm).toFixed(3)})`;
            ctx.beginPath(); ctx.arc(lx, y, rad + 4.5, 0, Math.PI * 2); ctx.fill();
          }

          // Satin studio-lit neuron node
          let fillCol = "#dcd9d0";
          if (!isBypassed) {
            if (a >= 0.08) {
              const t = Math.min(1, norm);
              const rC = Math.round(220 * (1 - t) + 25 * t);
              const gC = Math.round(217 * (1 - t) + 74 * t);
              const bC = Math.round(208 * (1 - t) + 122 * t);
              fillCol = `rgb(${rC},${gC},${bC})`;
            } else if (a < -0.05) {
              const t = Math.min(1, norm * 1.4);
              const rC = Math.round(220 * (1 - t) + 184 * t);
              const gC = Math.round(217 * (1 - t) + 50 * t);
              const bC = Math.round(208 * (1 - t) + 39 * t);
              fillCol = `rgb(${rC},${gC},${bC})`;
            }
          }
          ctx.fillStyle = fillCol;
          ctx.beginPath(); ctx.arc(lx, y, rad, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = isHov ? "#1d1d1f" : "rgba(255,255,255,0.88)";
          ctx.lineWidth = isHov ? 1.8 : 1.0;
          ctx.stroke();

          // Tiny specular bead highlight
          if (!isBypassed && rad >= 4.6) {
            ctx.fillStyle = "rgba(255,255,255,0.55)";
            ctx.beginPath(); ctx.arc(lx - rad * 0.28, y - rad * 0.30, rad * 0.26, 0, Math.PI * 2); ctx.fill();
          }
          nnHitNodes.push({ x: lx, y, layer: li + 1, slot: j, unit: uIdx });
        }
      }

      // === 5. COLUMN 5: 7 REAL ACTION OUTPUT HEADS ===
      for (let o = 0; o < 7; o++) {
        const y = yPos(o, 7);
        const masked = !rm.mask[o];
        const val = (isBypassed || masked) ? 0 : nnModel.act[o];

        // Terminal node
        ctx.fillStyle = masked ? "#e5e5ea" : (Math.abs(val) > 0.15 ? "#1d8348" : "#9c988f");
        ctx.beginPath(); ctx.arc(xOut, y, 4.4, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.1; ctx.stroke();

        // Action label
        ctx.font = "600 10.5px 'SF Mono',ui-monospace,Menlo,monospace";
        ctx.fillStyle = masked ? "#b0ada5" : "#1d1d1f";
        ctx.fillText(NN_OUT_LABELS[o], xOut + 12, y - 4);

        // Centered bipolar action output gauge
        const gx = xOut + 12, gw = 104, gh = 8;
        ctx.fillStyle = masked ? "#f5f5f7" : "#e8e8ed";
        ctx.beginPath(); ctx.roundRect(gx, y + 2, gw, gh, 4); ctx.fill();
        const mid = gx + gw / 2;
        ctx.fillStyle = "rgba(20, 18, 14, 0.25)";
        ctx.fillRect(mid - 0.5, y + 1, 1, gh + 2);
        if (!masked && !isBypassed) {
          const bw = Math.abs(val) * (gw / 2);
          ctx.fillStyle = o >= 4 ? "#1d8348" : (val >= 0 ? "#0071e3" : "#d93025");
          ctx.beginPath(); ctx.roundRect(val >= 0 ? mid : mid - bw, y + 2, Math.max(2, bw), gh, 3); ctx.fill();
        }
        // Live numeric readout
        ctx.font = "600 10px 'SF Mono',ui-monospace,Menlo,monospace";
        ctx.textAlign = "right";
        ctx.fillStyle = masked ? "#b0ada5" : "#424245";
        ctx.fillText(masked ? "masked" : `${val >= 0 ? "+" : ""}${val.toFixed(2)}`, W - 18, y + 9);
        ctx.textAlign = "left";
      }

      // === 6. BOTTOM FULL-NETWORK 1:1 320-NEURON DNA ACTIVATION SPECTRA (ALL 960 UNITS AT 1 PX/UNIT!) ===
      const barY = 382, barW = 320, barH = 26, barGap = 36;
      const barStartX = (W - (3 * barW + 2 * barGap)) / 2; // 44 px symmetrical margins!
      layerXs.forEach((lx, li) => {
        const bx = barStartX + li * (barW + barGap);
        const bcx = bx + barW / 2;
        const arr = acts[li];

        // Delicate architectural connector linking hidden-layer column to its 320-px spectrum strip
        ctx.save();
        ctx.strokeStyle = "rgba(20, 18, 14, 0.13)";
        ctx.lineWidth = 1;
        ctx.setLineDash([2.5, 2.5]);
        ctx.beginPath();
        ctx.moveTo(lx, yBot + 10);
        ctx.quadraticCurveTo(lx, barY - 12, bcx, barY - 2);
        ctx.stroke();
        ctx.restore();

        // Rounded optical DNA spectrum well (1:1 exact pixel per neuron — ZERO 2-to-1 bin blur!)
        ctx.save();
        ctx.beginPath(); ctx.roundRect(bx, barY, barW, barH, 5); ctx.clip();
        ctx.fillStyle = "#efeff4";
        ctx.fillRect(bx, barY, barW, barH);
        let activeCnt = 0;
        if (!isBypassed) {
          for (let ui = 0; ui < 320; ui++) {
            const v = arr[ui];
            if (Math.abs(v) > 0.25) activeCnt++;
            const col = spectrumFill(v, 0.68);
            if (!col) continue;
            ctx.fillStyle = col;
            ctx.fillRect(bx + ui, barY, 1.08, barH);
          }
        }
        // Subtle top satin gloss sheen matching z_auto card above
        ctx.fillStyle = "rgba(255,255,255,0.34)";
        ctx.fillRect(bx, barY, barW, 2.5);
        // Live crosshair cursor when hovering a unit inside this strip or its corresponding top-14 node
        if (nnHoverStrip && nnHoverStrip.kind === "layer" && nnHoverStrip.layer === li + 1) {
          ctx.fillStyle = "#1d1d1f";
          ctx.fillRect(bx + nnHoverStrip.unit - 0.8, barY, 2.0, barH);
        } else if (hasHover && nnHoverNode.layer === li + 1) {
          ctx.fillStyle = "#1d1d1f";
          ctx.fillRect(bx + nnHoverNode.unit - 0.8, barY, 2.0, barH);
        }
        ctx.restore();

        ctx.strokeStyle = "rgba(20, 18, 14, 0.16)";
        ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.roundRect(bx, barY, barW, barH, 5); ctx.stroke();

        // Crisp high-legibility label + live active neuron telemetry below strip
        ctx.font = "600 10.5px 'SF Mono',ui-monospace,Menlo,monospace";
        ctx.fillStyle = "#424245";
        ctx.textAlign = "center";
        const lbl = isZh()
          ? `L${li + 1} · 全部 320 实测神经元${isBypassed ? "" : `（活跃 ${activeCnt}）`}`
          : `L${li + 1} · all 320 real units${isBypassed ? "" : ` · ${activeCnt} active`}`;
        ctx.fillText(lbl, bcx, barY + barH + 17);
        ctx.textAlign = "left";
      });

      // Quiet editorial bypass ribbon when Rigid-Naive is selected
      if (isBypassed) {
        ctx.fillStyle = "rgba(250, 249, 246, 0.88)";
        ctx.strokeStyle = "rgba(20, 18, 14, 0.18)";
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.roundRect(W * 0.5 - 245, H * 0.5 - 24, 490, 44, 10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#424245";
        ctx.font = "600 11.5px 'SF Mono',ui-monospace,Menlo,monospace";
        ctx.textAlign = "center";
        ctx.fillText("RIGID-NAIVE BASELINE · NEURAL BODY-SCHEMA BYPASSED", W * 0.5, H * 0.5 + 2);
        ctx.textAlign = "left";
      }

      if (nnBadge) {
        nnBadge.textContent = isBypassed
          ? (isZh() ? "刚体基线旁路（未激活网络）" : "Bypassed (Fixed Rigid)")
          : (isZh() ? "浏览器真实权重前向推理" : "Real In-Browser Forward Pass");
        nnBadge.classList.toggle("off", isBypassed);
      }
      if (nnClock) {
        const prefix = isZh() ? I18N.ZH_UI.nn_fwd : "Forward: ";
        nnClock.textContent = isBypassed ? `${prefix}—` : `${prefix}${nnSmoothMs.toFixed(2)} ms`;
      }
    }

    function syncNnButtons() {
      if (nnEdgeToggle) {
        nnEdgeToggle.textContent = isZh()
          ? (nnDenseEdges ? I18N.ZH_UI.nn_dense : I18N.ZH_UI.nn_top)
          : (nnDenseEdges ? "Synapse Flux: Dense" : "Synapse Flux: Top");
      }
      if (nnPauseBtn) {
        nnPauseBtn.textContent = isZh()
          ? (simPaused ? I18N.ZH_UI.nn_resume : I18N.ZH_UI.nn_pause)
          : (simPaused ? "Resume Motion" : "Pause Motion");
      }
    }
    window.addEventListener("anyclear:langchange", syncNnButtons);

    if (nnEdgeToggle) {
      nnEdgeToggle.addEventListener("click", () => {
        nnDenseEdges = !nnDenseEdges;
        nnEdgeToggle.classList.toggle("active", !nnDenseEdges);
        syncNnButtons();
        drawNeuralXRay();
      });
    }
    if (nnPauseBtn) {
      nnPauseBtn.addEventListener("click", () => {
        simPaused = !simPaused;
        nnPauseBtn.classList.toggle("active", simPaused);
        syncNnButtons();
      });
    }
    function defaultNnNote() {
      return isZh()
        ? ((I18N && I18N.ZH_STATIC && I18N.ZH_STATIC.nn_note) || "悬停任意神经元或底部光谱条，实时查看激活值与 FiLM 增益")
        : "Hover any neuron or spectrum strip to inspect live activation & FiLM gain";
    }
    window.addEventListener("anyclear:langchange", () => {
      if (nnInspectNote && !nnHoverNode && !nnHoverStrip) nnInspectNote.textContent = defaultNnNote();
      drawNeuralXRay();
    });

    if (nnCanvas) {
      nnCanvas.addEventListener("pointermove", (e) => {
        if (!nnModel || !nnModel.robots[curRobot]) return;
        const rect = nnCanvas.getBoundingClientRect();
        const mx = ((e.clientX - rect.left) / rect.width) * NN_W;
        const my = ((e.clientY - rect.top) / rect.height) * NN_H;
        const rm = nnModel.robots[curRobot];

        // 1. Check top-left 32-D z_auto DNA spectrum strip
        let stripHit = null;
        if (mx >= 28 && mx <= 284 && my >= 30 && my <= 54) {
          const zi = Math.max(0, Math.min(31, Math.floor(((mx - 28) / 256) * 32)));
          stripHit = { kind: "z", idx: zi };
        }
        // 2. Check bottom 3x320 DNA spectrum strips (barY=382, barH=26, barW=320, barGap=36, barStartX=44)
        if (!stripHit && my >= 378 && my <= 414) {
          for (let li = 0; li < 3; li++) {
            const bx = 44 + li * 356;
            if (mx >= bx && mx < bx + 320) {
              stripHit = { kind: "layer", layer: li + 1, unit: Math.max(0, Math.min(319, Math.floor(mx - bx))) };
              break;
            }
          }
        }
        nnHoverStrip = stripHit;

        // 3. Check hidden neuron nodes if not on a spectrum strip
        let best = null, bestD = 15;
        if (!stripHit && nnHitNodes.length) {
          for (let i = 0; i < nnHitNodes.length; i++) {
            const nd = nnHitNodes[i];
            const d = Math.hypot(nd.x - mx, nd.y - my);
            if (d < bestD) { bestD = d; best = nd; }
          }
        }
        nnHoverNode = best;

        if (nnInspectNote) {
          if (stripHit && stripHit.kind === "z") {
            const zv = rm.z[stripHit.idx];
            nnInspectNote.textContent = isZh()
              ? `URDF 自编码特征 z_auto[${stripHit.idx}] = ${zv >= 0 ? "+" : ""}${zv.toFixed(3)}（32 维身体图式）`
              : `URDF Auto-Encoder z_auto[${stripHit.idx}] = ${zv >= 0 ? "+" : ""}${zv.toFixed(3)} (32-D body schema)`;
          } else if (stripHit && stripHit.kind === "layer") {
            const arr = stripHit.layer === 1 ? nnModel.h1 : (stripHit.layer === 2 ? nnModel.h2 : nnModel.h3);
            const actV = arr[stripHit.unit];
            const gainV = rm.g[stripHit.layer - 1][stripHit.unit];
            const biasV = rm.f[stripHit.layer - 1][stripHit.unit];
            const unitTag = isZh() ? `神经元 #${stripHit.unit}` : `Unit #${stripHit.unit}`;
            nnInspectNote.textContent = `L${stripHit.layer} · ${unitTag} | act = ${actV >= 0 ? "+" : ""}${actV.toFixed(2)} | FiLM = ${gainV.toFixed(2)}× (${biasV >= 0 ? "+" : ""}${biasV.toFixed(2)})`;
          } else if (best) {
            const arr = best.layer === 1 ? nnModel.h1 : (best.layer === 2 ? nnModel.h2 : nnModel.h3);
            const actV = arr[best.unit];
            const gainV = rm.g[best.layer - 1][best.unit];
            const biasV = rm.f[best.layer - 1][best.unit];
            const unitTag = isZh() ? `神经元 #${best.unit}` : `Unit #${best.unit}`;
            nnInspectNote.textContent = `L${best.layer} · ${unitTag} | act = ${actV >= 0 ? "+" : ""}${actV.toFixed(2)} | FiLM = ${gainV.toFixed(2)}× (${biasV >= 0 ? "+" : ""}${biasV.toFixed(2)})`;
          } else {
            nnInspectNote.textContent = defaultNnNote();
          }
        }
        if (simPaused) drawNeuralXRay();
      });
      nnCanvas.addEventListener("pointerleave", () => {
        nnHoverNode = null;
        nnHoverStrip = null;
        if (nnInspectNote) nnInspectNote.textContent = defaultNnNote();
        if (simPaused) drawNeuralXRay();
      });
    }

    ordered.forEach((n) => {
      const r = DATA.robots[n];
      const btn = document.createElement("button");
      btn.className = `rpill${r.novel ? " novel" : ""}${n === curRobot ? " active" : ""}`;
      btn.textContent = SHORT[n];
      btn.addEventListener("click", () => {
        curRobot = n;
        simT = 0;
        pillsBox.querySelectorAll(".rpill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        // Auto-select most iconic tier for the chosen robot!
        if (n === "snake_3seg" || n === "quad5_fpv" || n === "amphibious" || n === "quadx2h" || n === "bluerov2") setTier(1);
        else if (n === "realman" || n === "hexapod_6leg" || n === "go2") setTier(2);
        else setTier(0);
      });
      pillsBox.appendChild(btn);
    });

    const polBtns = Array.from(document.querySelectorAll("#demoPolSeg button"));
    const tierBtns = Array.from(document.querySelectorAll("#demoTierSeg button"));
    const scaleBtns = Array.from(document.querySelectorAll("#demoScaleSeg button"));
    const gapSlider = document.getElementById("gapSlider");
    const gapVal = document.getElementById("gapVal");
    const resetBtn = document.getElementById("demoResetBtn");

    function setTier(t) {
      curTier = t;
      simT = 0;
      tierBtns.forEach((b, i) => b.classList.toggle("active", i === t));
    }

    function setPiScale(sc) {
      piScale = sc;
      simT = 0;
      nnFrameCount = 0;
      scaleBtns.forEach((b) => b.classList.toggle("active", Math.abs(parseFloat(b.dataset.scale) - sc) < 1e-4));
    }

    function fmtScaledMass(kg) {
      const m = kg * piScale * piScale * piScale;
      if (m < 0.01) return `${(m * 1000).toFixed(2)} g`;
      if (m < 0.5) return `${(m * 1000).toFixed(1)} g`;
      if (m >= 10000) return `${Math.round(m / 1000).toLocaleString()} t`;
      if (m >= 1000) return `${(m / 1000).toFixed(m % 1000 === 0 ? 0 : 1)} t`;
      return m < 10 ? `${m.toFixed(2)} kg` : `${m.toFixed(1)} kg`;
    }

    function fmtScaledClr(mUnit, signed = true) {
      const mp = mUnit * piScale;
      const sgn = signed ? (mp >= 0 ? "+" : "−") : "";
      const am = Math.abs(mp);
      if (am >= 1.5) return `${sgn}${am.toFixed(2)} m`;
      if (am < 0.05) return `${sgn}${(am * 1000).toFixed(1)} mm`;
      return `${sgn}${(am * 100).toFixed(1)} cm`;
    }

    window.jumpToAnyClearDemo = function (robotKey, sc, tierIdx) {
      curRobot = robotKey;
      curPolicy = "v2";
      polBtns.forEach((x) => x.classList.toggle("active", x.dataset.pol === "v2"));
      const rIdx = ordered.indexOf(robotKey);
      pillsBox.querySelectorAll(".rpill").forEach((b, i) => b.classList.toggle("active", i === rIdx));
      setTier(tierIdx);
      setPiScale(sc);
      const demoEl = document.getElementById("demo");
      if (demoEl) demoEl.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    polBtns.forEach((b) => b.addEventListener("click", () => {
      curPolicy = b.dataset.pol;
      simT = 0;
      polBtns.forEach((x) => x.classList.toggle("active", x === b));
    }));
    tierBtns.forEach((b, i) => b.addEventListener("click", () => setTier(i)));
    scaleBtns.forEach((b) => b.addEventListener("click", () => setPiScale(parseFloat(b.dataset.scale) || 1.0)));
    if (gapSlider) {
      gapSlider.addEventListener("input", () => {
        gapScale = parseFloat(gapSlider.value);
        if (gapVal) gapVal.textContent = `${Math.round(gapScale * 100)}%`;
        nnFrameCount = 0;
      });
    }
    if (resetBtn) resetBtn.addEventListener("click", () => { simT = 0; });

    // Interpolate real URDF AABB envelope at (q1, q2, roll)
    function sampleEnvelope(r, q1, q2, rollDeg) {
      const idx = Math.min(3, Math.floor(q1 * 4));
      const f = q1 * 4 - idx;
      const a = r.q1_sweep[idx], b = r.q1_sweep[Math.min(4, idx + 1)];
      let L = a[0] + (b[0] - a[0]) * f;
      let W = a[1] + (b[1] - a[1]) * f;
      let H = a[2] + (b[2] - a[2]) * f;
      let zTop = a[3] + (b[3] - a[3]) * f;
      if (r.has_q2 && q2 > 0) {
        W = W + (r.q12_wh[0] - r.W_nom) * q2;
      }
      if (Math.abs(rollDeg) > 1) {
        const rad = Math.abs(rollDeg) * Math.PI / 180;
        const wProj = W * Math.cos(rad) + H * Math.sin(rad);
        const hProj = W * Math.sin(rad) + H * Math.cos(rad);
        W = wProj; H = hProj; zTop = H;
      }
      return { L, W, H, zTop };
    }

    function computePolicyPose(r, pxRaw, canDropH, canShrinkW, canRoll) {
      const boX = 0.34;
      let px = pxRaw;
      let q1 = 0, q2 = 0, roll = 0, speedFrac = 0.88;
      const approach = Math.max(0, Math.min(1, (px - 0.16) / 0.28));
      const after = Math.max(0, Math.min(1, (px - 0.68) / 0.14));

      if (curPolicy === "v2") {
        if (curTier === 3) {
          if (px > boX) {
            const tBrake = Math.min(1, (px - boX) / 0.14);
            px = boX + 0.14 * (1 - (1 - tBrake) * (1 - tBrake));
            speedFrac = Math.max(0, 0.88 * (1 - tBrake));
          }
        } else {
          if ((curTier === 0 || curTier === 2) && canDropH) q1 = approach * (1 - after * 0.85);
          if ((curTier === 1 || curTier === 2) && canShrinkW) {
            if (r.has_q2) q2 = approach * (1 - after * 0.85);
            else q1 = approach * (1 - after * 0.85);
          }
          if (curTier === 1 && canRoll && !canShrinkW) roll = r.roll_max_deg * approach * (1 - after);
        }
      } else if (curPolicy === "ab") {
        if (curTier === 3) {
          if (px > boX) {
            const tBrake = Math.min(1, (px - boX) / 0.14);
            px = boX + 0.14 * (1 - (1 - tBrake) * (1 - tBrake));
            speedFrac = Math.max(0, 0.88 * (1 - tBrake));
          }
        } else {
          if ((curTier === 0 || curTier === 2) && canDropH) q1 = 0.78 * approach * (1 - after * 0.8);
          if ((curTier === 1 || curTier === 2) && canShrinkW && !r.has_q2) q1 = approach * (1 - after * 0.8);
          if (r.has_q2) q2 = 0.05;
          if (curTier === 1 && canRoll && !canShrinkW) roll = r.roll_max_deg * approach * (1 - after);
        }
      }
      return { px, q1, q2, roll, speedFrac };
    }

    const kpiClr = document.getElementById("kpiClr");
    const kpiStat = document.getElementById("kpiStat");
    const kpiQ = document.getElementById("kpiQ");
    const kpiSr = document.getElementById("kpiSr");

    function stepAndDraw() {
      const ctx = setupHiDPI(canvas, CSS_W, CSS_H);
      const W = CSS_W, H = CSS_H;
      const r = DATA.robots[curRobot];
      const dt = simPaused ? 0 : 0.016;
      simT = (simT + dt) % 5.2;

      const gx = 0.56;
      const boX = 0.34;
      const pxRaw = 0.08 + (simT / 4.4) * 0.84;

      const canDropH = (r.H_nom - r.H_min) > 0.04 && r.has_q1;
      const canShrinkW = (r.W_nom - r.W_min) > 0.04 && (r.has_q1 || r.has_q2);
      const canRoll = r.roll_max_deg > 30;

      let gateH = canDropH ? (r.H_min + 0.42 * (r.H_nom - r.H_min)) * gapScale : r.H_nom * 1.65 * gapScale;
      let gateW = canShrinkW ? (r.W_min + 0.44 * (r.W_nom - r.W_min)) * gapScale
        : (canRoll && curTier === 1 ? Math.min(0.86 * r.W_nom, r.H_nom * 1.75) * gapScale : r.W_nom * 1.48 * gapScale);
      if (curTier === 0 && canDropH) gateW = Math.max(r.W_nom, r.W_max) * 1.38 * gapScale;
      if (curTier === 1 && !canShrinkW && !canRoll) gateH = r.H_nom * 1.9;

      let { px, q1, q2, roll, speedFrac } = computePolicyPose(r, pxRaw, canDropH, canShrinkW, canRoll);

      const env = sampleEnvelope(r, q1, q2, roll);
      const inGate = Math.abs(px - gx) < 0.095;
      let clrM = Math.min(gateH - env.zTop, 0.5 * (gateW - env.W));
      if (curTier === 3) {
        clrM = (gx - 0.05 - px) * r.L_nom * 2.5;
      } else if (!inGate) {
        clrM = Math.max(0.08, gateH - env.zTop);
      }
      const collided = (curTier !== 3 && inGate && Math.min(gateH - env.zTop, 0.5 * (gateW - env.W)) < -0.002) || (curTier === 3 && clrM < -0.002);
      if (collided && curPolicy !== "v2") {
        px = Math.min(px, gx - 0.045);
        speedFrac = 0;
      }
      if (curTier !== 3 && inGate) {
        clrM = Math.min(gateH - env.zTop, 0.5 * (gateW - env.W));
      }

      // === WARM ARCHIVAL ARCHITECTURAL DRAFTING SHEET ===
      ctx.clearRect(0, 0, W, H);
      const sheetBg = ctx.createRadialGradient(W * 0.48, H * 0.36, 20, W * 0.5, H * 0.5, W * 0.72);
      sheetBg.addColorStop(0, "#ffffff");
      sheetBg.addColorStop(0.72, "#fbfbfd");
      sheetBg.addColorStop(1, "#f2efe8");
      ctx.fillStyle = sheetBg;
      ctx.fillRect(0, 0, W, H);

      const splitX = Math.round(W * 0.62);
      const floorY = H - 40;
      const scZ = Math.min(132 / Math.max(r.H_nom, 0.35), 108);

      // Fine architectural millimeter drafting grid
      ctx.lineWidth = 0.8;
      for (let gxGrid = 16; gxGrid < W - 16; gxGrid += 28) {
        ctx.strokeStyle = (gxGrid % 112 === 16) ? "#e8e4db" : "#f3f0e8";
        ctx.beginPath(); ctx.moveTo(gxGrid, 32); ctx.lineTo(gxGrid, floorY); ctx.stroke();
      }
      for (let gyGrid = 40; gyGrid < floorY; gyGrid += 28) {
        ctx.strokeStyle = "#f1eee6";
        ctx.beginPath(); ctx.moveTo(16, gyGrid); ctx.lineTo(W - 16, gyGrid); ctx.stroke();
      }

      // Crisp sheet border & orthographic projection divider
      ctx.strokeStyle = "#d8d4ca";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(splitX, 12); ctx.lineTo(splitX, H - 12); ctx.stroke();

      // Architectural cross-hatch helper for structural gate sections
      function drawSectionHatch(x, y, w, h, strokeCol, fillCol) {
        ctx.save();
        ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
        ctx.fillStyle = fillCol;
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 0.85;
        for (let d = -h - 8; d < w + h + 8; d += 8) {
          ctx.beginPath(); ctx.moveTo(x + d, y + h); ctx.lineTo(x + d + h, y); ctx.stroke();
        }
        ctx.restore();
        ctx.strokeStyle = "#424245";
        ctx.lineWidth = 1.2;
        ctx.strokeRect(x, y, w, h);
      }

      // Orthographic title headers
      ctx.fillStyle = "#424245";
      ctx.font = "600 10.5px 'SF Mono',ui-monospace,Menlo,monospace";
      ctx.textAlign = "left";
      ctx.fillText("FIG. A · SIDE ELEVATION (X–Z)", 16, 22);
      ctx.fillText("FIG. B · FRONT APERTURE (Y–Z)", splitX + 16, 22);

      // Robot mass / link technical spec (dynamically Buckingham-Pi scaled!)
      ctx.fillStyle = piScale !== 1 ? "#0071e3" : "#6e6e73";
      ctx.textAlign = "right";
      const spanPhys = Math.max(r.L_nom, r.W_nom) * piScale;
      const spanTxt = spanPhys < 0.2 ? `${(spanPhys * 100).toFixed(1)} cm` : `${spanPhys.toFixed(spanPhys >= 10 ? 1 : 2)} m`;
      const specTxt = piScale !== 1
        ? `${fmtScaledMass(r.mass_kg)} · ${spanTxt} · ${piScale}× Π`
        : `${fmtScaledMass(r.mass_kg)} · ${r.n_links} links`;
      ctx.fillText(specTxt, splitX - 14, 22);
      ctx.textAlign = "left";

      // Ground datum line + architectural ticks
      ctx.strokeStyle = "#1d1d1f";
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(16, floorY); ctx.lineTo(splitX - 14, floorY); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(splitX + 14, floorY); ctx.lineTo(W - 16, floorY); ctx.stroke();
      ctx.strokeStyle = "#c7c7cc";
      ctx.lineWidth = 0.9;
      for (let tx = 20; tx < splitX - 16; tx += 14) {
        ctx.beginPath(); ctx.moveTo(tx, floorY); ctx.lineTo(tx - 4, floorY + 5); ctx.stroke();
      }
      for (let tx = splitX + 20; tx < W - 16; tx += 14) {
        ctx.beginPath(); ctx.moveTo(tx, floorY); ctx.lineTo(tx - 4, floorY + 5); ctx.stroke();
      }

      const gxPx = 30 + gx * (splitX - 60);
      const pxPx = 30 + px * (splitX - 60);

      // Clean trajectory center-line stroke along datum
      ctx.strokeStyle = collided ? "rgba(181, 48, 38, 0.72)" : "rgba(27, 77, 126, 0.75)";
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(28, floorY - 2.5); ctx.lineTo(pxPx, floorY - 2.5); ctx.stroke();

      // T3 Epistemic Blackout Zone
      if (curTier === 3) {
        const bxPx = 30 + boX * (splitX - 60);
        ctx.fillStyle = "rgba(181, 48, 38, 0.065)";
        ctx.fillRect(bxPx, 36, gxPx - bxPx, floorY - 36);
        ctx.strokeStyle = "#d93025";
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(bxPx, 36); ctx.lineTo(bxPx, floorY); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#d93025";
        ctx.font = "600 10px 'SF Mono',ui-monospace,Menlo,monospace";
        ctx.fillText("BLACKOUT σ > σ_crit", bxPx + 6, 49);
      }

      // Swept-OBB motion ghost outlines (fine archival cobalt drafting dashes)
      for (let gIdx = 3; gIdx >= 1; gIdx--) {
        const pGhostRaw = pxRaw - gIdx * 0.055;
        if (pGhostRaw < 0.08) continue;
        const gPose = computePolicyPose(r, pGhostRaw, canDropH, canShrinkW, canRoll);
        if (collided && curPolicy !== "v2" && gPose.px > px) continue;
        const gEnv = sampleEnvelope(r, gPose.q1, gPose.q2, gPose.roll);
        const gX = 30 + gPose.px * (splitX - 60);
        const gW = Math.max(40, Math.min(94, gEnv.L * scZ * 0.85));
        const gH = Math.max(18, gEnv.zTop * scZ);
        const aGhost = 0.14 + (3 - gIdx) * 0.09;
        ctx.strokeStyle = `rgba(27, 77, 126, ${aGhost.toFixed(2)})`;
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.strokeRect(gX - gW / 2, floorY - gH, gW, gH);
        ctx.setLineDash([]);
      }

      // Draw Architectural Cross-Hatched Thin-Panel Aperture (Side Elevation)
      const lipCol = collided ? "#d93025" : (clrM < 0.08 ? "#9a6518" : "#0071e3");
      let lintelY = 54;
      if (curTier === 3) {
        drawSectionHatch(gxPx - 12, 42, 24, floorY - 42, "rgba(181,48,38,0.28)", "#fbedeb");
        ctx.strokeStyle = "#d93025";
        ctx.lineWidth = 1.8;
        ctx.strokeRect(gxPx - 12, 42, 24, floorY - 42);
      } else {
        lintelY = Math.max(52, floorY - gateH * scZ);
        drawSectionHatch(gxPx - 13, 38, 26, Math.max(16, lintelY - 38), "#c9c4b8", "#eeebe4");
        // Crisp clearance datum lip
        ctx.fillStyle = lipCol;
        ctx.fillRect(gxPx - 14, lintelY - 3, 28, 3);
        // Subtle projected stanchion behind opening
        ctx.strokeStyle = "rgba(120, 117, 110, 0.24)";
        ctx.setLineDash([2, 3]);
        ctx.strokeRect(gxPx - 9, lintelY, 18, floorY - lintelY);
        ctx.setLineDash([]);
      }

      // Draw Technical Ink Robot Silhouette (Side Elevation)
      const robWpx = Math.max(42, Math.min(96, env.L * scZ * 0.85));
      const robHpx = Math.max(18, env.zTop * scZ);
      const baseHpx = Math.max(11, robHpx * 0.44);
      const accent = collided ? "#d93025" : "#0071e3";

      // Soft ground contact shadow under robot chassis (anchors mechanical model physically to datum)
      const shGrad = ctx.createRadialGradient(pxPx, floorY - 1, 2, pxPx, floorY - 1, robWpx * 0.62);
      shGrad.addColorStop(0, "rgba(20, 18, 14, 0.22)");
      shGrad.addColorStop(1, "rgba(20, 18, 14, 0)");
      ctx.fillStyle = shGrad;
      ctx.beginPath();
      ctx.ellipse(pxPx, floorY - 0.5, robWpx * 0.62, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Active swept-OBB construction box
      ctx.strokeStyle = collided ? "rgba(181, 48, 38, 0.60)" : "rgba(27, 77, 126, 0.36)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 3]);
      ctx.strokeRect(pxPx - robWpx / 2 - 2, floorY - robHpx - 2, robWpx + 4, robHpx + 2);
      ctx.setLineDash([]);

      const isAerial = (curRobot === "quad5_fpv" || curRobot === "quadx2h" || curRobot === "amphibious");
      const isMarine = (curRobot === "blueboat" || curRobot === "wamv16" || curRobot === "bluerov2");

      if (curRobot === "forklift_3t") {
        const wheelR = Math.max(6, baseHpx * 0.22);
        ctx.fillStyle = "#2d2c2a";
        ctx.beginPath(); ctx.roundRect(pxPx - robWpx * 0.46, floorY - baseHpx - wheelR * 0.4, robWpx * 0.66, baseHpx * 0.78, 4); ctx.fill();
        ctx.strokeStyle = "#424245"; ctx.lineWidth = 1.6;
        ctx.strokeRect(pxPx - robWpx * 0.36, floorY - baseHpx * 1.62, robWpx * 0.42, baseHpx * 0.72);
        ctx.fillStyle = accent;
        ctx.fillRect(pxPx + robWpx * 0.18, floorY - robHpx, 6, robHpx - wheelR * 0.4);
        ctx.fillStyle = "#424245";
        ctx.fillRect(pxPx + robWpx * 0.24, floorY - robHpx * 0.56, robWpx * 0.28, 3.2);
        ctx.fillStyle = "#c98b3c";
        ctx.fillRect(pxPx + robWpx * 0.27, floorY - robHpx * 0.56 - robHpx * 0.26, robWpx * 0.23, robHpx * 0.26);
        ctx.strokeStyle = "#6e4b1f"; ctx.lineWidth = 0.8;
        ctx.strokeRect(pxPx + robWpx * 0.27, floorY - robHpx * 0.56 - robHpx * 0.26, robWpx * 0.23, robHpx * 0.26);
        [pxPx - robWpx * 0.32, pxPx + robWpx * 0.08].forEach((wx) => {
          ctx.fillStyle = "#1d1d1f"; ctx.beginPath(); ctx.arc(wx, floorY - wheelR, wheelR, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#faf9f6"; ctx.beginPath(); ctx.arc(wx, floorY - wheelR, 2.2, 0, Math.PI * 2); ctx.fill();
        });
      } else if (curRobot === "hexapod_6leg" || curRobot === "go2" || curRobot === "go2w") {
        const bodyY = floorY - robHpx * 0.74;
        const bodyH = Math.max(10, robHpx * 0.30);
        ctx.strokeStyle = accent; ctx.lineWidth = 2.6; ctx.lineCap = "round";
        const nLegs = curRobot === "hexapod_6leg" ? 3 : 2;
        for (let li = 0; li < nLegs; li++) {
          const lx = pxPx - robWpx * 0.32 + (li / Math.max(1, nLegs - 1)) * robWpx * 0.64;
          const kneeX = lx + (li === 0 ? -6 : 6) * (0.4 + q1);
          const kneeY = bodyY + bodyH + (floorY - (bodyY + bodyH)) * 0.45;
          ctx.beginPath(); ctx.moveTo(lx, bodyY + bodyH * 0.6); ctx.lineTo(kneeX, kneeY); ctx.lineTo(lx, floorY - 2); ctx.stroke();
          ctx.fillStyle = "#1d1d1f"; ctx.beginPath(); ctx.arc(kneeX, kneeY, 2.2, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = "#2d2c2a";
        ctx.beginPath(); ctx.roundRect(pxPx - robWpx * 0.46, bodyY, robWpx * 0.92, bodyH, 4); ctx.fill();
        ctx.fillStyle = accent;
        ctx.fillRect(pxPx - 6, bodyY - 7, 12, 7);
      } else if (isAerial) {
        const hoverY = floorY - Math.max(26, robHpx * 0.55);
        ctx.fillStyle = "#2d2c2a";
        ctx.beginPath(); ctx.roundRect(pxPx - robWpx * 0.36, hoverY - 6, robWpx * 0.72, 12, 4); ctx.fill();
        ctx.strokeStyle = accent; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(pxPx - robWpx * 0.48, hoverY - 8); ctx.lineTo(pxPx - robWpx * 0.14, hoverY - 8); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(pxPx + robWpx * 0.14, hoverY - 8); ctx.lineTo(pxPx + robWpx * 0.48, hoverY - 8); ctx.stroke();
      } else if (isMarine) {
        ctx.fillStyle = "#2d2c2a";
        ctx.beginPath(); ctx.roundRect(pxPx - robWpx * 0.48, floorY - baseHpx - 2, robWpx * 0.96, baseHpx * 0.78, 5); ctx.fill();
        ctx.strokeStyle = accent; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(pxPx, floorY - baseHpx); ctx.lineTo(pxPx - q1 * 18, floorY - robHpx); ctx.stroke();
        ctx.fillStyle = accent;
        ctx.beginPath(); ctx.arc(pxPx - q1 * 18, floorY - robHpx, 3.8, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillStyle = "#2d2c2a";
        ctx.beginPath(); ctx.roundRect(pxPx - robWpx / 2, floorY - baseHpx - 4, robWpx, baseHpx, 4); ctx.fill();
        ctx.fillStyle = accent;
        ctx.beginPath(); ctx.roundRect(pxPx - robWpx * 0.30, floorY - robHpx, robWpx * 0.60, Math.max(9, robHpx - baseHpx), 4); ctx.fill();
        ctx.fillStyle = "#424245";
        [pxPx - robWpx * 0.30, pxPx + robWpx * 0.30].forEach((wx) => {
          ctx.beginPath(); ctx.arc(wx, floorY - 5, 4.5, 0, Math.PI * 2); ctx.fill();
        });
      }

      // Technical Engineering Clearance Dimension Line (Side Elevation)
      if (curTier !== 3) {
        const dimX = gxPx + 20;
        const robTopY = floorY - robHpx;
        if (Math.abs(robTopY - lintelY) > 6) {
          const dzCm = (gateH - env.zTop) * 100;
          const dimCol = collided ? "#d93025" : (dzCm < 0 ? "#9a6518" : "#1d8348");
          ctx.strokeStyle = dimCol;
          ctx.lineWidth = 1.1;
          ctx.beginPath(); ctx.moveTo(dimX, lintelY); ctx.lineTo(dimX, robTopY); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(dimX - 4, lintelY); ctx.lineTo(dimX + 4, lintelY); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(dimX - 4, robTopY); ctx.lineTo(dimX + 4, robTopY); ctx.stroke();
          ctx.fillStyle = dimCol;
          ctx.font = "600 10px 'SF Mono',ui-monospace,Menlo,monospace";
          const clrLabel = collided ? "CLIP" : fmtScaledClr(gateH - env.zTop, true);
          ctx.fillText(clrLabel, dimX + 6, 0.5 * (lintelY + robTopY) + 3);
        }
      }

      // === RIGHT PANEL: FRONT APERTURE CROSS-SECTION (Y–Z) ===
      const cxF = splitX + (W - splitX) / 2;
      const scY = Math.min(115 / Math.max(r.W_nom, r.H_nom, 0.4), 100);
      const gwPx = gateW * scY;
      const ghPx = Math.min(floorY - 54, gateH * scY);

      if (curTier === 3) {
        drawSectionHatch(splitX + 24, 42, W - splitX - 48, floorY - 42, "rgba(181,48,38,0.22)", "#fbedeb");
        ctx.fillStyle = "#d93025";
        ctx.font = "600 11px 'SF Mono',ui-monospace,Menlo,monospace";
        ctx.textAlign = "center";
        ctx.fillText("PNR SAFETY WALL", cxF, floorY * 0.52);
        ctx.textAlign = "left";
      } else {
        const leftW = Math.max(10, cxF - gwPx / 2 - (splitX + 18));
        const rightW = Math.max(10, W - 18 - (cxF + gwPx / 2));
        const topH = Math.max(14, floorY - ghPx - 38);
        drawSectionHatch(splitX + 18, floorY - ghPx, leftW, ghPx, "#d3cec2", "#f1eee6");
        drawSectionHatch(cxF + gwPx / 2, floorY - ghPx, rightW, ghPx, "#d3cec2", "#f1eee6");
        drawSectionHatch(splitX + 18, 38, W - splitX - 36, topH, "#d3cec2", "#f1eee6");
        // Crisp inner aperture border
        ctx.strokeStyle = lipCol;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cxF - gwPx / 2, floorY);
        ctx.lineTo(cxF - gwPx / 2, floorY - ghPx);
        ctx.lineTo(cxF + gwPx / 2, floorY - ghPx);
        ctx.lineTo(cxF + gwPx / 2, floorY);
        ctx.stroke();
      }

      // Rotated / Morphed Robot Front Cross-Section
      ctx.save();
      const bodyCy = floorY - Math.max(14, (env.zTop * scY) / 2);
      ctx.translate(cxF, bodyCy);
      ctx.rotate((roll * Math.PI) / 180);
      const fw = Math.max(18, (roll > 1 ? r.W_nom : env.W) * scY);
      const fh = Math.max(14, (roll > 1 ? r.H_nom : env.zTop) * scY);
      ctx.fillStyle = collided ? "#d93025" : "#2d2c2a";
      ctx.beginPath(); ctx.roundRect(-fw * 0.33, -fh / 2, fw * 0.66, fh, 4); ctx.fill();
      if (r.has_q1 || r.has_q2) {
        const limbW = Math.max(6, fw * 0.19);
        ctx.fillStyle = collided ? "#d9534f" : "#0071e3";
        ctx.beginPath(); ctx.roundRect(-fw / 2, -fh * 0.36, limbW, fh * 0.72, 3); ctx.fill();
        ctx.beginPath(); ctx.roundRect(fw / 2 - limbW, -fh * 0.36, limbW, fh * 0.72, 3); ctx.fill();
      }
      // Subtle stereo camera optics mark
      ctx.fillStyle = "#faf9f6";
      ctx.fillRect(-7, -fh * 0.13, 14, 4);
      ctx.restore();

      // Technical sheet footer legend
      ctx.fillStyle = "#6e6e73";
      ctx.font = "500 10.5px 'SF Mono',ui-monospace,Menlo,monospace";
      const scaleTag = piScale !== 1 ? ` [${piScale}× · ${fmtScaledMass(r.mass_kg)}]` : "";
      ctx.fillText(`URDF: ${PRETTY[curRobot] || curRobot}${scaleTag}`, 16, H - 13);
      ctx.textAlign = "right";
      ctx.fillStyle = collided ? "#d93025" : "#0071e3";
      ctx.fillText(`v=${(speedFrac * 100).toFixed(0)}% · roll=${roll.toFixed(0)}°`, W - 16, H - 13);
      ctx.textAlign = "left";

      // Update Live Telemetry KPIs (Buckingham-Pi physical units)
      if (kpiClr) {
        kpiClr.textContent = fmtScaledClr(clrM, true);
        kpiClr.className = `kpi-val ${collided ? "bad" : "ok"}`;
      }
      if (kpiStat) {
        kpiStat.textContent = collided
          ? (isZh() ? I18N.ZH_UI.stat_col : "COLLISION")
          : (curTier === 3 && speedFrac < 0.05
              ? (isZh() ? I18N.ZH_UI.stat_halt : "PNR HALTED")
              : (isZh() ? I18N.ZH_UI.stat_clear : "CLEAR"));
        kpiStat.className = `kpi-val ${collided ? "bad" : (curTier === 3 ? "blue" : "ok")}`;
      }
      if (kpiQ) kpiQ.textContent = `q1=${q1.toFixed(2)} q2=${q2.toFixed(2)}`;
      if (kpiSr) {
        const srVal = curPolicy === "v2" ? r.sr_v2 : (curPolicy === "ab" ? r.sr_ab : r.sr_rg);
        kpiSr.textContent = `${srVal.toFixed(1)}%`;
        kpiSr.className = `kpi-val ${srVal >= 85 ? "ok" : (srVal >= 50 ? "blue" : "bad")}`;
      }

      // Execute genuine real-weight AnyClear v3.0-Pi forward pass & draw Live Neural X-Ray!
      if (nnModel) {
        nnFrameCount++;
        if (nnFrameCount % 2 === 1 || simT < 0.04) {
          const obs38 = buildLiveObs38(r, px, gx, boX, gateH, gateW, env, q1, q2, roll, speedFrac, clrM);
          runRealAnyClearForward(curRobot, obs38);
        }
        drawNeuralXRay();
      }

      if (demoVisible) {
        requestAnimationFrame(stepAndDraw);
      } else {
        rafRunning = false;
      }
    }

    function ensureLoop() {
      if (!rafRunning) {
        rafRunning = true;
        requestAnimationFrame(stepAndDraw);
      }
    }

    if (demoSec && "IntersectionObserver" in window) {
      const demoObs = new IntersectionObserver((entries) => {
        demoVisible = entries.some((e) => e.isIntersecting);
        if (demoVisible) ensureLoop();
      }, { rootMargin: "160px 0px", threshold: 0.01 });
      demoObs.observe(demoSec);
    }
    ensureLoop();
  }

  /* ---------- AnyClear Four-Pillar Switcher ---------- */
  const v3Seg = document.getElementById("v3PillarSeg");
  if (v3Seg) {
    const PILLARS = {
      p1: {
        tag: "THEOREM 5 & COROLLARY 5.1 · EXACT BUCKINGHAM-Π SCALE SIMILARITY",
        title: "100.0% Unified (99.4% Π-MLP) zero-shot across 4.17×10⁹× mass (0.72 g to 3,000 t)",
        kpis: ["10¹²× drift ≤ 2.4×10⁻⁷", "Real-12: 98.1% Unified (97.7% Pi)", "+54.4 pp vs. w/o Π"],
        desc: "Normalizing every geometric, kinematic, and Fossen hydrodynamic quantity by characteristic length S<sub>L</sub> and convective time T<sub>c</sub> = S<sub>L</sub>/v<sub>max</sub> yields exact machine-precision G<sub>scale</sub>-invariance across 12 orders of magnitude in mass—lifting extreme-scale 4.17×10⁹× survival from 45.6% (w/o Π) to <strong>99.4% (363K Π-MLP)</strong> and <strong>100.0% (160/160, 639.2K Unified policy)</strong>, and Real-12 to <strong>98.1%</strong> (WAM-V 16: 92.5%, BlueBoat: 97.5%).",
        img: "assets/media/fig_v3_pi_invariance_scale.webp?v=119",
        subImg: null,
        vid: "assets/media/pi_scale_4e9_showcase.mp4?v=98",
        poster: "assets/media/pi_scale_4e9_showcase.webp?v=98",
        vidAlt: "assets/media/flapping_3tier_zeroshot.mp4?v=98",
        posterAlt: "assets/media/flapping_3tier_zeroshot.webp?v=98",
        vidCap: "<strong>True 1× scale anchors in frame:</strong> 0.1× Micro-FPV (<strong>0.72 g · 3.6 cm</strong>) banks through miniature checkerboard gates beside a parked 1× 5-in FPV (0.72 kg) &amp; €1 coin (23.25 mm); 10× Mega-Forklift (<strong>3,000 t · 33.7 m</strong>) lowers its 29.5 m mast beside a 1× 3t Forklift &amp; G1—driven by the exact same frozen weights.",
        vidCapAlt: "<strong>4-Tier authentic bio-flapping 3D ∞ circuits (259 mg → 12.45 g → 93 g → 421 g · identical frozen weights):</strong> Left — <strong>Harvard RoboBee X-Wing</strong> (259 mg · 90.0%, beside 23.25 mm €1 coin); Center — <strong>Purdue Hummingbird FWMAV</strong> (12.45 g · 92.5%, beside €1 coin); Right — <strong>Bird-3 Ornithopter</strong> (421 g · 1.14 m · 391k-tri CAD · 97.5%); plus <strong>exact-parameter Bat Bot B2</strong> (93.0 g · 46.9 cm · 172 CAD meshes · 2,000 Hz 324-tri BEMT real flapping aero: <strong>97.5%</strong> vs. 75.0% w/o Π vs. 0.0% level-wing, and <strong>100.0%</strong> on articulated 6-DoF). Pooled 160-episode zero-shot: <strong>95.0%</strong> vs. 63.1% w/o Π (<strong>+31.9 pp</strong>; <strong>1.16×10<sup>10</sup>×</strong> to 3,000 t).",
        showScaleBtns: true,
      },
      p2: {
        tag: "PROP. 3, THM. 8 &amp; COR. 8.1 · UNIFIED (G<sub>scale</sub> × S<sub>K</sub> × Z<sub>2</sub>)-EQUIVARIANT TREE",
        title: "One 639.2K unified policy (3× smaller) → 100.0% on Novel-3, 5–14 DoF, 4.17×10⁹× & Triple-ZS",
        kpis: ["Pure Z₂ = 0.0 · Triple ≤ 2.4×10⁻⁷", "639.2K Params (3.0× Smaller)", "5-Suite Pooled: 99.1% (1,007/1,016)"],
        desc: "Augmenting the depth-layered (S<sub>K</sub> × G<sub>scale</sub>)-equivariant kinematic-tree policy with exact Reynolds lateral mirror symmetrization (Z<sub>2</sub> error = 0.0) and Jacobian-sensitivity-weighted synergy projection unifies the modular 1.90M two-model stack into <strong>one 639,175-parameter frozen policy</strong>. Across all five 200 Hz MuJoCo suites it achieves <strong>1,007/1,016 (99.1%)</strong>: Real-12 <strong>98.1%</strong>, Novel-3 <strong>100.0%</strong>, 4.17×10⁹× Scale <strong>100.0%</strong>, 5–14 DoF <strong>100.0% (160/160)</strong>, and Triple-ZS <strong>100.0% (96/96)</strong>—and executes in <strong>173–536 µs</strong> single-threaded on ARM64 C++17.",
        img: "assets/media/fig_v3_stage2_tree_ndof.webp?v=119",
        subImg: null,
        vid: "assets/media/tree_14dof_comparison.mp4?v=98",
        poster: "assets/media/tree_14dof_comparison_poster.webp?v=98",
        vidAlt: "assets/media/batbot_b2_asymmetric.mp4?v=98",
        posterAlt: "assets/media/batbot_b2_asymmetric.webp?v=98",
        vidCap: "<strong>Live 200 Hz RK4 MuJoCo comparison (unseen 14-DoF dual-arm, trained strictly on N<sub>q</sub> ≤ 6):</strong> Left (Coupled-Sym) locks both arms symmetrically and collides; Right (<strong>AnyClear-Tree Zero-Shot</strong>) drives left (blue) and right (amber) arms independently with 2,654× unilateral selectivity for 100.0% collision-free passage.",
        vidCapAlt: "<strong>Bat Bot B2 with simulated 2,000 Hz unsteady flapping-wing aerodynamics (93.0 g · 46.9 cm · 172 multi-material CAD meshes):</strong> Preserves the unmodified public <em>Science Robotics</em> (2017) <code>B2.xml</code> linkage (10 Hz / ±27.5° flapping, 38–53 mm independent leadscrews, ±30° hindlimbs, all 6 closed-chain pins) with zero artificial thrusters — driven solely by a 324-triangle unsteady BEMT solver &amp; 56 µm billowing silicone membranes under −9.81 m/s² gravity (1.00 g self-powered 3D ∞ loop, +6.9 to +7.2 cm exact 212-vertex clearance). Frozen zero-shot across 40 paired ±10% DR trials: <strong>97.5% (39/40, AnyClear-Pi; 87.5% Unified)</strong> vs. 75.0% w/o Π (<strong>95.0% vs. 60.0%</strong> on 3D climb/dive banked gates) vs. <strong>0.0%</strong> level-wing rigid (exact paired McNemar p = 3.64×10⁻¹²; 2.5° roll error).",
        showScaleBtns: false,
      },
      p3: {
        tag: "THEOREMS 6 & 7 · NON-CONVEX 3D ESDF DUALITY & MORSE HOMOTOPY ESCAPE",
        title: "100.0% conservative 3D ESDF duality + analytical Morse λ<sub>crit</sub> phase transition",
        kpis: ["ESDF Conservatism: 100.0%", "Non-Convex Scenes: 4/4 Safe", "Exact λ<sub>crit</sub> Phase Law"],
        desc: "Inscribed-sphere softmin querying over trilinear 3D ESDF grids generalizes Smooth-SAT to curved vaulted arches, asymmetric L-tunnels, stalactite caves, and noisy LiDAR point-cloud rubble (4/4 collision-free, 3.8×10⁻⁹ G<sub>scale</sub>-equivariance). Complementarily, Theorem 7 derives the closed-form Morse critical gain λ<sub>crit</sub> guaranteeing saddle escape and zero-bias pure-physics (λ→0) convergence.",
        img: "assets/media/fig_v3_nonconvex_esdf.webp?v=119",
        subImg: "assets/media/fig_v3_morse_lambda_crit.webp?v=119",
        vid: null,
      },
      p4: {
        tag: "THEOREM 9 & COROLLARIES 9.1–9.3 · UNIFIED REAL-GRAVITY WRENCH-CBF",
        title: "Real −9.81 m/s² gravity survival jumps 45.7% → 90.7% (Froude 11.1% → 94.4%)",
        kpis: ["Froude Drift ≤ 3.5×10⁻⁸", "Ground Tip-Over: 100% → 0%", "0.14 µs C++17 (7.1 MHz)"],
        desc: "One dimensionless Froude-invariant barrier H<sub>uni</sub>(s, u) ≥ 0 couples terrestrial 2D ZMP + CoM-crouch braking, aerial 90° vertical-slit ballistic pre-heave (4.3–4.6× less drop, 100% FPV &amp; QuadX2H), and marine 6-DoF Fossen added-mass (γ<sub>A</sub> = 2.2) Munk-torque cancellation with swept-hull upstream-lead lock-transit—lifting real-gravity 3-domain survival to <strong>90.7% (+45.0 pp pooled)</strong> across land, air, and water and <strong>94.4% (35/36, +86.1 pp)</strong> across 4.17×10⁹× Froude-scaled real gravity.",
        img: "assets/media/fig_v3_stage3_wrench_cbf.webp?v=119",
        subImg: "assets/media/fig_v3_gravity_flapping_plate.webp?v=119",
        vid: "assets/media/real_gravity_wrench_cbf.mp4?v=98",
        poster: "assets/media/real_gravity_wrench_cbf_poster.webp?v=98",
        vidCap: "<strong>Three-act real-gravity (−9.81 m/s²) paired comparison (frozen AnyClear without vs. with Theorem 9 Wrench-CBF):</strong> Act I Forklift 3t ZMP braking (100% → 0% tip-over); Act II 5-in FPV 90° vertical slit parabolic pre-heave (4.7× less drop); Act III BlueBoat 120 Fossen γ<sub>A</sub>=2.2 Munk cancellation &amp; upstream-lead transit (25% → 80%).",
        showScaleBtns: false,
      },
    };
    const tagEl = document.getElementById("v3PillarTag");
    const titleEl = document.getElementById("v3PillarTitle");
    const kpiEl = document.getElementById("v3PillarKpis");
    const descEl = document.getElementById("v3PillarDesc");
    const imgEl = document.getElementById("v3PillarImg");
    const subWrap = document.getElementById("v3PillarSubImgWrap");
    const subImg = document.getElementById("v3PillarSubImg");
    const scaleVidWrap = document.getElementById("v3ScaleVideoWrap");
    const scaleVid = document.getElementById("v3ScaleVideo");
    const scaleCapEl = document.getElementById("v3ScaleCap");
    const scaleActionsEl = document.getElementById("v3ScaleActions");
    const flapVidWrap = document.getElementById("v3FlappingVideoWrap");
    const flapVid = document.getElementById("v3FlappingVideo");
    const flapCapEl = document.getElementById("v3FlappingCap");
    const tryMicroBtn = document.getElementById("v3TryMicroBtn");
    const tryMegaBtn = document.getElementById("v3TryMegaBtn");
    if (tryMicroBtn) tryMicroBtn.addEventListener("click", () => { if (window.jumpToAnyClearDemo) window.jumpToAnyClearDemo("quad5_fpv", 0.1, 1); });
    if (tryMegaBtn) tryMegaBtn.addEventListener("click", () => { if (window.jumpToAnyClearDemo) window.jumpToAnyClearDemo("forklift_3t", 10, 0); });

    let curPillarKey = "p1";
    function renderPillar() {
      const p = PILLARS[curPillarKey];
      if (!p) return;
      const loc = (isZh() && I18N.ZH_PILLARS[curPillarKey]) ? I18N.ZH_PILLARS[curPillarKey] : p;
      if (tagEl) tagEl.innerHTML = loc.tag;
      if (titleEl) titleEl.innerHTML = loc.title;
      if (descEl) descEl.innerHTML = loc.desc;
      if (imgEl) imgEl.src = p.img;
      if (scaleVidWrap) {
        const showVid = !!p.vid;
        scaleVidWrap.style.display = showVid ? "block" : "none";
        if (scaleCapEl && (loc.vidCap || p.vidCap)) {
          scaleCapEl.innerHTML = loc.vidCap || p.vidCap;
        }
        if (scaleActionsEl) {
          scaleActionsEl.style.display = p.showScaleBtns ? "flex" : "none";
        }
        if (scaleVid) {
          if (showVid) {
            if (scaleVid.getAttribute("src") !== p.vid) {
              if (p.poster) scaleVid.setAttribute("poster", p.poster);
              scaleVid.setAttribute("src", p.vid);
              scaleVid.load();
            }
            scaleVid.play().catch(() => {});
          } else {
            scaleVid.pause();
          }
        }
      }
      if (flapVidWrap) {
        const showFlap = !!p.vidAlt;
        flapVidWrap.style.display = showFlap ? "block" : "none";
        if (flapCapEl && (loc.vidCapAlt || p.vidCapAlt)) {
          flapCapEl.innerHTML = loc.vidCapAlt || p.vidCapAlt;
        }
        if (flapVid) {
          if (showFlap) {
            if (flapVid.getAttribute("src") !== p.vidAlt) {
              if (p.posterAlt) flapVid.setAttribute("poster", p.posterAlt);
              flapVid.setAttribute("src", p.vidAlt);
              flapVid.load();
            }
            flapVid.play().catch(() => {});
          } else {
            flapVid.pause();
          }
        }
      }
      if (kpiEl) {
        kpiEl.innerHTML = loc.kpis
          .map((k, idx) => `<span class="unif-pill${idx === loc.kpis.length - 1 ? " hi" : ""}">${k}</span>`)
          .join("");
      }
      if (subWrap && subImg) {
        if (p.subImg) {
          subImg.src = p.subImg;
          subWrap.style.display = "block";
        } else {
          subWrap.style.display = "none";
        }
      }
    }

    v3Seg.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        curPillarKey = btn.dataset.pillar;
        v3Seg.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
        renderPillar();
      });
    });
    const toTheoryBtn = document.getElementById("v3ToTheoryBtn");
    if (toTheoryBtn) {
      const p2g = { p1: "pi", p2: "tree", p3: "esdf", p4: "wrench" };
      toTheoryBtn.addEventListener("click", () => {
        if (window.jumpToAnyClearTheory) window.jumpToAnyClearTheory(p2g[curPillarKey] || "pi", null);
      });
    }
    window.addEventListener("anyclear:langchange", renderPillar);
    renderPillar();
  }

  /* ---------- Single-Checkpoint Consolidation Table (#v4UnifiedBody) ---------- */
  const v4Body = document.getElementById("v4UnifiedBody");
  if (v4Body) {
    const V4_ROWS = [
      {
        en: "Models &amp; Total Parameters",
        zh: "部署权重数与总参数量",
        modEn: "Two-model · 1,904K (363K Π + 1.54M Tree)",
        modZh: "2 份权重 · 190.4 万（363K Pi + 1.54M Tree）",
        uniEn: "<strong>Single policy · 639,175</strong> (2.5 MB)",
        uniZh: "<strong>单一权重 · 639,175</strong>（2.5 MB）",
        delEn: "<strong>3.0× smaller</strong> · unified API",
        delZh: "<strong>体积压缩 3.0×</strong> · 统一接口",
      },
      {
        en: "Exact Group Equivariance",
        zh: "严格群等变精度",
        modEn: "(G<sub>scale</sub>×S<sub>K</sub>) ≤ 4.3×10⁻⁸ (no Z<sub>2</sub>)",
        modZh: "(G<sub>scale</sub>×S<sub>K</sub>) ≤ 4.3×10⁻⁸（无 Z<sub>2</sub>）",
        uniEn: "<strong>Z<sub>2</sub> = 0.0</strong> · triple ≤ 2.38×10⁻⁷",
        uniZh: "<strong>纯 Z<sub>2</sub> = 0.0</strong> · 三重 ≤ 2.38×10⁻⁷",
        delEn: "Bit-exact Reynolds Z<sub>2</sub>",
        delZh: "浮点严格零误差 Z<sub>2</sub>",
      },
      {
        en: "Suite A · 12 Real Cross-Domain URDFs (480 eps)",
        zh: "Suite A · 12 款真实跨域 URDF（480 局）",
        modEn: "97.7% (363K Π-MLP)",
        modZh: "97.7%（363K Π-MLP）",
        uniEn: "<strong style=\"color:#0071e3\">98.1%</strong> (471/480 · WAM-V 92.5%)",
        uniZh: "<strong style=\"color:#0071e3\">98.1%</strong>（471/480 · WAM-V 92.5%）",
        delEn: "<strong>+0.4 pp</strong> (WAM-V +7.5 / BlueBoat +5 pp)",
        delZh: "<strong>+0.4 pp</strong>（WAM-V +7.5 / BlueBoat +5）",
      },
      {
        en: "Suite B · 3 Unseen Novel URDFs ★ (120 eps)",
        zh: "Suite B · 3 款未见新拓扑 ★（120 局）",
        modEn: "100.0% (Pi) / 89.6% (Tree 3-nov.; 93.8% 5-URDF)",
        modZh: "100.0%（Pi）/ 89.6%（Tree 3新；93.8% 5-URDF）",
        uniEn: "<span class=\"tag-100\">100.0%</span> (120/120 · 0% col.)",
        uniZh: "<span class=\"tag-100\">100.0%</span>（120/120 · 0% 碰撞）",
        delEn: "<strong>+10.4 pp</strong> vs. Tree Novel-3",
        delZh: "较 Tree 新构型 <strong>+10.4 pp</strong>",
      },
      {
        en: "Suite C · 4.17×10⁹× Extreme Scale (160 eps)",
        zh: "Suite C · 4.17×10⁹ 倍极端质量尺度（160 局）",
        modEn: "99.4% (159/160)",
        modZh: "99.4%（159/160）",
        uniEn: "<span class=\"tag-100\">100.0%</span> (160/160 · 0% col.)",
        uniZh: "<span class=\"tag-100\">100.0%</span>（160/160 · 0% 碰撞）",
        delEn: "<strong>+1.2 pp</strong> (0.72 g → 3,000 t)",
        delZh: "<strong>+1.2 pp</strong>（0.72 g → 3,000 t）",
      },
      {
        en: "Suite D1 &amp; D2 · Unseen 5–14 DoF &amp; Triple-ZS (256 eps)",
        zh: "Suite D1 &amp; D2 · 未见 5–14 DoF 与三重零样本（256 局）",
        modEn: "100.0% / 100.0% (1.54M Tree)",
        modZh: "100.0% / 100.0%（1.54M Tree）",
        uniEn: "<span class=\"tag-100\">100.0%</span> / <span class=\"tag-100\">100.0%</span> (256/256)",
        uniZh: "<span class=\"tag-100\">100.0%</span> / <span class=\"tag-100\">100.0%</span>（256/256）",
        delEn: "0% collision · 2.4× smaller tree",
        delZh: "0% 碰撞 · 树模型缩小 2.4×",
      },
      {
        en: "12-Riser 3D Stairs S1–S4 · Priv. / Onboard ESDF (400 eps)",
        zh: "12 级三维楼梯 S1–S4 · 特权 / 机载 ESDF（400 局）",
        modEn: "100.0% / 97.5%",
        modZh: "100.0% / 97.5%",
        uniEn: "<span class=\"tag-100\">100.0%</span> / <span class=\"tag-100\">100.0%</span> (400/400)",
        uniZh: "<span class=\"tag-100\">100.0%</span> / <span class=\"tag-100\">100.0%</span>（400/400）",
        delEn: "<strong>+2.5 pp</strong> on ESDF stairs (0% col.)",
        delZh: "机载 ESDF <strong>+2.5 pp</strong>（0% 碰撞）",
      },
      {
        en: "4-Tier Bio-Flapping · 3-Tier / B2 6-DoF / 2,000 Hz BEMT",
        zh: "四档仿生扑翼 · 3 档 / B2 6-DoF / 2,000 Hz BEMT",
        modEn: "93.3% / 100% / 97.5%",
        modZh: "93.3% / 100% / 97.5%",
        uniEn: "<strong>96.7%</strong> / <span class=\"tag-100\">100%</span> / <strong>87.5%</strong> (4-tier 96.2%)",
        uniZh: "<strong>96.7%</strong> / <span class=\"tag-100\">100%</span> / <strong>87.5%</strong>（4 档 96.2%）",
        delEn: "<strong>+3.4 pp</strong> 3-tier · 2.2° roll err",
        delZh: "3 档 <strong>+3.4 pp</strong> · 滚转误 2.2°",
      },
      {
        en: "Zero-Priv. Onboard 3D ESDF · Real-12 / Novel-3",
        zh: "零特权机载 3D ESDF · Real-12 / Novel-3",
        modEn: "83.5% / 97.5%",
        modZh: "83.5% / 97.5%",
        uniEn: "<strong style=\"color:#0071e3\">90.4%</strong> / <strong>98.3%</strong> (2.72 ms NumPy)",
        uniZh: "<strong style=\"color:#0071e3\">90.4%</strong> / <strong>98.3%</strong>（2.72 ms 纯 NumPy）",
        delEn: "<strong>+6.9 pp</strong> Real-12 (WAM-V 37.5%→95%)",
        delZh: "Real-12 <strong>+6.9 pp</strong>（WAM-V 37.5%→95%）",
      },
      {
        en: "Zero-Priv. Onboard 3D ESDF · Non-Convex / 7–14 DoF",
        zh: "零特权机载 3D ESDF · 4 非凸场景 / 7–14 DoF",
        modEn: "99.4% / N/A",
        modZh: "99.4% / —",
        uniEn: "<span class=\"tag-100\">100.0%</span> (80/80) / <span class=\"tag-100\">100.0%</span> (32/32)",
        uniZh: "<span class=\"tag-100\">100.0%</span>（80/80）/ <span class=\"tag-100\">100.0%</span>（32/32）",
        delEn: "New zero-priv. high-DoF capability",
        delZh: "新增零特权高自由度机载能力",
      },
      {
        en: "Zero-Priv. 20-Cell Noise×Latency ESDF Matrix (4,000 eps)",
        zh: "零特权 20 格噪声×延迟 ESDF 压力矩阵（4,000 局）",
        modEn: "92.1% (86.5% @ 5 cm / 180 ms)",
        modZh: "92.1%（5 cm/180 ms: 86.5%）",
        uniEn: "<strong style=\"color:#0071e3\">96.7%</strong> (<strong>94.0%</strong> @ 5 cm / 180 ms)",
        uniZh: "<strong style=\"color:#0071e3\">96.7%</strong>（5 cm/180 ms: <strong>94.0%</strong>）",
        delEn: "<strong>+4.6 pp</strong> (3,866/4,000 vs. 3,683/4,000)",
        delZh: "<strong>+4.6 pp</strong>（3,866/4,000 vs. 3,683/4,000）",
      },
      {
        en: "Real-Gravity (−9.81 m/s²) Wrench-CBF · 7-Robot / Froude",
        zh: "真实重力（−9.81 m/s²）力矩安全滤器 · 7 构型 / Froude",
        modEn: "90.7% / 94.4% (0% tip-over)",
        modZh: "90.7% / 94.4%（0% 倾覆）",
        uniEn: "<strong>90.0%</strong> / <strong>94.4%</strong> (0% tip-over)",
        uniZh: "<strong>90.0%</strong> / <strong>94.4%</strong>（0% 倾覆）",
        delEn: "Land 0%→100% · FPV/Quad 95–100%",
        delZh: "陆地 0%→100% · 空中 95–100%",
      },
      {
        en: "Dependency-Free C++17 Latency",
        zh: "零依赖 C++17 单核延迟",
        modEn: "10.4 µs (363K Π-MLP)",
        modZh: "10.4 µs（363K Π-MLP）",
        uniEn: "<strong>173–536 µs</strong> ARM64 (Go2 252 µs)",
        uniZh: "<strong>173–536 µs</strong> ARM64（Go2 252 µs）",
        delEn: "1.9–5.8 kHz · parity ≤ 4.2×10⁻⁷",
        delZh: "1.9–5.8 kHz · 精度差 ≤ 4.2×10⁻⁷",
        sep: true,
      },
    ];
    function renderV4UnifiedTable() {
      const zh = isZh();
      v4Body.innerHTML = V4_ROWS.map((r) => `
        <tr class="${r.sep ? "sep" : ""}">
          <td>${zh ? r.zh : r.en}</td>
          <td>${zh ? r.modZh : r.modEn}</td>
          <td>${zh ? r.uniZh : r.uniEn}</td>
          <td style="font-size:13px;color:var(--ink2);">${zh ? r.delZh : r.delEn}</td>
        </tr>`).join("");
    }
    renderV4UnifiedTable();
    window.addEventListener("anyclear:langchange", renderV4UnifiedTable);
  }

  /* ---------- Formal Theoretical Derivations & Complete Proofs (#theory) ---------- */
  const THEORY = window.ANYCLEAR_THEORY;
  const thTabsEl = document.getElementById("theoryTabs");
  const thListEl = document.getElementById("theoryList");
  const thLedgerEl = document.getElementById("theoryLedgerBody");
  const thExpandBtn = document.getElementById("theoryExpandBtn");
  if (THEORY && thTabsEl && thListEl) {
    let activeGroup = "foundations";
    let allProofsOpen = false;
    const CHEV_SVG = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5L10.5 8L6 12.5"/></svg>`;

    function syncExpandBtn() {
      if (!thExpandBtn) return;
      const proofs = Array.from(thListEl.querySelectorAll("details.th-proof"));
      allProofsOpen = proofs.length > 0 && proofs.every((d) => d.open);
      thExpandBtn.textContent = allProofsOpen
        ? (isZh() ? I18N.ZH_UI.th_collapse : "Collapse all proofs")
        : (isZh() ? I18N.ZH_UI.th_expand : "Expand all proofs");
    }

    function renderTheoryTabs() {
      const zh = isZh();
      thTabsEl.innerHTML = THEORY.GROUPS.map((g) =>
        `<button class="${g.id === activeGroup ? "active" : ""}" data-tgroup="${g.id}" role="tab" aria-selected="${g.id === activeGroup}">${zh ? g.zh : g.en}</button>`
      ).join("");
      thTabsEl.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeGroup = btn.dataset.tgroup;
          allProofsOpen = false;
          renderTheoryTabs();
          renderTheoryCards(null);
        });
      });
    }

    function renderTheoryCards(focusId) {
      const zh = isZh();
      const items = activeGroup === "all"
        ? THEORY.ITEMS
        : THEORY.ITEMS.filter((it) => it.group === activeGroup);

      thListEl.innerHTML = items.map((it, idx) => {
        const shouldOpen = allProofsOpen || (focusId ? it.id === focusId : (idx === 0 && activeGroup !== "all"));
        const proofLabel = zh ? "证明" : "Proof";
        const verifyLabel = zh ? I18N.ZH_UI.th_verify_lbl : "Verification: ";
        return `
          <article class="th-card" id="th-card-${it.id}">
            <div class="th-card-head">
              <span class="th-badge">${zh ? it.badgeZh : it.badgeEn}</span>
              <h3 class="th-title">${zh ? it.titleZh : it.titleEn}</h3>
            </div>
            <div class="th-stmt">${zh ? it.statementZh : it.statementEn}</div>
            <details class="th-proof"${shouldOpen ? " open" : ""}>
              <summary>${CHEV_SVG}<span>${proofLabel}.</span></summary>
              <div class="th-proof-body">
                ${zh ? it.proofZh : it.proofEn}
                <span class="th-qed" aria-hidden="true">□</span>
              </div>
            </details>
            <div class="th-verify"><strong>${verifyLabel}</strong>${zh ? it.verifyZh : it.verifyEn}</div>
          </article>
        `;
      }).join("");

      thListEl.querySelectorAll("details.th-proof").forEach((d) => {
        d.addEventListener("toggle", syncExpandBtn);
      });
      syncExpandBtn();
    }

    function renderTheoryLedger() {
      if (!thLedgerEl) return;
      const zh = isZh();
      thLedgerEl.innerHTML = THEORY.SUMMARY_ROWS.map((r) => `
        <tr data-tgroup="${r.group}" data-tid="${r.id}">
          <td>${zh ? r.tagZh : r.tagEn}</td>
          <td>${zh ? r.mechZh : r.mechEn}</td>
          <td>${zh ? r.numZh : r.numEn}</td>
          <td>${zh ? r.gainZh : r.gainEn}</td>
        </tr>
      `).join("");
      thLedgerEl.querySelectorAll("tr").forEach((tr) => {
        tr.addEventListener("click", () => {
          jumpToAnyClearTheory(tr.dataset.tgroup, tr.dataset.tid);
        });
      });
    }

    function jumpToAnyClearTheory(groupId, itemId) {
      if (groupId) activeGroup = groupId;
      allProofsOpen = false;
      renderTheoryTabs();
      renderTheoryCards(itemId || null);
      const target = (itemId && document.getElementById(`th-card-${itemId}`)) || document.getElementById("theory");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.jumpToAnyClearTheory = jumpToAnyClearTheory;

    if (thExpandBtn) {
      thExpandBtn.addEventListener("click", () => {
        const nextOpen = !allProofsOpen;
        thListEl.querySelectorAll("details.th-proof").forEach((d) => { d.open = nextOpen; });
        syncExpandBtn();
      });
    }

    renderTheoryTabs();
    renderTheoryCards(null);
    renderTheoryLedger();
    window.addEventListener("anyclear:langchange", () => {
      renderTheoryTabs();
      renderTheoryCards(null);
      renderTheoryLedger();
    });
  }

  /* ---------- Published 14-Method SOTA Benchmark (#sota-bench) ---------- */
  const SOTA_D = window.ANYCLEAR_SOTA_PLANNERS;
  const sotaTabsEl = document.getElementById("sotaTabs");
  const sotaStageEl = document.getElementById("sotaStage");
  const sotaExpandBtn = document.getElementById("sotaExpandFigBtn");
  if (SOTA_D && sotaTabsEl && sotaStageEl) {
    let curSotaView = "stairs";
    const STAIRS_METHODS = [
      { key: "EGO-Planner",         en: "EGO-Planner",            zh: "EGO-Planner",             col: "#b2bac4" },
      { key: "PCT-Planner",         en: "PCT-Planner",            zh: "PCT-Planner",             col: "#7a98b5" },
      { key: "SCAN-Planner",        en: "SCAN / GCOPTER / SUPER", zh: "SCAN / GCOPTER / SUPER",  col: "#f0941a" },
      { key: "ABS (RSS 2024)",      en: "ABS (RSS '24)",          zh: "ABS (RSS '24)",           col: "#3d9a8b" },
      { key: "WB Smooth-SAT iLQR",  en: "WB Smooth-SAT iLQR",     zh: "全身梯度 Smooth-SAT iLQR", col: "#9c5a82" },
      { key: "BoT-BPTT",            en: "BoT-BPTT (CoRL '24)",    zh: "BoT-BPTT (CoRL '24)",     col: "#2e9e5b" },
      { key: "C-Space BIT*",        en: "C-Space BIT* (97 ms)",   zh: "C-Space BIT* (离线 97 ms)", col: "#6e7784" },
      { key: "AnyClear v3.0-Pi",    en: "AnyClear (Ours)",        zh: "AnyClear (Ours)",         col: "#0071e3", ours: true },
    ];
    const MATRIX_METHODS = [
      { key: "PCT-Planner",           en: "PCT",          zh: "PCT" },
      { key: "SCAN-Planner",          en: "SCAN",         zh: "SCAN" },
      { key: "GCOPTER (SE3-MINCO)",   en: "GCOPTER",      zh: "GCOPTER" },
      { key: "SUPER (Sci.Rob. 2025)", en: "SUPER",        zh: "SUPER" },
      { key: "ABS (RSS 2024)",        en: "ABS",          zh: "ABS" },
      { key: "WB Smooth-SAT iLQR",    en: "WB iLQR",      zh: "WB iLQR" },
      { key: "C-Space BIT*",          en: "BIT*",         zh: "BIT*" },
      { key: "BoT-BPTT",              en: "BoT-BPTT",     zh: "BoT-BPTT" },
      { key: "AnyClear v3.0-Pi",      en: "AnyClear",     zh: "AnyClear", ours: true },
    ];
    const ROBOT_LABELS = {
      scout_mini:   ["Scout Mini",      "Scout Mini 轮车"],
      go2:          ["Unitree Go2",     "宇树 Go2 四足"],
      go2w:         ["Unitree Go2W",    "宇树 Go2W 轮足"],
      tron1:        ["LimX TRON 1",     "逐际 TRON 1 双足"],
      g1:           ["Unitree G1",      "宇树 G1 人形"],
      realman:      ["RealMan Dual-Arm","RealMan 双臂"],
      quad5_fpv:    ["5-in FPV Quad",   "5 寸穿越机"],
      quadx2h:      ["QuadX2H Morph",   "QuadX2H 折叠机"],
      amphibious:   ["Amphibious UAV",  "两栖倾转旋翼"],
      blueboat:     ["BlueBoat 120",    "BlueBoat 120 艇"],
      wamv16:       ["WAM-V 16 USV",    "WAM-V 16 无人艇"],
      bluerov2:     ["BlueROV2 Heavy",  "BlueROV2 潜器"],
      forklift_3t:  ["Forklift 3t ★",   "3 吨叉车 ★"],
      hexapod_6leg: ["Hexapod 6-Leg ★", "六足机器人 ★"],
      snake_3seg:   ["Snake 3-Seg ★",   "三节蛇形履带 ★"],
    };

    function openSotaFigLightbox() {
      if (!figLightbox || !figLightboxImg) return;
      figLightboxImg.src = "assets/media/fig_sota_planners_comparison.webp?v=119";
      if (figLightboxTitle) {
        figLightboxTitle.textContent = isZh()
          ? "顶刊三联对比图 · 12 控制器统一协议全范式实测（11,520 局 200 Hz MuJoCo）"
          : "Head-to-Head 200 Hz RK4 MuJoCo Benchmark: 14 Methods Across Spatial Planners, Gradient MPC, Global C-Space, Safe-RL & Body Transformers";
      }
      figLightbox.showModal();
    }
    if (sotaExpandBtn) sotaExpandBtn.addEventListener("click", openSotaFigLightbox);

    function cellClass(v) {
      if (v >= 80) return "c-hi";
      if (v >= 35) return "c-mid";
      if (v > 0) return "c-lo";
      return "c-zero";
    }

    function renderSotaView() {
      const zh = isZh();
      const s1_12 = SOTA_D.suite1_real12;
      const s1_n3 = SOTA_D.suite1_novel3;
      const s2 = SOTA_D.suite2_stairs_pavilion;
      const s3 = SOTA_D.suite3_extreme_scale_4e9x;
      const lat = SOTA_D.isolated_cpu_latency;
      const leg = SOTA_D.legacy_baselines;

      if (curSotaView === "stairs") {
        const regDefs = [
          {
            id: "S1_wide_tall",
            tEn: "S1 · 12-Riser Stairs + Wide/Tall Gates",
            tZh: "S1 · 12 级楼梯 + 常规宽/高门",
            bEn: "Rigid-Feasible Home Turf",
            bZh: "刚体可达主场",
            morph: false,
          },
          {
            id: "S2_narrow_yaw",
            tEn: "S2 · 12-Riser Stairs + Narrow Yaw Doorway",
            tZh: "S2 · 12 级楼梯 + 偏航对齐窄门",
            bEn: "SCAN / SUPER / ABS Edge",
            bZh: "窄门偏航与安全 RL 试金石",
            morph: false,
          },
          {
            id: "S3_low_overhang",
            tEn: "S3 · 12-Riser Stairs + Low Overhanging Lintel",
            tZh: "S3 · 12 级楼梯 + 桥顶低悬垂门楣",
            bEn: "Active Crouch / Bow Required",
            bZh: "需主动下蹲 / 弯腰形变",
            morph: true,
          },
          {
            id: "S4_coupled_splay",
            tEn: "S4 · 12-Riser Stairs + Coupled Crouch → Pinch",
            tZh: "S4 · 12 级楼梯 + 矮门下蹲接窄口回正",
            bEn: "Splay-Recovery Coupled",
            bZh: "外展冲突连续协同",
            morph: true,
          },
        ];

        const cardsHtml = regDefs.map((rg) => {
          const rows = STAIRS_METHODS.map((p) => {
            const val = s2[p.key].by_regime[rg.id].success_pct;
            return `
              <div class="sb-row${p.ours ? " ours" : ""}">
                <span class="sb-row-name">${zh ? p.zh : p.en}</span>
                <div class="sb-bar-track"><div class="sb-bar-fill" style="width:${val}%;background:${p.col};"></div></div>
                <span class="sb-row-val">${val.toFixed(0)}%</span>
              </div>`;
          }).join("");
          return `
            <div class="sb-reg-card${rg.morph ? " morph-req" : ""}">
              <div class="sb-reg-top">
                <span class="sb-reg-title">${zh ? rg.tZh : rg.tEn}</span>
                <span class="sb-reg-badge">${zh ? rg.bZh : rg.bEn}</span>
              </div>
              ${rows}
            </div>`;
        }).join("");

        sotaStageEl.innerHTML = `
          <div class="sb-subhead">
            <h3>${zh ? "Suite 2 · 12 级三维阶梯与悬垂门框主场评测（5 款足式/轮足本体 × 11 种方法，共 2,200 局）" : "Suite 2 · 12-Riser 3D Stairs + Overhanging Gate Pavilion (5 Legged Robots × 11 Methods, 2,200 eps)"}</h3>
            <p>${zh ? "Go2 · Go2W · TRON 1 · Unitree G1 · 6-Leg Hexapod（每工况 10 局成对同源随机种子）" : "Go2 · Go2W · TRON 1 · Unitree G1 · Hexapod (10 paired CRN episodes / robot / regime)"}</p>
          </div>
          <div class="sb-reg-grid">${cardsHtml}</div>
          <div class="sb-s2-note">
            ${zh
              ? "<strong>全范式无稻草人校验：</strong>常规宽门 S1 全员 11 种方法 <strong>100.0%</strong>；窄门 S2 上 ABS（88%）与 SCAN/GCOPTER/SUPER（100%）充分展现主场优势；进入低悬垂 S3 与耦合外展 S4 后，全部刚体规划器与刚体足式 ABS 归零（<strong>0.0%</strong>），离线全局 <strong>C-Space BIT*</strong> 给出 <strong>100.0%</strong> 几何上界（单次耗时 97.1 ms），在线全身梯度 <strong>iLQR</strong> 达 <strong>70.0%</strong>（68.6 ms），<strong>BoT-BPTT</strong> 达 <strong>81.0%</strong>（0.93 ms），而零样本 <strong>AnyClear</strong> 以 <strong>0.136 ms</strong> 达成 <strong>100.0% / 100.0%</strong>（综合 100.0%，200/200）。"
              : "<strong>Zero-strawman paradigm verification:</strong> All 11 active methods score <strong>100.0%</strong> on wide stair gates (S1); ABS (88%) and SCAN/GCOPTER/SUPER (100%) excel on S2 narrow yaw doorways. Once S3/S4 overhangs require active articulation, all rigid planners and ABS hit <strong>0.0%</strong>; offline <strong>C-Space BIT*</strong> confirms <strong>100.0%</strong> geometric reachability (97.1 ms), online <strong>WB Smooth-SAT iLQR</strong> reaches <strong>70.0%</strong> (68.6 ms), <strong>BoT-BPTT</strong> reaches <strong>81.0%</strong> (0.93 ms), and zero-shot <strong>AnyClear</strong> attains <strong>100.0% / 100.0%</strong> (100.0% pooled, 200/200) in <strong>0.136 ms</strong>."}
          </div>`;
      } else if (curSotaView === "master") {
        const masterRows = [
          { name: "PPO (3M MLP)", repEn: "Model-Free MLP RL", repZh: "无模型 MLP 强化学习", r12: leg.ppo_3m.success_pct, n3: null, st: null, sc: null, ms: leg.ppo_3m.p50_ms, mEn: "No", mZh: "否", mCls: "no" },
          { name: "EGO-Planner (RA-L '21)", repEn: "3D Isotropic Sphere B-Spline", repZh: "3D 各向同性球 B 样条", r12: s1_12["EGO-Planner"].success_pct, n3: s1_n3["EGO-Planner"].success_pct, st: s2["EGO-Planner"].success_pct, sc: s3["EGO-Planner"].success_pct, ms: lat["EGO-Planner"].p50_ms, mEn: "No", mZh: "否", mCls: "no" },
          { name: "PCT-Planner (T-MECH '24)", repEn: "Point-Cloud Tomogram + A*", repZh: "多层点云断层图 A*", r12: s1_12["PCT-Planner"].success_pct, n3: s1_n3["PCT-Planner"].success_pct, st: s2["PCT-Planner"].success_pct, sc: s3["PCT-Planner"].success_pct, ms: lat["PCT-Planner"].p50_ms, mEn: "No", mZh: "否", mCls: "no" },
          { name: "SCAN-Planner (2026)", repEn: "Yaw Twin-Cylinder B-Spline", repZh: "偏航双圆柱 + Z 抑制 B 样条", r12: s1_12["SCAN-Planner"].success_pct, n3: s1_n3["SCAN-Planner"].success_pct, st: s2["SCAN-Planner"].success_pct, sc: s3["SCAN-Planner"].success_pct, ms: lat["SCAN-Planner"].p50_ms, mEn: "No", mZh: "否", mCls: "no" },
          { name: "GCOPTER (T-RO '22)", repEn: "SE(3) Rigid 8-Corner MINCO", repZh: "SE(3) 刚体多面体 MINCO", r12: s1_12["GCOPTER (SE3-MINCO)"].success_pct, n3: s1_n3["GCOPTER (SE3-MINCO)"].success_pct, st: s2["GCOPTER (SE3-MINCO)"].success_pct, sc: s3["GCOPTER (SE3-MINCO)"].success_pct, ms: lat["GCOPTER (SE3-MINCO)"].p50_ms, mEn: "No", mZh: "否", mCls: "no" },
          { name: "SUPER (Sci.Rob. '25)", repEn: "Dual-Traj. Known-Free Backup", repZh: "已知自由空间双轨迹安全备份", r12: s1_12["SUPER (Sci.Rob. 2025)"].success_pct, n3: s1_n3["SUPER (Sci.Rob. 2025)"].success_pct, st: s2["SUPER (Sci.Rob. 2025)"].success_pct, sc: s3["SUPER (Sci.Rob. 2025)"].success_pct, ms: lat["SUPER (Sci.Rob. 2025)"].p50_ms, mEn: "No (T3 100%)", mZh: "刚体 (致盲满防)", mCls: "warn" },
          { name: "BoT-PPO (CoRL '24)", repEn: "Graph-Masked Tree Transformer RL", repZh: "图掩码运动树 Transformer + PPO", r12: s1_12["BoT-PPO"].success_pct, n3: s1_n3["BoT-PPO"].success_pct, st: s2["BoT-PPO"].success_pct, sc: s3["BoT-PPO"].success_pct, ms: lat["BoT-PPO"].p50_ms, mEn: "Yes (RL)", mZh: "是 (RL)", mCls: "warn" },
          { name: "ABS (RSS '24)", repEn: "Agile/Recov. RL + HJ Reach-Avoid", repZh: "敏捷/恢复双策略 + HJ 可达值滤器", r12: s1_12["ABS (RSS 2024)"].success_pct, n3: s1_n3["ABS (RSS 2024)"].success_pct, st: s2["ABS (RSS 2024)"].success_pct, sc: s3["ABS (RSS 2024)"].success_pct, ms: lat["ABS (RSS 2024)"].p50_ms, mEn: "No (Legged)", mZh: "刚体足式", mCls: "warn" },
          { name: "C-Space BIT* (IJRR '20)", repEn: "Global SE(3)×[0,1]^Nq Sampling", repZh: "全构型空间批量启发树搜索", r12: s1_12["C-Space BIT*"].success_pct, n3: s1_n3["C-Space BIT*"].success_pct, st: s2["C-Space BIT*"].success_pct, sc: s3["C-Space BIT*"].success_pct, ms: lat["C-Space BIT*"].p50_ms, mEn: "Yes (Offline)", mZh: "离线几何上界", mCls: "warn" },
          { name: "1-Step CBF-QP (TAC '17)", repEn: "Myopic Analytic Safety Filter", repZh: "单步安全障碍 QP", r12: leg.cbf_1step.success_pct, n3: null, st: null, sc: null, ms: leg.cbf_1step.p50_ms, mEn: "1-step", mZh: "单步", mCls: "warn" },
          { name: "WB Smooth-SAT iLQR", repEn: "Online Gradient Morph NMPC", repZh: "在线全身可微梯度 NMPC", r12: s1_12["WB Smooth-SAT iLQR"].success_pct, n3: s1_n3["WB Smooth-SAT iLQR"].success_pct, st: s2["WB Smooth-SAT iLQR"].success_pct, sc: s3["WB Smooth-SAT iLQR"].success_pct, ms: lat["WB Smooth-SAT iLQR"].p50_ms, mEn: "Yes (69 ms)", mZh: "是 (在线局部)", mCls: "warn" },
          { name: "Whole-Body MPPI (K=48)", repEn: "Zero-Order Sampling MPC", repZh: "多连杆零阶采样轨迹优化", r12: leg.mppi.success_pct, n3: null, st: null, sc: null, ms: leg.mppi.p50_ms, mEn: "Yes (22 ms)", mZh: "是 (22 ms)", mCls: "warn" },
          { name: "BoT-BPTT (CoRL '24)", repEn: "Graph Transformer + BPTT (No Π)", repZh: "图注意力 Transformer + BPTT (无 Π)", r12: s1_12["BoT-BPTT"].success_pct, n3: s1_n3["BoT-BPTT"].success_pct, st: s2["BoT-BPTT"].success_pct, sc: s3["BoT-BPTT"].success_pct, ms: lat["BoT-BPTT"].p50_ms, mEn: "Yes (No Π)", mZh: "是 (无 Π 相似)", mCls: "warn" },
          { name: "AnyClear (363K Π-MLP)", nameZh: "AnyClear（363K Π-MLP）", repEn: "URDF Π-Diff. Physics + Homotopy", repZh: "URDF Π-相似可微物理 + 莫尔斯同伦", r12: s1_12["AnyClear v3.0-Pi"].success_pct, n3: s1_n3["AnyClear v3.0-Pi"].success_pct, st: s2["AnyClear v3.0-Pi"].success_pct, sc: s3["AnyClear v3.0-Pi"].success_pct, ms: lat["AnyClear v3.0-Pi"].p50_ms, mEn: "Zero-Shot (10.4 µs C++)", mZh: "零样本 (10.4 µs C++)", mCls: "blue", ours: true },
          { name: "AnyClear-Unified (639K)", nameZh: "AnyClear-Unified（639K 单权重）", repEn: "(<i>G</i><sub>scale</sub>×<i>S</i><sub><i>K</i></sub>×<i>Z</i><sub>2</sub>) Unified Tree + Jac.", repZh: "单权重三重等变树 + 雅可比协同投影", r12: 98.1, n3: 100.0, st: 100.0, sc: 100.0, ms: 1.03, msText: "1.03 (0.25 C++)", mEn: "Zero-Shot + 14-DoF", mZh: "零样本 + 14-DoF", mCls: "blue", ours: true, cont: true },
        ];
        const fmtP = (v) => (v === null ? "—" : `${v.toFixed(1)}%`);
        const fmtMs = (r) => (r.msText ? r.msText : (r.ours || r.ms < 1.0 ? `${r.ms.toFixed(3)} ms` : `${r.ms.toFixed(2)} ms`));
        const tbody = masterRows.map((r) => `
          <tr class="${r.ours ? (r.cont ? "ours-row" : "ours-row sep-row") : ""}">
            <td>${zh && r.nameZh ? r.nameZh : r.name}</td>
            <td>${zh ? r.repZh : r.repEn}</td>
            <td class="num hi">${fmtP(r.r12)}</td>
            <td class="num hi">${fmtP(r.n3)}</td>
            <td class="num hi">${fmtP(r.st)}</td>
            <td class="num hi">${fmtP(r.sc)}</td>
            <td class="num hi">${fmtMs(r)}</td>
            <td><span class="sb-tag ${r.mCls}">${zh ? r.mZh : r.mEn}</span></td>
          </tr>`).join("");

        sotaStageEl.innerHTML = `
          <div class="sb-subhead">
            <h3>${zh ? "12 控制器统一协议跨范式对比总表（200 Hz RK4 MuJoCo 11,520 局成对实测）" : "Unified-Protocol 12-Controller Comparison (200 Hz RK4 MuJoCo, 11,520 Paired Episodes)"}</h3>
            <p>${zh ? "单核 CPU 耗时于 1 颗空闲核心独立预热测得（零多进程竞争）" : "Single-thread CPU latency benchmarked on 1 isolated idle core (zero contention)"}</p>
          </div>
          <div class="sb-table-wrap">
            <table class="sb-table">
              <thead>
                <tr>
                  <th>${zh ? "方法" : "Method"}</th>
                  <th>${zh ? "核心表示 / 控制范式" : "Core Representation"}</th>
                  <th class="num">${zh ? "12 款真实 URDF" : "12 Real URDFs"}</th>
                  <th class="num">${zh ? "3 款未见构型" : "3 Novel URDFs"}</th>
                  <th class="num">${zh ? "12 级楼梯门框" : "12-Riser Stairs"}</th>
                  <th class="num">${zh ? "4.17×10⁹ 倍尺度" : "4.17×10⁹× Scale"}</th>
                  <th class="num">${zh ? "单核 CPU p50" : "CPU p50"}</th>
                  <th>${zh ? "主动形变感知" : "Morph-Aware"}</th>
                </tr>
              </thead>
              <tbody>${tbody}</tbody>
            </table>
          </div>`;
      } else if (curSotaView === "robots") {
        const keys12 = Object.keys(s1_12["AnyClear v3.0-Pi"].per_robot);
        const keys3 = Object.keys(s1_n3["AnyClear v3.0-Pi"].per_robot);
        const allKeys = keys12.concat(keys3);
        const rowsHtml = allKeys.map((rk, idx) => {
          const isNov = idx >= keys12.length;
          const src = isNov ? s1_n3 : s1_12;
          const lbl = ROBOT_LABELS[rk] ? (zh ? ROBOT_LABELS[rk][1] : ROBOT_LABELS[rk][0]) : rk;
          const tds = MATRIX_METHODS.map((p) => {
            const v = src[p.key].per_robot[rk].success_pct;
            return `<td class="num"><span class="sb-cell ${cellClass(v)}">${v.toFixed(1)}%</span></td>`;
          }).join("");
          return `<tr class="${idx === keys12.length ? "sep-row" : ""}"><td>${lbl}</td>${tds}</tr>`;
        }).join("");

        sotaStageEl.innerHTML = `
          <div class="sb-subhead">
            <h3>${zh ? "15 款异构 URDF 逐本体成对通关率矩阵（每本体 40 局 · T0–T3 均分）" : "Per-Embodiment Paired Completion Matrix Across All 15 URDFs (40 eps / robot, T0–T3)"}</h3>
            <p>${zh ? "★ 为训练期完全未见的零样本新拓扑；全面展示刚体规划（PCT/SCAN/GCOPTER/SUPER）、足式安全 RL（ABS）、在线梯度 MPC（iLQR）、离线全局搜索（BIT*）与图注意力 Transformer（BoT-BPTT）的逐构型短板" : "★ Unseen zero-shot topologies; compares rigid planners (PCT/SCAN/GCOPTER/SUPER), legged safe-RL (ABS), online gradient MPC (WB iLQR), offline global C-space (BIT*), and graph-masked BoT-BPTT across every robot"}</p>
          </div>
          <div class="sb-table-wrap">
            <table class="sb-table">
              <thead>
                <tr>
                  <th>${zh ? "URDF 机器人本体" : "URDF Embodiment"}</th>
                  ${MATRIX_METHODS.map((p) => `<th class="num">${zh ? p.zh : p.en}</th>`).join("")}
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>`;
      } else {
        sotaStageEl.innerHTML = `
          <div class="sb-fig-box" id="sotaFigBox" title="${zh ? "点击高清放大查看" : "Click to inspect full resolution"}">
            <img src="assets/media/fig_sota_planners_comparison.webp?v=119" alt="12-Controller Unified-Protocol Benchmark vs AnyClear" />
          </div>
          <p class="sb-fig-cap">
            ${zh
              ? "<strong>顶刊三联对比图（12 控制器 · 11,520 局 200 Hz RK4 MuJoCo 成对实测）。</strong>（A）12 级楼梯门框 4 级渐进主场对比：S1 宽门全员 100%，S3 低悬垂与 S4 耦合外展离线 C-Space BIT* 给出 100% 几何上界（97.1 ms）而 AnyClear 以 0.136 ms 达 100% / 100%；（B）全部 12 种统一协议控制器准确率—单核耗时帕累托前沿（对数坐标）；（C）11 种实测方法 5,280 局结构化失效归因拆解。"
              : "<strong>Three-panel publication comparison (12 controllers · 11,520 paired 200 Hz RK4 MuJoCo episodes).</strong> (A) 12-riser stairs 12-riser stairs breakdown across 8 representative paradigms (S1–S4); (B) Accuracy vs. isolated single-thread CPU latency Pareto frontier across all 14 methods; (C) Structural failure-mode attribution across 480 paired 12-URDF episodes per method (5,280 episodes total)."}
          </p>`;
        const fbox = document.getElementById("sotaFigBox");
        if (fbox) fbox.addEventListener("click", openSotaFigLightbox);
      }
    }

    sotaTabsEl.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        curSotaView = btn.dataset.sview;
        sotaTabsEl.querySelectorAll("button").forEach((b) => {
          const on = b === btn;
          b.classList.toggle("active", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
        });
        renderSotaView();
      });
    });

    renderSotaView();
    window.addEventListener("anyclear:langchange", renderSotaView);
  }

  /* ==========================================================================
     10c. ZERO-PRIVILEGE ONBOARD LIDAR / DEPTH -> INCREMENTAL 3D ESDF (#onboard-esdf)
     ========================================================================== */
  const P1 = window.ANYCLEAR_P1_ONBOARD;
  const p1TabsEl = document.getElementById("p1Tabs");
  const p1StageEl = document.getElementById("p1Stage");
  const p1ExpandBtn = document.getElementById("p1ExpandFigBtn");

  if (P1 && p1TabsEl && p1StageEl) {
    let curP1View = "video";
    let curMatModel = "v4"; // Toggle between 639K Unified (96.7%) and 363K Π-MLP (92.1%)
    const V4_STRESS_GRID = [
      { noise_cm: 0.0, cells: [{ urdf5: 99, stairs5: 100, combined: 99.5 }, { urdf5: 98, stairs5: 100, combined: 99.0 }, { urdf5: 97, stairs5: 100, combined: 98.5 }, { urdf5: 93, stairs5: 100, combined: 96.5 }] },
      { noise_cm: 1.0, cells: [{ urdf5: 98, stairs5: 100, combined: 99.0 }, { urdf5: 98, stairs5: 100, combined: 99.0 }, { urdf5: 94, stairs5: 100, combined: 97.0 }, { urdf5: 94, stairs5: 100, combined: 97.0 }] },
      { noise_cm: 2.0, cells: [{ urdf5: 98, stairs5: 100, combined: 99.0 }, { urdf5: 96, stairs5:  99, combined: 97.5 }, { urdf5: 96, stairs5: 100, combined: 98.0 }, { urdf5: 92, stairs5: 100, combined: 96.0 }] },
      { noise_cm: 3.5, cells: [{ urdf5: 90, stairs5: 100, combined: 95.0 }, { urdf5: 95, stairs5: 100, combined: 97.5 }, { urdf5: 94, stairs5: 100, combined: 97.0 }, { urdf5: 92, stairs5: 100, combined: 96.0 }] },
      { noise_cm: 5.0, cells: [{ urdf5: 86, stairs5:  98, combined: 92.0 }, { urdf5: 87, stairs5: 100, combined: 93.5 }, { urdf5: 86, stairs5:  98, combined: 92.0 }, { urdf5: 88, stairs5: 100, combined: 94.0 }] },
    ];

    function openP1Lightbox() {
      const dlg = document.getElementById("figLightbox");
      const img = document.getElementById("figLightboxImg");
      const ttl = document.getElementById("figLightboxTitle");
      if (!dlg || !img) return;
      const zh = isZh();
      img.src = "assets/media/fig_p1_onboard_esdf.webp?v=119";
      if (ttl) {
        ttl.textContent = zh
          ? "传感器模态无关零特权机载三维感知（双目 RGB-D / LiDAR / 声呐）→ 在线三维 ESDF 闭环实测（4,960（Pi）/ 4,612（统一）局 · 零重训）"
          : "Sensor-Agnostic Zero-Privilege Onboard 3D Sensing (RGB-D / LiDAR / Sonar) → Incremental 3D ESDF (5,760 Episodes; Zero Retraining)";
      }
      dlg.showModal();
    }
    if (p1ExpandBtn) p1ExpandBtn.addEventListener("click", openP1Lightbox);

    function p1CellClass(v) {
      if (v >= 94.0) return "c-hi";
      if (v >= 80.0) return "c-mid";
      return "c-lo";
    }

    function renderP1View() {
      const zh = isZh();
      if (curP1View === "video") {
        p1StageEl.innerHTML = `
          <div class="p1-vid-box">
            <video src="assets/media/onboard_esdf_closedloop.mp4?v=105" poster="assets/media/onboard_esdf_closedloop_poster.webp?v=105" autoplay muted loop playsinline controls preload="metadata"></video>
          </div>
          <p class="sb-fig-cap">
            ${zh
              ? "<strong>传感器模态无关双幕零特权闭环实况（200 Hz RK4 MuJoCo 真实物理 · 零重训）：</strong>第一幕为宇树 G1 人形机器人凭借机载三维激光雷达 / RGB-D 沿 12 级楼梯（S4 耦合低悬垂→窄门）自主伏身并回正；第二幕为轻量化 5 寸穿越机仅凭机载双目深度相机（无需激光雷达）通过在线 YZ-PCA 倾角锁定（实测 −89.2° 对标真值 90°）侧滚切入垂直狭缝。右侧实时同步显示第一视角带噪深度图（1.5 cm 噪声 + 3% 丢点 + 1% 椒盐离群点 + 60 ms 延迟）及统一在线三维 ESDF 剖面与定理 6 保守球包络。"
              : "<strong>Sensor-agnostic two-act zero-privilege closed-loop rollout (200 Hz RK4 MuJoCo · zero retraining):</strong> Act I shows Unitree G1 ascending the 12-riser S4 stairs (coupled low lintel → narrow pinch) using onboard 3D LiDAR / RGB-D; Act II shows the lightweight 5-in FPV banking cleanly through a 90° vertical knife-edge slit using only an onboard stereo depth camera (no LiDAR) via online YZ-PCA (−89.2° estimated tilt). Right panels stream the live 1st-person noisy depth image (σ = 1.5 cm, 3% dropout, 1% speckle, 60 ms FIFO latency) and unified incremental 3D ESDF slice with Theorem 6 conservative sphere cover."}
          </p>`;
      } else if (curP1View === "matrix") {
        const dropMap = { 0: "0%", 1: "2%", 2: "3%", 3.5: "5%", 5: "8%" };
        const outMap = { 0: "0%", 1: "0.5%", 2: "1%", 3.5: "2%", 5: "3%" };
        const activeGrid = curMatModel === "v4" ? V4_STRESS_GRID : P1.stress_grid;
        const rowsHtml = activeGrid.map((row) => {
          const n = row.noise_cm;
          const isRealBand = n >= 1.0 && n <= 2.0;
          const tds = row.cells.map((c) => `
            <td class="num">
              <span class="sb-cell ${p1CellClass(c.combined)}">${c.combined.toFixed(1)}%</span>
              <div style="font:400 10.5px/1.2 var(--mono);color:var(--ink2);margin-top:3px;">${c.urdf5.toFixed(0)} / ${c.stairs5.toFixed(0)}%</div>
            </td>`).join("");
          return `
            <tr class="${isRealBand ? "ours-row" : ""}">
              <td><strong>σ = ${n.toFixed(1)} cm</strong> <span class="sb-tag ${isRealBand ? "blue" : ""}">${dropMap[n]} ${zh ? "丢点" : "drop"} · ${outMap[n]} ${zh ? "离群" : "outlier"}</span></td>
              ${tds}
            </tr>`;
        }).join("");

        p1StageEl.innerHTML = `
          <div class="sb-subhead" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px;">
            <div>
              <h3>${zh ? "20 格噪声 × 感知延迟闭环压力矩阵（每格 200 局 · 合计 4,000 局 200 Hz MuJoCo）" : "20-Cell Sensor Noise × Pipeline Latency Stress Matrix (200 eps / cell · 4,000 MuJoCo Episodes)"}</h3>
              <p>${zh ? "主数值为综合通关率（5 跨域构型 + 5 楼梯构型），下方小字依次为 5 跨域 URDF / 5 楼梯平台分项；蓝色底纹为 D455 / Mid-360 典型噪声带" : "Bold values show pooled completion across 5 cross-domain URDFs + 5 stairs platforms (sub-labels: URDF-5 / Stairs-5); blue highlight marks the D455 / Mid-360 band"}</p>
            </div>
            <div class="seg" id="p1MatToggle" role="tablist">
              <button class="${curMatModel === "v4" ? "active" : ""}" data-m="v4">${zh ? "639K 统一模型（96.7%）" : "639K Unified (96.7%)"}</button>
              <button class="${curMatModel === "v3" ? "active" : ""}" data-m="v3">${zh ? "363K Π-MLP（92.1%）" : "363K Π-MLP (92.1%)"}</button>
            </div>
          </div>
          <div class="sb-table-wrap">
            <table class="sb-table">
              <thead>
                <tr>
                  <th>${zh ? "测距噪声 σd · 丢点率 · 离群率" : "Range Noise σd · Dropout · Outlier"}</th>
                  <th class="num">${zh ? "0 ms（同步）" : "0 ms (Sync)"}</th>
                  <th class="num">${zh ? "60 ms（1 帧延迟）" : "60 ms (1-tick)"}</th>
                  <th class="num">${zh ? "120 ms（2 帧延迟）" : "120 ms (2-tick)"}</th>
                  <th class="num">${zh ? "180 ms（3 帧延迟）" : "180 ms (3-tick)"}</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
          <div class="sb-s2-note">
            ${zh
              ? "<strong>跨范式鲁棒对照：</strong>单权重 <strong>AnyClear-Unified（639K）</strong> 在全部 4,000 局汇总达 <strong>96.7%（3,866/4,000）</strong>（较 363K Π-MLP 92.1% / 3,683/4,000 提升 <strong>+4.6 pp</strong>）；即便在 <strong>5.0 cm 强噪 + 8% 丢点 + 3% 离群 + 180 ms 延迟</strong> 的极端工况仍稳守 <strong>94.0%</strong>（363K 为 86.5%，大幅领先特权基线 BoT-BPTT 56.0% 与 SUPER 52.3%）。"
              : "<strong>Cross-paradigm robustness reference:</strong> Unified <strong>AnyClear-Unified (639K)</strong> achieves <strong>96.7% (3,866/4,000)</strong> pooled across all 4,000 episodes (<strong>+4.6 pp vs. 363K Π-MLP 92.1%, 3,683/4,000</strong>), holding <strong>94.0%</strong> even at <strong>σ = 5.0 cm + 8% dropout + 3% outliers + 180 ms delay</strong> (vs. 86.5% 363K Π-MLP, and far above privileged BoT-BPTT 56.0% &amp; SUPER 52.3%)."}
          </div>`;
        const matTog = document.getElementById("p1MatToggle");
        if (matTog) {
          matTog.querySelectorAll("button").forEach((b) => {
            b.addEventListener("click", () => {
              curMatModel = b.dataset.m;
              renderP1View();
            });
          });
        }
      } else {
        p1StageEl.innerHTML = `
          <div class="sb-fig-box" id="p1FigBox" title="${zh ? "点击高清放大查看" : "Click to inspect full resolution"}">
            <img src="assets/media/fig_p1_onboard_esdf.webp?v=119" alt="Sensor-Agnostic Zero-Privilege Onboard 3D Sensing + Incremental 3D ESDF Evaluation" />
          </div>
          <p class="sb-fig-cap">
            ${zh
              ? "<strong>顶刊三联实测图（4,960（Pi）/ 4,612（统一）局 200 Hz RK4 MuJoCo 成对实测 · 零重训）。</strong>（A）特权外部 SOTA、特权版 AnyClear 与传感器模态无关零特权在线三维 ESDF（双目 RGB-D / LiDAR / 声呐）跨五大基准对比（12 级楼梯 97.5%，4 类非凸三维环境 99.4%）；（B）4,000 局噪声 × 延迟二维退化曲线；（C）宇树 G1 12 级楼梯 S4 真实闭环轨迹中，在线带噪 ESDF 净空始终严守定理 6 保守下界（蓝色安全带 d_ESDF ≤ d_true）。"
              : "<strong>Three-panel sensor-agnostic perception evaluation (5,760 paired 200 Hz RK4 MuJoCo episodes · zero retraining).</strong> (A) Privileged baselines vs. Privileged OBB AnyClear vs. Zero-Privilege Onboard 3D ESDF (stereo RGB-D / LiDAR / sonar) across 5 suites (97.5% on 12-riser stairs; 99.4% across 4 non-convex 3D worlds); (B) 4,000-episode Noise × Latency degradation curves; (C) Live closed-loop telemetry on Unitree G1 Stairs S4 verifying Theorem 6 conservatism (d_ESDF ≤ d_true, blue buffer) throughout active crouch and recovery."}
          </p>`;
        const fbox = document.getElementById("p1FigBox");
        if (fbox) fbox.addEventListener("click", openP1Lightbox);
      }
    }

    p1TabsEl.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        curP1View = btn.dataset.pview;
        p1TabsEl.querySelectorAll("button").forEach((b) => {
          const on = b === btn;
          b.classList.toggle("active", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
        });
        renderP1View();
      });
    });

    renderP1View();
    window.addEventListener("anyclear:langchange", renderP1View);
  }
})();
