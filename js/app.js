/**
 * =========================================================================
 *  PAARO'S NEW YEAR 2027 — INTERACTIONS & HYDRATION
 * =========================================================================
 */

(function () {
  "use strict";

  const C = window.SITE_CONTENT;
  if (!C) return;

  const STORAGE_KEY = "paaro_2027_checked_v1";
  let checkedSet = loadChecked();

  /* -----------------------------------------------------------------------
   *  HELPERS
   * ----------------------------------------------------------------------- */
  const $ = (id) => document.getElementById(id);

  function loadChecked() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function saveChecked() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(checkedSet)));
    } catch {
      // ignore storage errors
    }
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* -----------------------------------------------------------------------
   *  CONFETTI / HEARTS / PETALS CANVAS
   * ----------------------------------------------------------------------- */
  const canvas = $("celebrationCanvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let particles = [];
  let rafId = null;

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function launchConfetti(count = 52, originX = window.innerWidth / 2, originY = window.innerHeight * 0.35) {
    if (!ctx) return;
    const palette = ["#b62432", "#7c131f", "#f7efe2", "#e3a5aa", "#c99a5b", "#fff9f0"];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.6 + Math.random() * 6.4;
      particles.push({
        x: originX + (Math.random() - 0.5) * 60,
        y: originY + (Math.random() - 0.5) * 24,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.6,
        size: 5 + Math.random() * 6,
        color: palette[Math.floor(Math.random() * palette.length)],
        shape: Math.random() > 0.55 ? "heart" : Math.random() > 0.45 ? "sparkle" : "petal",
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.14,
        alpha: 1,
        gravity: 0.12 + Math.random() * 0.06,
      });
    }
    if (!rafId) animateConfetti();
  }

  function drawHeart(c, s) {
    c.beginPath();
    c.moveTo(0, s * 0.32);
    c.bezierCurveTo(s * 0.5, -s * 0.45, s * 1.15, s * 0.25, 0, s);
    c.bezierCurveTo(-s * 1.15, s * 0.25, -s * 0.5, -s * 0.45, 0, s * 0.32);
    c.fill();
  }

  function animateConfetti() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles = particles.filter((p) => p.alpha > 0.03 && p.y < canvas.height + 40);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.99;
      p.rot += p.vrot;
      p.alpha -= 0.011;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;

      if (p.shape === "heart") {
        drawHeart(ctx, p.size);
      } else if (p.shape === "sparkle") {
        ctx.fillRect(-p.size * 0.2, -p.size, p.size * 0.4, p.size * 2);
        ctx.fillRect(-p.size, -p.size * 0.2, p.size * 2, p.size * 0.4);
      } else {
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.72, p.size * 0.4, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (particles.length > 0) {
      rafId = requestAnimationFrame(animateConfetti);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      rafId = null;
    }
  }

  /* -----------------------------------------------------------------------
   *  HYDRATE HERO & PAARO SECTION
   * ----------------------------------------------------------------------- */
  $("heroDateLabel").textContent = C.meta.heroDateLabel;
  $("heroHeadline").textContent = C.meta.heroHeadline;
  $("heroSubline").textContent = C.meta.heroSubline;
  $("heroSender").textContent = `From ${C.meta.senderName}`;
  $("heroNote").textContent = C.meta.heroNote;

  $("paaroEyebrow").textContent = C.paaroSection.eyebrow;
  $("paaroHeading").textContent = C.paaroSection.heading;
  $("paaroIntro").textContent = C.paaroSection.intro;
  $("tagQuestion").textContent = C.paaroSection.tagQuestion;

  /* -----------------------------------------------------------------------
   *  HERO ENVELOPE OPEN/CLOSE
   * ----------------------------------------------------------------------- */
  const heroEnvelope = $("heroEnvelope");
  const openEnvelopeBtn = $("openEnvelopeBtn");

  function toggleEnvelope(forceOpen) {
    const willOpen = typeof forceOpen === "boolean" ? forceOpen : !heroEnvelope.classList.contains("is-open");
    heroEnvelope.classList.toggle("is-open", willOpen);
    heroEnvelope.setAttribute("aria-expanded", String(willOpen));
    openEnvelopeBtn.textContent = willOpen ? "Fold Envelope Back" : "Break the Seal & Open";

    if (willOpen) {
      const rect = heroEnvelope.getBoundingClientRect();
      launchConfetti(64, rect.left + rect.width / 2, rect.top + rect.height * 0.35);
    }
  }

  heroEnvelope.addEventListener("click", () => toggleEnvelope());
  heroEnvelope.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleEnvelope();
    }
  });
  openEnvelopeBtn.addEventListener("click", () => toggleEnvelope());

  /* -----------------------------------------------------------------------
   *  PLAYFUL TWINE YES / NO TAG
   * ----------------------------------------------------------------------- */
  const tagYesBtn = $("tagYesBtn");
  const tagNoBtn = $("tagNoBtn");
  const tagReply = $("tagReply");
  const noReplies = [
    "so u dont love me anymore, ouchies :(",
    "that button is broken, oops!",
    "you definitely meant Yes!",
    "I refuse to accept No in 2027",
  ];
  let noAttempts = 0;

  function dodgeNoButton() {
    const maxOffset = 46;
    const dx = (Math.random() > 0.5 ? 1 : -1) * (18 + Math.random() * maxOffset);
    const dy = (Math.random() > 0.5 ? 1 : -1) * (6 + Math.random() * 14);
    tagNoBtn.style.transform = `translate(${dx}px, ${dy}px)`;
    tagReply.textContent = noReplies[noAttempts % noReplies.length];
    noAttempts += 1;
  }

  tagNoBtn.addEventListener("mouseenter", dodgeNoButton);
  tagNoBtn.addEventListener("click", (e) => {
    e.preventDefault();
    dodgeNoButton();
  });

  tagYesBtn.addEventListener("click", () => {
    tagNoBtn.style.transform = "";
    tagReply.textContent = "Yay!! Scroll down — I saved every plan for us ♥";
    const r = tagYesBtn.getBoundingClientRect();
    launchConfetti(48, r.left + r.width / 2, r.top);
    setTimeout(() => {
      $("plans").scrollIntoView({ behavior: "smooth", block: "start" });
    }, 550);
  });

  /* -----------------------------------------------------------------------
   *  TWO LETTERS SECTION
   * ----------------------------------------------------------------------- */
  $("lettersTitle").textContent = C.letters.sectionTitle;
  $("lettersSubtitle").textContent = C.letters.sectionSubtitle;

  const l1 = C.letters.letterOne;
  $("l1Badge").textContent = l1.badge;
  $("l1Date").textContent = l1.date;
  $("l1CoverTitle").textContent = l1.title;
  $("l1Title").textContent = l1.title;
  $("l1Salutation").textContent = l1.salutation;
  $("l1Paragraphs").innerHTML = l1.paragraphs.map((p) => `<p><span>${escapeHTML(p)}</span></p>`).join("");
  $("l1Closing").textContent = l1.closing;
  $("l1Signature").textContent = l1.signature;
  $("l1Postscript").textContent = l1.postscript;

  const l1EnvelopeCover = $("l1EnvelopeCover");
  const letterOneCard = $("letterOneCard");
  const l1OpenBtn = $("l1OpenBtn");
  const l1FoldBtn = $("l1FoldBtn");

  l1OpenBtn.addEventListener("click", () => {
    l1EnvelopeCover.hidden = true;
    letterOneCard.hidden = false;
    l1OpenBtn.setAttribute("aria-expanded", "true");
    const r = l1OpenBtn.getBoundingClientRect();
    launchConfetti(34, r.left + r.width / 2, r.top);
  });

  function closeLetterOne() {
    letterOneCard.hidden = true;
    l1EnvelopeCover.hidden = false;
    l1OpenBtn.setAttribute("aria-expanded", "false");
  }

  l1FoldBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeLetterOne();
  });

  letterOneCard.addEventListener("click", () => {
    if (window.getSelection && window.getSelection().toString().length > 0) return;
    closeLetterOne();
  });

  // Letter II (Spiral Graph-Paper Notebook)
  const l2 = C.letters.letterTwo;
  $("l2Date").textContent = l2.date;
  $("l2TitleTop").textContent = l2.titleTop;
  $("l2TitleMain").textContent = l2.titleMain;
  $("l2StampNum").textContent = l2.stampNumber;
  $("l2FooterNote").textContent = l2.footerNote;

  const daySpans = ["m", "t", "w", "t", "f", "s", "s"];
  $("l2Days").innerHTML = daySpans
    .map((d, i) => `<span class="${i === l2.circledDay ? "day-circled" : ""}">${d}</span>`)
    .join("");

  $("l2Body").innerHTML = l2.highlights.map((line) => `<p><span>${escapeHTML(line)}</span></p>`).join("");

  // Envelope toggle for "A Not So Love Letter" (First Letter!)
  const l2EnvelopeCover = $("l2EnvelopeCover");
  const letterTwoCard = $("letterTwoCard");
  const l2OpenBtn = $("l2OpenBtn");
  const l2FoldBtn = $("l2FoldBtn");

  l2OpenBtn.addEventListener("click", () => {
    l2EnvelopeCover.hidden = true;
    letterTwoCard.hidden = false;
    l2OpenBtn.setAttribute("aria-expanded", "true");
    const r = l2OpenBtn.getBoundingClientRect();
    launchConfetti(36, r.left + r.width / 2, r.top);
  });

  function closeLetterTwo() {
    letterTwoCard.hidden = true;
    l2EnvelopeCover.hidden = false;
    l2OpenBtn.setAttribute("aria-expanded", "false");
  }

  l2FoldBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeLetterTwo();
  });

  letterTwoCard.addEventListener("click", () => {
    if (window.getSelection && window.getSelection().toString().length > 0) return;
    closeLetterTwo();
  });

  /* -----------------------------------------------------------------------
   *  2027 PLANS — GAMES, MOVIES, MUSIC
   * ----------------------------------------------------------------------- */
  function allTrackableIds() {
    return [
      ...C.games.map((x) => x.id),
      ...C.movies.map((x) => x.id),
    ];
  }

  function updateProgress() {
    const ids = allTrackableIds();
    const doneCount = ids.filter((id) => checkedSet.has(id)).length;
    $("progressText").textContent = `${doneCount} of ${ids.length} memories ticked`;
  }

  function renderGames() {
    $("gamesGrid").innerHTML = C.games
      .map((g) => {
        const done = checkedSet.has(g.id);
        return `
          <article class="game-card ${done ? "is-done" : ""}" data-id="${escapeHTML(g.id)}">
            <div class="washi-tape tape-cream" aria-hidden="true"></div>
            <span class="game-vibe">${escapeHTML(g.vibe)}</span>
            <h4 class="game-title">${escapeHTML(g.title)}</h4>
            <p class="game-mode">${escapeHTML(g.mode)}</p>
            <p class="game-note">${escapeHTML(g.note)}</p>
            <div class="card-foot-row">
              <span class="mono-tag">${done ? "queued!" : "ready"}</span>
              <button type="button" class="check-toggle" data-toggle-id="${escapeHTML(g.id)}">${done ? "Ticked ♥" : "Let's play"}</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderMusic() {
    $("vinylGrid").innerHTML = C.music
      .map((m) => {
        const linkHtml = m.link
          ? `<a class="vinyl-link" href="${escapeHTML(m.link)}" target="_blank" rel="noopener noreferrer">Listen ↗</a>`
          : "";
        return `
          <div class="vinyl-item" data-song-id="${escapeHTML(m.id)}" tabindex="0" role="button" aria-label="Spin vinyl for ${escapeHTML(m.title)}">
            <div class="vinyl-assembly">
              <div class="vinyl-sleeve" style="background: linear-gradient(145deg, ${escapeHTML(m.sleeveColor)}, #250b0e);">
                <span class="sleeve-title">${escapeHTML(m.title)}</span>
                <span class="sleeve-artist">${escapeHTML(m.artist)}</span>
              </div>
              <div class="vinyl-disc" aria-hidden="true"></div>
            </div>
            <span class="vinyl-mood">${escapeHTML(m.mood)}</span>
            <p class="vinyl-lyric">“${escapeHTML(m.lyric)}”</p>
            ${linkHtml}
          </div>
        `;
      })
      .join("");
  }

  function renderMovies() {
    $("moviesGrid").innerHTML = C.movies
      .map((mv) => {
        const done = checkedSet.has(mv.id);
        return `
          <article class="ticket-card ${done ? "is-done" : ""}" data-id="${escapeHTML(mv.id)}">
            <div class="ticket-main">
              <p class="ticket-eyebrow">${escapeHTML(mv.dateTag)}</p>
              <h4 class="ticket-title">${escapeHTML(mv.title)}</h4>
              <p class="ticket-meta">${escapeHTML(mv.meta)}</p>
              <p class="ticket-note">${escapeHTML(mv.note)}</p>
            </div>
            <div class="ticket-stub">
              <span class="stub-admit">ADMIT<br />TWO<br />PAARO + ME</span>
              <button type="button" class="check-toggle" data-toggle-id="${escapeHTML(mv.id)}">${done ? "Watched ♥" : "Save"}</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderAllPlans() {
    renderGames();
    renderMusic();
    renderMovies();
    updateProgress();
  }

  renderAllPlans();

  // Delegate clicks for check toggles & vinyl spins
  $("plans").addEventListener("click", (e) => {
    const toggleBtn = e.target.closest("[data-toggle-id]");
    if (toggleBtn) {
      const id = toggleBtn.getAttribute("data-toggle-id");
      toggleCheckedItem(id, toggleBtn);
      return;
    }

    const vinyl = e.target.closest(".vinyl-item");
    if (vinyl && !e.target.closest("a")) {
      const wasSpinning = vinyl.classList.contains("is-spinning");
      document.querySelectorAll(".vinyl-item.is-spinning").forEach((el) => el.classList.remove("is-spinning"));
      if (!wasSpinning) vinyl.classList.add("is-spinning");
    }
  });

  $("plans").addEventListener("keydown", (e) => {
    const vinyl = e.target.closest(".vinyl-item");
    if (vinyl && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      vinyl.click();
    }
  });

  function toggleCheckedItem(id, sourceEl) {
    if (!id) return;
    if (checkedSet.has(id)) {
      checkedSet.delete(id);
    } else {
      checkedSet.add(id);
      if (sourceEl) {
        const r = sourceEl.getBoundingClientRect();
        launchConfetti(24, r.left + r.width / 2, r.top);
      }
    }
    saveChecked();
    renderAllPlans();
  }

  // Filter Tabs
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-filter");
      document.querySelectorAll(".filter-tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      document.querySelectorAll(".plan-group").forEach((group) => {
        const cat = group.getAttribute("data-category");
        group.classList.toggle("hidden", filter !== "all" && cat !== filter);
      });
    });
  });

  /* -----------------------------------------------------------------------
   *  CLOSING SECTION & CELEBRATE BUTTONS
   * ----------------------------------------------------------------------- */
  $("doodleLine1").textContent = C.closing.doodleLine1;
  $("doodleLine2").textContent = "WORLD";
  $("doodleLine3").textContent = C.closing.doodleLine3;
  $("doodleLine4").textContent = C.closing.doodleLine4;
  $("doodleLine5").textContent = C.closing.doodleLine5;

  $("popToastBtn").addEventListener("click", (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    launchConfetti(90, r.left + r.width / 2, r.top);
    setTimeout(() => launchConfetti(55, window.innerWidth * 0.25, window.innerHeight * 0.4), 220);
    setTimeout(() => launchConfetti(55, window.innerWidth * 0.75, window.innerHeight * 0.4), 380);
  });

  $("navSparkleBtn").addEventListener("click", () => {
    launchConfetti(60, window.innerWidth * 0.5, 60);
  });
})();

