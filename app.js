(() => {
  const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbzKd-vCh79BZiqMVGaKKgd3O5sXablljgA96IL3yf3kgKlwaVH4T5Mtb3QrqK1hh9_t/exec";

  const STORAGE_KEYS = {
    name: "rdi_collector_name",
    badges: "rdi_earned_badges",
    gifts: "rdi_unlocked_gifts"
  };

  // State
  let collectorName = localStorage.getItem(STORAGE_KEYS.name) || "Retro Legend";
  let earnedBadges = JSON.parse(localStorage.getItem(STORAGE_KEYS.badges) || "{}");
  let unlockedGifts = JSON.parse(localStorage.getItem(STORAGE_KEYS.gifts) || "{}");
  let activeScramble = MEMORY_SCRAMBLES[0];
  let scrambleOrder = [];
  let scrambleMode = "preview"; // preview | counting | playing | solved
  let selectedTilePos = null;
  let scrambleMoves = 0;
  let scrambleSeconds = 0;
  let scrambleTimerId = null;
  let currentBadgeContext = null;
  const resolvedImageCache = {};

  // ---------- ATMOSPHERIC FALLBACK RENDERER (NO CARTOONS) ----------
  function createAtmosphericArt(theme, width = 960, height = 720) {
    const c = document.createElement("canvas");
    c.width = width;
    c.height = height;
    const ctx = c.getContext("2d");

    const sky = ctx.createLinearGradient(0, 0, 0, height);
    if (theme === "diner") {
      sky.addColorStop(0, "#120d26");
      sky.addColorStop(0.55, "#311a3e");
      sky.addColorStop(0.8, "#61253a");
      sky.addColorStop(1, "#0b0a10");
    } else if (theme === "drivein") {
      sky.addColorStop(0, "#090d1f");
      sky.addColorStop(0.55, "#192647");
      sky.addColorStop(0.82, "#2a1f3d");
      sky.addColorStop(1, "#08080d");
    } else {
      sky.addColorStop(0, "#170c1e");
      sky.addColorStop(0.55, "#2b1636");
      sky.addColorStop(1, "#09080e");
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < 65; i++) {
      const sx = (i * 197) % width;
      const sy = (i * 89) % (height * 0.52);
      ctx.fillStyle = `rgba(255,244,214,${0.25 + (i % 5) * 0.12})`;
      ctx.fillRect(sx, sy, 2, 2);
    }

    ctx.fillStyle = "#0b0a11";
    ctx.fillRect(0, height * 0.72, width, height * 0.28);

    if (theme === "diner") {
      ctx.fillStyle = "#191c26";
      ctx.fillRect(110, height * 0.48, width - 220, height * 0.25);
      const chrome = ctx.createLinearGradient(0, height * 0.45, 0, height * 0.49);
      chrome.addColorStop(0, "#e6ecf5");
      chrome.addColorStop(0.5, "#697282");
      chrome.addColorStop(1, "#d5dce8");
      ctx.fillStyle = chrome;
      ctx.fillRect(95, height * 0.45, width - 190, 22);

      for (let w = 0; w < 5; w++) {
        ctx.fillStyle = "rgba(255, 198, 102, 0.78)";
        ctx.fillRect(150 + w * 138, height * 0.53, 104, 88);
        ctx.strokeStyle = "#8a92a3";
        ctx.lineWidth = 4;
        ctx.strokeRect(150 + w * 138, height * 0.53, 104, 88);
      }

      ctx.save();
      ctx.strokeStyle = "#ff2e54";
      ctx.shadowColor = "#ff2e54";
      ctx.shadowBlur = 24;
      ctx.lineWidth = 6;
      ctx.strokeRect(width * 0.26, height * 0.22, width * 0.48, 108);
      ctx.font = "bold 56px 'Bebas Neue', sans-serif";
      ctx.fillStyle = "#ffe5ea";
      ctx.textAlign = "center";
      ctx.fillText("ROUTE 66 DINER", width / 2, height * 0.22 + 72);

      ctx.shadowColor = "#18e6dc";
      ctx.fillStyle = "#d9fffc";
      ctx.font = "bold 24px monospace";
      ctx.fillText("OPEN ALL NIGHT · JUKEBOX INSIDE", width / 2, height * 0.22 + 100);
      ctx.restore();

      const refl = ctx.createRadialGradient(width / 2, height * 0.85, 20, width / 2, height * 0.85, 340);
      refl.addColorStop(0, "rgba(255,46,84,0.28)");
      refl.addColorStop(1, "rgba(255,46,84,0)");
      ctx.fillStyle = refl;
      ctx.fillRect(0, height * 0.72, width, height * 0.28);
    } else if (theme === "drivein") {
      ctx.fillStyle = "#262834";
      ctx.fillRect(width * 0.21, height * 0.14, width * 0.58, height * 0.44);
      ctx.fillStyle = "#f3ead3";
      ctx.fillRect(width * 0.23, height * 0.165, width * 0.54, height * 0.36);

      const beam = ctx.createLinearGradient(width / 2, height * 0.75, width / 2, height * 0.2);
      beam.addColorStop(0, "rgba(255, 224, 150, 0.22)");
      beam.addColorStop(1, "rgba(255, 224, 150, 0.03)");
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(width * 0.47, height * 0.76);
      ctx.lineTo(width * 0.23, height * 0.52);
      ctx.lineTo(width * 0.77, height * 0.52);
      ctx.lineTo(width * 0.53, height * 0.76);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#1a1715";
      ctx.textAlign = "center";
      ctx.font = "bold 54px 'Bebas Neue', sans-serif";
      ctx.fillText("MIDNIGHT DOUBLE FEATURE", width / 2, height * 0.34);
      ctx.font = "bold 24px monospace";
      ctx.fillStyle = "#9b1730";
      ctx.fillText("NOW SHOWING · TUNE AM/FM", width / 2, height * 0.42);

      ctx.save();
      ctx.strokeStyle = "#18e6dc";
      ctx.shadowColor = "#18e6dc";
      ctx.shadowBlur = 22;
      ctx.lineWidth = 4;
      ctx.strokeRect(70, height * 0.58, 170, 74);
      ctx.fillStyle = "#d9fffc";
      ctx.font = "bold 28px 'Bebas Neue', sans-serif";
      ctx.fillText("DRIVE-IN", 155, height * 0.65);
      ctx.restore();
    } else {
      ctx.save();
      ctx.strokeStyle = "#ffb32c";
      ctx.shadowColor = "#ffb32c";
      ctx.shadowBlur = 26;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(width / 2, height * 0.66, 220, Math.PI, 0);
      ctx.stroke();

      ctx.strokeStyle = "#ff2e54";
      ctx.shadowColor = "#ff2e54";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(width / 2, height * 0.66, 185, Math.PI, 0);
      ctx.stroke();

      ctx.strokeStyle = "#18e6dc";
      ctx.shadowColor = "#18e6dc";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(width / 2, height * 0.66, 150, Math.PI, 0);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = "#111017";
      ctx.beginPath();
      ctx.arc(width / 2, height * 0.52, 92, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffb32c";
      ctx.beginPath();
      ctx.arc(width / 2, height * 0.52, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#09080e";
      ctx.beginPath();
      ctx.arc(width / 2, height * 0.52, 9, 0, Math.PI * 2);
      ctx.fill();

      ctx.textAlign = "center";
      ctx.fillStyle = "#f3ead3";
      ctx.font = "bold 46px 'Bebas Neue', sans-serif";
      ctx.fillText("1983 · JUKEBOX & VINYL LOUNGE", width / 2, height * 0.84);
    }

    return c.toDataURL("image/png");
  }

  function resolveImage(path, fallbackTheme) {
    if (resolvedImageCache[path]) return Promise.resolve(resolvedImageCache[path]);
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        resolvedImageCache[path] = path;
        resolve(path);
      };
      img.onerror = () => {
        const art = createAtmosphericArt(fallbackTheme);
        resolvedImageCache[path] = art;
        resolve(art);
      };
      img.src = path;
    });
  }

  // ---------- HERO & HEADER INIT ----------
  async function initHeroBackdrop() {
    const heroUrl = await resolveImage("images/hero-drivein.jpg", "drivein");
    document.getElementById("heroBackdrop").style.backgroundImage = `url("${heroUrl}")`;
  }

  function initHeaderAndName() {
    document.getElementById("yearSpan").textContent = new Date().getFullYear();
    document.getElementById("collectorNameInput").value = collectorName;
    document.getElementById("modalPlayerNameInput").value = collectorName;

    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
      document.querySelector(".main-nav").classList.toggle("open");
    });

    document.getElementById("saveCollectorNameBtn").addEventListener("click", () => {
      const val = document.getElementById("collectorNameInput").value.trim();
      collectorName = val || "Retro Legend";
      localStorage.setItem(STORAGE_KEYS.name, collectorName);
      document.getElementById("modalPlayerNameInput").value = collectorName;
      document.getElementById("collectorNameSavedMsg").textContent = `Engraved as "${collectorName}"!`;
      renderCollectorCase();
    });

    const memberTier = localStorage.getItem("rdi_member_tier");
    const navActionBtn = document.querySelector(".nav-actions a.btn-gold");
    if (navActionBtn && (memberTier === "vip" || memberTier === "backstage")) {
      navActionBtn.href = "members.html";
      navActionBtn.textContent = memberTier === "vip" ? "★ VIP Lounge" : "🎟️ Backstage Lounge";
    }
  }

  // ---------- GIFT UNLOCK MODAL ----------
  function ensureSetContainersAndModal() {
    if (!document.getElementById("giftUnlockModal")) {
      const modal = document.createElement("div");
      modal.id = "giftUnlockModal";
      modal.className = "modal hidden";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.innerHTML = `
        <div class="modal-backdrop" data-close-gift="true"></div>
        <div class="modal-card">
          <button class="modal-close" data-close-gift="true" aria-label="Close">✕</button>
          <span class="mono-tag">🎁 COLLECTOR SET COMPLETE · FREE REWARD</span>
          <h3 id="giftModalTitle" style="font-family:var(--font-marquee);font-size:2.1rem;margin:0.25rem 0 0.5rem;"></h3>
          <p id="giftModalDesc" style="margin:0 0 1.1rem;color:var(--text-muted);"></p>

          <form id="giftEmailForm" style="display:flex;flex-wrap:wrap;gap:0.65rem;margin-bottom:0.85rem;">
            <input id="giftEmailInput" type="email" required placeholder="Enter your email to unlock your PDF..." style="flex:1 1 230px;padding:0.8rem 1rem;border-radius:6px;border:1.5px solid var(--gold);background:#0a0910;color:#fff;" />
            <button type="submit" class="btn btn-gold">🔓 Unlock Free PDF</button>
          </form>

          <p style="margin:0 0 0.85rem;color:var(--text-muted);font-size:0.88rem;">One email a week, zero spam — and your PDF unlocks right here, no waiting on an inbox.</p>
          <p id="giftFormMsg" class="saved-msg" aria-live="polite"></p>

          <div id="giftDownloadReady" class="hidden" style="background:var(--marquee-ivory);color:var(--ink-dark);padding:1.15rem;border-radius:8px;border:2.5px solid var(--neon-teal);margin-top:0.85rem;">
            <strong style="display:block;font-size:1rem;margin-bottom:0.45rem;">★ Your Collector's Guide Is Ready!</strong>
            <a id="giftDownloadLink" href="#" target="_blank" rel="noopener" download class="btn btn-neon-red">⬇ Download Your Free PDF Guide</a>
          </div>

          <div id="giftCompendiumTeaser" class="locked-teaser"></div>
        </div>
      `;
      document.body.appendChild(modal);

      modal.querySelectorAll("[data-close-gift]").forEach((el) => {
        el.addEventListener("click", () => closeModal("giftUnlockModal"));
      });
    }
  }

  function isSetComplete(setObj) {
    return setObj.requiredGameIds.every((id) => Boolean(earnedBadges[id]));
  }

  function isMember() {
    const tier = localStorage.getItem("rdi_member_tier");
    return tier === "vip" || tier === "backstage";
  }

  // Traffic-phase funnel: games stay free; the pass sells the compendiums.
  // Dismissing hides the nudge for the rest of the browsing session only.
  function funnelNudgeHtml(headline, body) {
    if (isMember() || sessionStorage.getItem("rdi_funnel_dismissed")) return "";
    return `
      <div class="funnel-nudge" role="note">
        <div>
          <span class="mono-tag">🎟️ ALL-ACCESS PASS</span>
          <strong>${headline}</strong>
          <p>${body}</p>
        </div>
        <a href="box-office.html" class="btn btn-neon-red btn-sm">🎟️ See the Passes →</a>
        <button type="button" class="funnel-dismiss" aria-label="Dismiss pass offer">✕</button>
      </div>`;
  }

  function wireFunnelDismiss(root) {
    const btn = root && root.querySelector(".funnel-dismiss");
    if (btn) btn.addEventListener("click", () => {
      sessionStorage.setItem("rdi_funnel_dismissed", "1");
      btn.closest(".funnel-nudge").remove();
    });
  }

  function renderThemedSets() {
    ensureSetContainersAndModal();
    renderCollectorCase();
  }

  function openGiftModal(setId) {
    const setObj = THEMED_SETS.find((s) => s.id === setId);
    if (!setObj) return;
    ensureSetContainersAndModal();

    document.getElementById("giftModalTitle").textContent = `Claim: ${setObj.giftTitle}`;
    document.getElementById("giftModalDesc").textContent =
      `You conquered ${setObj.title}! Enter your email below to immediately unlock your free downloadable Collector's PDF (and get Friday Midnight Broadcast updates).`;

    const form = document.getElementById("giftEmailForm");
    const msgEl = document.getElementById("giftFormMsg");
    const readyBox = document.getElementById("giftDownloadReady");
    const dlLink = document.getElementById("giftDownloadLink");

    dlLink.href = setObj.giftFile;
    msgEl.textContent = "";

    const teaser = document.getElementById("giftCompendiumTeaser");
    if (teaser) {
      const totalSets = (typeof THEMED_SETS !== "undefined" ? THEMED_SETS.length : 0);
      teaser.innerHTML = isMember()
        ? `<div><strong>🔓 Member bonus:</strong><p>The complete ${setObj.title} compendium is waiting in your lounge.</p></div>
           <a href="members.html" class="btn btn-gold btn-sm">Enter the Lounge →</a>`
        : `<div><strong>🔒 Members go deeper:</strong><p>The complete ${setObj.title} compendium — plus all ${totalSets} set compendiums — comes with an All-Access pass from $7/month. The games and this highlights PDF stay free.</p></div>
           <a href="box-office.html" class="btn btn-neon-red btn-sm">🎟️ See the Passes →</a>`;
    }

    if (unlockedGifts[setObj.id]) {
      form.classList.add("hidden");
      readyBox.classList.remove("hidden");
    } else {
      form.classList.remove("hidden");
      readyBox.classList.add("hidden");
    }

    form.onsubmit = async (e) => {
      e.preventDefault();
      const email = document.getElementById("giftEmailInput").value.trim();
      if (!email) return;

      const btn = form.querySelector("button[type='submit']");
      btn.disabled = true;
      btn.textContent = "🔓 Unlocking...";
      msgEl.textContent = "";

      try {
        const res = await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          body: new URLSearchParams({ email })
        });
        if (res.ok) {
          unlockedGifts[setObj.id] = true;
          localStorage.setItem(STORAGE_KEYS.gifts, JSON.stringify(unlockedGifts));
          form.classList.add("hidden");
          readyBox.classList.remove("hidden");
          msgEl.textContent = `Unlocked for ${email}! Click below to download your PDF.`;
        } else {
          msgEl.textContent = "Signal static—please try again in a moment!";
        }
      } catch {
        msgEl.textContent = "Signal static—please check your connection and try again.";
      } finally {
        btn.disabled = false;
        btn.textContent = "🔓 Unlock Free PDF";
      }
    };

    openModal("giftUnlockModal");
  }

  // ---------- CHROME JUKEBOX RENDERER ----------
  let jukeboxCategoryFilter = "all";
  let jukeboxEraFilter = "all";
  let jukeboxTypeFilter = "all";

  function eraMatchesDecade(era, decade) {
    if (decade === "all") return true;
    const start = parseInt(decade, 10);
    const end = start + 9;
    const years = String(era).match(/\d{4}|\d{2}s/g) || [];
    if (years.length === 1) {
      const y = years[0].length === 4 ? parseInt(years[0], 10) : 1900 + parseInt(years[0], 10);
      return y >= start && y <= end;
    }
    if (years.length >= 2) {
      const normStart = (v) => (v.length === 4 ? parseInt(v, 10) : 1900 + parseInt(v, 10));
      const normEnd = (v) => (v.length === 4 ? parseInt(v, 10) : 1900 + parseInt(v, 10) + 9);
      const lo = normStart(years[0]);
      const hi = normEnd(years[years.length - 1]);
      return lo <= end && hi >= start;
    }
    return String(era) === decade;
  }

  function renderJukebox() {
    const grid = document.getElementById("jukeboxGrid");
    grid.innerHTML = "";

    // Channel, decade, and game type all combine (AND).
    const items = JUKEBOX_GAMES.filter((g) => {
      const categoryOk =
        jukeboxCategoryFilter === "all" || g.category === jukeboxCategoryFilter;
      const typeOk = jukeboxTypeFilter === "all" || g.type === jukeboxTypeFilter;
      return categoryOk && typeOk && eraMatchesDecade(g.era, jukeboxEraFilter);
    });

    if (!items.length) {
      grid.innerHTML = `<p class="jukebox-empty">📺 No games on this channel yet — new drops are coming. Try another channel, decade, or game type!</p>`;
      return;
    }

    items.forEach((game) => {
      const card = document.createElement("article");
      card.className = "jukebox-strip";
      card.dataset.setId = game.setId || "";
      card.dataset.gameId = game.id || "";

      const isSoon = game.type === "coming-soon";
      const typeLabel =
        game.type === "wordfind"
          ? "WORD FIND"
          : game.type === "crossword"
          ? "CROSSWORD"
          : game.type === "quiz"
          ? "TRIVIA QUIZ"
          : "COMING SOON";

      card.innerHTML = `
        <div>
          <div class="strip-top">
            <span class="strip-cat">${game.era} · ${game.category} · ${typeLabel}</span>
          </div>
          <h3 class="strip-title">${game.title}</h3>
          <p class="strip-blurb">${game.blurb}</p>
        </div>
        <div>
          <div class="strip-badge-note">🏆 Awards: ${game.badgeSeries} (${game.badgeCard})</div>
          ${game.setId ? `<div class="strip-about-link"><a href="shows/${game.setId}.html">About this show →</a></div>` : ""}
          <div style="margin-top: 0.7rem;">
            ${
              isSoon
                ? `<a href="#newsletterEmail" class="btn btn-chrome-outline btn-sm btn-block" style="background:#262530;color:#fff;">🔔 Notify Me on Drop</a>`
                : `<button class="btn btn-neon-red btn-sm btn-block play-jukebox-btn" data-game-id="${game.id}">▶ Drop Quarter &amp; Play</button>`
            }
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

    grid.querySelectorAll(".play-jukebox-btn").forEach((btn) => {
      btn.addEventListener("click", () => openJukeboxGame(btn.dataset.gameId));
    });
  }

  function syncJukeboxFilterButtons() {
    document.querySelectorAll("#jukeboxFilters .filter-btn").forEach((b) =>
      b.classList.toggle("active", b.dataset.filter === jukeboxCategoryFilter)
    );
    document.querySelectorAll("#jukeboxEraFilters .filter-btn").forEach((b) =>
      b.classList.toggle("active", b.dataset.era === jukeboxEraFilter)
    );
    document.querySelectorAll("[data-rail-era]").forEach((b) =>
      b.classList.toggle("active", b.dataset.railEra === jukeboxEraFilter)
    );
    document.querySelectorAll("#jukeboxTypeFilters .filter-btn").forEach((b) =>
      b.classList.toggle("active", b.dataset.type === jukeboxTypeFilter)
    );
  }

  function setJukeboxCategory(category) {
    jukeboxCategoryFilter = category;
    syncJukeboxFilterButtons();
    renderJukebox();
  }

  function setJukeboxEra(era) {
    jukeboxEraFilter = era;
    syncJukeboxFilterButtons();
    renderJukebox();
  }

  function setJukeboxType(type) {
    jukeboxTypeFilter = type;
    syncJukeboxFilterButtons();
    renderJukebox();
  }

  function resetJukeboxFilters() {
    jukeboxCategoryFilter = "all";
    jukeboxEraFilter = "all";
    jukeboxTypeFilter = "all";
    syncJukeboxFilterButtons();
    renderJukebox();
  }

  document.getElementById("jukeboxFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    setJukeboxCategory(btn.dataset.filter);
  });

  document.getElementById("jukeboxEraFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    setJukeboxEra(btn.dataset.era);
  });

  document.getElementById("jukeboxTypeFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    setJukeboxType(btn.dataset.type);
  });

  // Side channel-guide rail: decade buttons tune the Jukebox and jump to it
  document.querySelectorAll("[data-rail-era]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setJukeboxEra(btn.dataset.railEra);
      document.getElementById("jukebox").scrollIntoView({ behavior: "smooth" });
    });
  });

  // ---------- JUMP DROPDOWNS ----------
  // Three dropdowns — TV Show / Movie / Artist — each build themselves from
  // each set's explicit category + decade + displayName fields (its permanent
  // shelf), so every future set appears automatically in its category's
  // dropdown under its decade. Game-derived values are only a fallback if a
  // future set forgets its fields.
  const JUMP_SHOW_NAMES = {
    "mayberry": "The Andy Griffith Show (Mayberry)",
    "lucy-desilu": "I Love Lucy & Desilu",
    "donna-reed": "The Donna Reed Show",
    "danny-thomas": "The Danny Thomas Show",
    "burns-and-allen": "Burns and Allen",
    "leave-it-to-beaver": "Leave It to Beaver",
    "all-in-the-family": "All in the Family",
    "huey-lewis": "Huey Lewis & The News"
  };

  function jumpShowDisplayName(setObj) {
    if (setObj.displayName) return setObj.displayName;
    if (JUMP_SHOW_NAMES[setObj.id]) return JUMP_SHOW_NAMES[setObj.id];
    return String(setObj.title || setObj.id)
      .replace(/\s+Collection$/i, "")
      .trim();
  }

  function jumpShowDecadeFallback(games) {
    for (const game of games) {
      const era = String(game.era || "");
      const decadeMatch = era.match(/(1950s|1960s|1970s|1980s|1990s)/);
      if (decadeMatch) return decadeMatch[1];
      const yearMatch = era.match(/(19[5-9]\d)/);
      if (yearMatch) return `${Math.floor(parseInt(yearMatch[1], 10) / 10) * 10}s`;
      const shortMatch = era.match(/\b([5-9]0)s\b/);
      if (shortMatch) return `19${shortMatch[1]}s`;
    }
    return "More Shows";
  }

  function jumpShowShelf(setObj, games) {
    const category =
      setObj.category || (games.find((g) => g.category) || {}).category || "More Shows";
    const decade = setObj.decade || jumpShowDecadeFallback(games);
    return { category, decade, label: `${category} · ${decade}` };
  }

  function buildJumpToShowOptions() {
    const categoryOrder = ["Classic TV", "Classic Movies", "Classic Music", "Classic Gaming"];
    const decadeOrder = ["1950s", "1960s", "1970s", "1980s", "1990s"];
    const groups = new Map();

    THEMED_SETS.forEach((setObj) => {
      const games = JUKEBOX_GAMES.filter(
        (g) => g.setId === setObj.id || (setObj.requiredGameIds || []).includes(g.id)
      );
      if (!games.length) return;
      const shelf = jumpShowShelf(setObj, games);
      if (!groups.has(shelf.label)) groups.set(shelf.label, { ...shelf, shows: [] });
      groups.get(shelf.label).shows.push({ id: setObj.id, name: jumpShowDisplayName(setObj) });
    });

    const sortKey = (name) => name.replace(/^The\s+/i, "").toLowerCase();
    const orderIndex = (order, value) => {
      const i = order.indexOf(value);
      return i === -1 ? order.length : i;
    };
    const orderedGroups = [...groups.values()].sort((a, b) => {
      const byCategory =
        orderIndex(categoryOrder, a.category) - orderIndex(categoryOrder, b.category) ||
        a.category.localeCompare(b.category);
      if (byCategory) return byCategory;
      return (
        orderIndex(decadeOrder, a.decade) - orderIndex(decadeOrder, b.decade) ||
        a.decade.localeCompare(b.decade)
      );
    });

    document.querySelectorAll(".jump-show-select").forEach((select) => {
      const wantedCategory = select.dataset.jumpCategory || "";
      select.innerHTML = "";
      const placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.textContent = select.dataset.jumpPlaceholder || "Pick a show…";
      select.appendChild(placeholder);

      orderedGroups
        .filter((group) => !wantedCategory || group.category === wantedCategory)
        .forEach((group) => {
        const optgroup = document.createElement("optgroup");
        optgroup.label = `${group.decade} (${group.shows.length})`;
        group.shows
          .slice()
          .sort((a, b) => sortKey(a.name).localeCompare(sortKey(b.name)))
          .forEach((show) => {
            const option = document.createElement("option");
            option.value = show.id;
            option.textContent = show.name;
            optgroup.appendChild(option);
          });
        select.appendChild(optgroup);
      });
    });
  }

  let jumpHighlightTimer = null;

  function jumpToShow(setId) {
    if (!setId) return;

    // Keep the matching category's selects in sync, then reset every
    // dropdown to its placeholder so the same pick can be made again.
    document.querySelectorAll(".jump-show-select").forEach((select) => {
      const hasOption = [...select.options].some((option) => option.value === setId);
      select.value = hasOption ? setId : "";
    });

    // Reset channel, decade, and game-type filters so the show's cards
    // can never be hidden by a filter.
    resetJukeboxFilters();

    document.querySelectorAll(".jump-show-select").forEach((select) => {
      select.value = "";
    });

    window.requestAnimationFrame(() => {
      const cards = document.querySelectorAll(
        `.jukebox-strip[data-set-id="${String(setId).replace(/["\\]/g, "\\$&")}"]`
      );
      if (!cards.length) return;

      document
        .querySelectorAll(".jukebox-strip.jump-highlight")
        .forEach((card) => card.classList.remove("jump-highlight"));
      if (jumpHighlightTimer) window.clearTimeout(jumpHighlightTimer);

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      cards[0].scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      cards.forEach((card) => card.classList.add("jump-highlight"));
      jumpHighlightTimer = window.setTimeout(() => {
        cards.forEach((card) => card.classList.remove("jump-highlight"));
      }, 2800);
    });
  }

  buildJumpToShowOptions();
  document.querySelectorAll(".jump-show-select").forEach((select) => {
    select.addEventListener("change", () => jumpToShow(select.value));
  });

  // Side channel-guide rail: highlight the section currently on screen
  const guideLinks = document.querySelectorAll("[data-guide-section]");
  if (guideLinks.length && "IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            guideLinks.forEach((a) =>
              a.classList.toggle("active", a.dataset.guideSection === entry.target.id)
            );
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    guideLinks.forEach((a) => {
      const section = document.getElementById(a.dataset.guideSection);
      if (section) spy.observe(section);
    });
  }

  // ---------- WORD FIND ENGINE ----------
  function generateWordFindGrid(words) {
    const size = 12;
    const grid = Array.from({ length: size }, () => Array(size).fill(""));
    const dirs = [
      [0, 1],
      [1, 0],
      [1, 1]
    ];

    words.forEach((word) => {
      let placed = false;
      for (let attempt = 0; attempt < 250 && !placed; attempt++) {
        const [dr, dc] = dirs[Math.floor(Math.random() * dirs.length)];
        const r0 = Math.floor(Math.random() * size);
        const c0 = Math.floor(Math.random() * size);
        const rEnd = r0 + dr * (word.length - 1);
        const cEnd = c0 + dc * (word.length - 1);
        if (rEnd < 0 || rEnd >= size || cEnd < 0 || cEnd >= size) continue;

        let ok = true;
        for (let i = 0; i < word.length; i++) {
          const ch = grid[r0 + dr * i][c0 + dc * i];
          if (ch !== "" && ch !== word[i]) {
            ok = false;
            break;
          }
        }
        if (ok) {
          for (let i = 0; i < word.length; i++) {
            grid[r0 + dr * i][c0 + dc * i] = word[i];
          }
          placed = true;
        }
      }
    });

    const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!grid[r][c]) grid[r][c] = alpha[Math.floor(Math.random() * alpha.length)];
      }
    }
    return grid;
  }

  function openJukeboxGame(gameId) {
    const game = JUKEBOX_GAMES.find((g) => g.id === gameId);
    if (!game) return;

    document.getElementById("modalGameMeta").textContent = `${game.category} · ${game.era}`;
    document.getElementById("modalGameTitle").textContent = game.title;

    const body = document.getElementById("modalGameBody");
    body.innerHTML = "";

    if (game.type === "wordfind") {
      renderWordFindModal(game, body);
    } else if (game.type === "crossword") {
      renderCrosswordModal(game, body);
    } else if (game.type === "quiz") {
      renderQuizModal(game, body);
    }

    openModal("gameModal");
  }

  function renderWordFindModal(game, container) {
    const gridData = generateWordFindGrid(game.words);
    const foundWords = new Set();
    let startCell = null;
    let factCursor = 0;

    container.innerHTML = `
      <p style="margin-top:0;color:var(--text-muted);font-size:0.9rem;">
        Click the <strong>first letter</strong> and then the <strong>last letter</strong> of any word (horizontal, vertical, or diagonal).
      </p>
      <div class="wordfind-layout">
        <div id="wfGrid" class="wf-grid"></div>
        <div class="wf-bank">
          <span class="mono-tag">Word Bank (<span id="wfFoundCount">0</span>/${game.words.length})</span>
          <ul id="wfWordList"></ul>
        </div>
      </div>
      <div id="wfFactToast" class="fact-unlock-box hidden"></div>
    `;

    const wfGrid = container.querySelector("#wfGrid");
    const wordListEl = container.querySelector("#wfWordList");

    game.words.forEach((w) => {
      const li = document.createElement("li");
      li.textContent = w;
      li.dataset.word = w;
      wordListEl.appendChild(li);
    });

    const cellEls = [];
    for (let r = 0; r < 12; r++) {
      cellEls[r] = [];
      for (let c = 0; c < 12; c++) {
        const div = document.createElement("div");
        div.className = "wf-cell";
        div.textContent = gridData[r][c];
        div.dataset.r = r;
        div.dataset.c = c;
        div.addEventListener("click", () => handleWfCellClick(r, c));
        wfGrid.appendChild(div);
        cellEls[r][c] = div;
      }
    }

    function handleWfCellClick(r, c) {
      if (!startCell) {
        startCell = { r, c };
        cellEls[r][c].classList.add("wf-start");
        return;
      }

      cellEls[startCell.r][startCell.c].classList.remove("wf-start");

      const dr = r - startCell.r;
      const dc = c - startCell.c;
      const steps = Math.max(Math.abs(dr), Math.abs(dc));
      const isLine = steps > 0 && (dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc));

      if (!isLine) {
        startCell = null;
        return;
      }

      const stepR = dr === 0 ? 0 : dr / Math.abs(dr);
      const stepC = dc === 0 ? 0 : dc / Math.abs(dc);
      let wordStr = "";
      const coords = [];
      for (let i = 0; i <= steps; i++) {
        const rr = startCell.r + stepR * i;
        const cc = startCell.c + stepC * i;
        wordStr += gridData[rr][cc];
        coords.push([rr, cc]);
      }
      const reversed = wordStr.split("").reverse().join("");
      const match = game.words.find((w) => !foundWords.has(w) && (w === wordStr || w === reversed));

      if (match) {
        foundWords.add(match);
        coords.forEach(([rr, cc]) => cellEls[rr][cc].classList.add("wf-found"));
        const li = wordListEl.querySelector(`li[data-word="${match}"]`);
        if (li) li.classList.add("found");
        container.querySelector("#wfFoundCount").textContent = foundWords.size;

        if (game.factDrops && factCursor < game.factDrops.length && foundWords.size % 3 === 0) {
          const toast = container.querySelector("#wfFactToast");
          toast.classList.remove("hidden");
          toast.innerHTML = `<strong>✦ IN-GAME FACT UNLOCKED:</strong> ${game.factDrops[factCursor++]}`;
        }

        if (foundWords.size === game.words.length) {
          const badgeData = awardBadge({
            id: game.id,
            title: game.title,
            series: game.badgeSeries,
            card: game.badgeCard,
            tier: game.badgeTier,
            stat: `${game.words.length}/${game.words.length} Found`,
            seal: "★ HEADLINER ★",
            fact: game.factDrops[0] || "Classic era word master!"
          });
          setTimeout(() => {
            closeModal("gameModal");
            openBadgeModal(badgeData);
          }, 450);
        }
      }
      startCell = null;
    }
  }

  // ---------- CROSSWORD ENGINE ----------
  function renderCrosswordModal(game, container) {
    const size = 12;
    const model = Array.from({ length: size }, (_, r) =>
      Array.from({ length: size }, (_, c) => ({
        r,
        c,
        letter: null,
        user: "",
        num: null,
        acrossEntry: null,
        downEntry: null,
        el: null,
        input: null
      }))
    );

    const entries = game.entries.map((e, idx) => ({ ...e, id: idx, num: 0, cells: [] }));

    entries.forEach((entry) => {
      const dr = entry.dir === "D" ? 1 : 0;
      const dc = entry.dir === "A" ? 1 : 0;
      for (let i = 0; i < entry.answer.length; i++) {
        const cell = model[entry.row + dr * i][entry.col + dc * i];
        cell.letter = entry.answer[i].toUpperCase();
        if (entry.dir === "A") cell.acrossEntry = entry;
        else cell.downEntry = entry;
        entry.cells.push(cell);
      }
    });

    let clueCounter = 1;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const startsA = entries.find((e) => e.dir === "A" && e.row === r && e.col === c);
        const startsD = entries.find((e) => e.dir === "D" && e.row === r && e.col === c);
        if (startsA || startsD) {
          model[r][c].num = clueCounter;
          if (startsA) startsA.num = clueCounter;
          if (startsD) startsD.num = clueCounter;
          clueCounter++;
        }
      }
    }

    const acrossList = entries.filter((e) => e.dir === "A").sort((a, b) => a.num - b.num);
    const downList = entries.filter((e) => e.dir === "D").sort((a, b) => a.num - b.num);

    container.innerHTML = `
      <p style="margin-top:0;color:var(--text-muted);font-size:0.9rem;">
        Click any square or clue and type to fill the grid. Tap the same square again to switch Across/Down.
      </p>
      <div class="cw-layout">
        <div>
          <div id="cwBoard" class="cw-board"></div>
          <div class="cw-controls">
            <button id="cwCheckBtn" class="btn btn-neon-teal btn-sm">✓ Check Answers</button>
            <button id="cwHintBtn" class="btn btn-chrome-outline btn-sm">💡 Reveal Letter</button>
            <span id="cwStatus" class="saved-msg"></span>
          </div>
        </div>
        <div class="cw-clues-panel">
          <div>
            <span class="mono-tag">Across</span>
            <ul id="cwAcrossList" class="cw-clue-list"></ul>
          </div>
          <div>
            <span class="mono-tag">Down</span>
            <ul id="cwDownList" class="cw-clue-list"></ul>
          </div>
        </div>
      </div>
    `;

    const boardEl = container.querySelector("#cwBoard");
    const acrossEl = container.querySelector("#cwAcrossList");
    const downEl = container.querySelector("#cwDownList");
    const statusEl = container.querySelector("#cwStatus");

    let activeEntry = acrossList[0] || downList[0];
    let activeCell = activeEntry.cells[0];
    let won = false;

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const cell = model[r][c];
        const div = document.createElement("div");
        div.className = `cw-cell ${cell.letter ? "cw-open" : ""}`;
        cell.el = div;

        if (cell.letter) {
          if (cell.num) {
            const numSpan = document.createElement("span");
            numSpan.className = "cw-num";
            numSpan.textContent = cell.num;
            div.appendChild(numSpan);
          }
          const inp = document.createElement("input");
          inp.type = "text";
          inp.maxLength = 1;
          inp.setAttribute("aria-label", `Row ${r + 1} Column ${c + 1}`);
          inp.autocomplete = "off";
          inp.autocapitalize = "characters";
          cell.input = inp;

          inp.addEventListener("mousedown", () => {
            if (activeCell === cell && cell.acrossEntry && cell.downEntry) {
              activeEntry = activeEntry === cell.acrossEntry ? cell.downEntry : cell.acrossEntry;
            } else {
              activeCell = cell;
              if (activeEntry !== cell.acrossEntry && activeEntry !== cell.downEntry) {
                activeEntry = cell.acrossEntry || cell.downEntry;
              }
            }
            updateHighlights();
          });

          inp.addEventListener("focus", () => {
            activeCell = cell;
            if (activeEntry !== cell.acrossEntry && activeEntry !== cell.downEntry) {
              activeEntry = cell.acrossEntry || cell.downEntry;
            }
            updateHighlights();
          });

          inp.addEventListener("input", () => {
            if (won) return;
            const ch = inp.value.replace(/[^a-zA-Z]/g, "").slice(-1).toUpperCase();
            inp.value = ch;
            cell.user = ch;
            cell.el.classList.remove("cw-correct", "cw-wrong");
            statusEl.textContent = "";

            if (ch && activeEntry) {
              const i = activeEntry.cells.indexOf(cell);
              if (i >= 0 && i + 1 < activeEntry.cells.length) {
                const nextCell = activeEntry.cells[i + 1];
                activeCell = nextCell;
                nextCell.input.focus();
              }
            }
            checkAutoWin();
          });

          inp.addEventListener("keydown", (e) => {
            if (won) return;
            if (e.key === "Backspace" && !inp.value && activeEntry) {
              e.preventDefault();
              const i = activeEntry.cells.indexOf(cell);
              if (i > 0) {
                const prev = activeEntry.cells[i - 1];
                prev.user = "";
                prev.input.value = "";
                prev.el.classList.remove("cw-correct", "cw-wrong");
                activeCell = prev;
                prev.input.focus();
              }
            } else if (e.key === "ArrowRight") moveArrow(r, c, 0, 1);
            else if (e.key === "ArrowLeft") moveArrow(r, c, 0, -1);
            else if (e.key === "ArrowDown") moveArrow(r, c, 1, 0);
            else if (e.key === "ArrowUp") moveArrow(r, c, -1, 0);
          });

          div.appendChild(inp);
        }
        boardEl.appendChild(div);
      }
    }

    function moveArrow(r, c, dr, dc) {
      let nr = r + dr;
      let nc = c + dc;
      while (nr >= 0 && nr < size && nc >= 0 && nc < size) {
        if (model[nr][nc].input) {
          activeCell = model[nr][nc];
          if (dr !== 0 && model[nr][nc].downEntry) activeEntry = model[nr][nc].downEntry;
          else if (dc !== 0 && model[nr][nc].acrossEntry) activeEntry = model[nr][nc].acrossEntry;
          model[nr][nc].input.focus();
          return;
        }
        nr += dr;
        nc += dc;
      }
    }

    function buildClueList(list, targetEl) {
      list.forEach((entry) => {
        const li = document.createElement("li");
        li.textContent = `${entry.num}. ${entry.clue}`;
        li.dataset.entryId = entry.id;
        li.addEventListener("click", () => {
          activeEntry = entry;
          const firstEmpty = entry.cells.find((c) => !c.user) || entry.cells[0];
          activeCell = firstEmpty;
          firstEmpty.input.focus();
          updateHighlights();
        });
        targetEl.appendChild(li);
      });
    }

    buildClueList(acrossList, acrossEl);
    buildClueList(downList, downEl);

    function updateHighlights() {
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          const cell = model[r][c];
          if (!cell.el) continue;
          cell.el.classList.remove("cw-word-hi", "cw-active");
        }
      }
      if (activeEntry) {
        activeEntry.cells.forEach((cell) => cell.el.classList.add("cw-word-hi"));
      }
      if (activeCell) {
        activeCell.el.classList.add("cw-active");
      }
      container.querySelectorAll(".cw-clue-list li").forEach((li) => {
        li.classList.toggle("active-clue", activeEntry && Number(li.dataset.entryId) === activeEntry.id);
      });
    }

    function checkAutoWin() {
      let allFilled = true;
      let allCorrect = true;
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          const cell = model[r][c];
          if (cell.letter) {
            if (!cell.user) allFilled = false;
            if (cell.user !== cell.letter) allCorrect = false;
          }
        }
      }
      if (allFilled && allCorrect && !won) {
        won = true;
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            const cell = model[r][c];
            if (cell.letter) {
              cell.el.classList.remove("cw-wrong", "cw-active", "cw-word-hi");
              cell.el.classList.add("cw-correct");
              cell.input.disabled = true;
            }
          }
        }
        statusEl.textContent = "★ CROSSWORD COMPLETE!";
        const badgeData = awardBadge({
          id: game.id,
          title: game.title,
          series: game.badgeSeries,
          card: game.badgeCard,
          tier: game.badgeTier,
          stat: `${entries.length}/${entries.length} Clues Solved`,
          seal: "★ HEADLINER ★",
          fact: game.fact || "Crossword master!"
        });
        setTimeout(() => {
          closeModal("gameModal");
          openBadgeModal(badgeData);
        }, 450);
      }
    }

    container.querySelector("#cwCheckBtn").addEventListener("click", () => {
      if (won) return;
      let mistakes = 0;
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          const cell = model[r][c];
          if (cell.letter && cell.user) {
            if (cell.user === cell.letter) {
              cell.el.classList.remove("cw-wrong");
              cell.el.classList.add("cw-correct");
            } else {
              cell.el.classList.remove("cw-correct");
              cell.el.classList.add("cw-wrong");
              mistakes++;
            }
          }
        }
      }
      statusEl.textContent = mistakes ? `${mistakes} letter(s) need another look.` : "All filled letters look good so far!";
      checkAutoWin();
    });

    container.querySelector("#cwHintBtn").addEventListener("click", () => {
      if (won) return;
      let target = activeCell && activeCell.letter && activeCell.user !== activeCell.letter ? activeCell : null;
      if (!target && activeEntry) {
        target = activeEntry.cells.find((c) => c.user !== c.letter) || null;
      }
      if (!target) return;
      target.user = target.letter;
      target.input.value = target.letter;
      target.el.classList.remove("cw-wrong");
      target.el.classList.add("cw-correct");
      checkAutoWin();
    });

    updateHighlights();
    setTimeout(() => activeCell.input && activeCell.input.focus(), 60);
  }

  // ---------- TRIVIA QUIZ ENGINE ----------
  function renderQuizModal(game, container) {
    let idx = 0;
    let score = 0;

    function drawQuestion() {
      const qObj = game.questions[idx];
      container.innerHTML = `
        <p class="mono-tag">Question ${idx + 1} of ${game.questions.length} · Score: ${score}</p>
        <h4 style="font-size:1.25rem;margin:0.5rem 0 1rem;">${qObj.q}</h4>
        <div class="quiz-options"></div>
        <div id="quizFactBox" class="fact-unlock-box hidden"></div>
      `;

      const optsWrap = container.querySelector(".quiz-options");
      qObj.options.forEach((optText, i) => {
        const btn = document.createElement("button");
        btn.className = "quiz-opt";
        btn.textContent = optText;
        btn.addEventListener("click", () => handleAnswer(i, btn));
        optsWrap.appendChild(btn);
      });
    }

    function handleAnswer(chosen, chosenBtn) {
      const qObj = game.questions[idx];
      const allBtns = container.querySelectorAll(".quiz-opt");
      allBtns.forEach((b) => (b.disabled = true));

      if (chosen === qObj.answer) {
        score++;
        chosenBtn.classList.add("correct");
      } else {
        chosenBtn.classList.add("wrong");
        allBtns[qObj.answer].classList.add("correct");
      }

      const factBox = container.querySelector("#quizFactBox");
      factBox.classList.remove("hidden");
      factBox.innerHTML = `
        <strong>✦ BEHIND THE DIAL FACT:</strong> ${qObj.fact}
        <div style="margin-top:0.8rem;">
          <button id="nextQuizQBtn" class="btn btn-neon-teal btn-sm">
            ${idx + 1 < game.questions.length ? "Next Question →" : "🏆 Claim Collector's Badge"}
          </button>
        </div>
      `;

      container.querySelector("#nextQuizQBtn").addEventListener("click", () => {
        idx++;
        if (idx < game.questions.length) {
          drawQuestion();
        } else {
          const seal = score === game.questions.length ? "★ HEADLINER ★" : score >= 3 ? "CHROME FINISH" : "MATINEE FINISH";
          const badgeData = awardBadge({
            id: game.id,
            title: game.title,
            series: game.badgeSeries,
            card: game.badgeCard,
            tier: game.badgeTier,
            stat: `Scored ${score}/${game.questions.length}`,
            seal,
            fact: game.questions[0].fact
          });
          closeModal("gameModal");
          openBadgeModal(badgeData);
        }
      });
    }

    drawQuestion();
  }

  // ---------- FREE VINTAGE MEMORY SCRAMBLE ENGINE ----------
  async function renderScrambleSelectors(era = "all") {
    const list = document.getElementById("scrambleSelectorList");
    list.innerHTML = "";

    const scenes = MEMORY_SCRAMBLES.filter((s) => era === "all" || s.era === era);
    for (const scene of scenes) {
      const url = await resolveImage(scene.image, scene.fallbackTheme);
      const btn = document.createElement("button");
      btn.className = `scene-choice ${scene.id === activeScramble.id ? "active" : ""}`;
      btn.innerHTML = `
        <div class="scene-thumb" style="background-image:url('${url}')"></div>
        <div class="scene-choice-meta">
          <span>${scene.era} · FREE</span>
          <strong>${scene.title}</strong>
        </div>
      `;
      btn.addEventListener("click", () => loadScrambleScene(scene));
      list.appendChild(btn);
    }
  }

  document.getElementById("scrambleEraFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    document.querySelectorAll("#scrambleEraFilters .filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderScrambleSelectors(btn.dataset.era);
  });

  async function loadScrambleScene(scene) {
    activeScramble = scene;
    stopScrambleTimer();
    scrambleMode = "preview";
    selectedTilePos = null;
    scrambleMoves = 0;
    scrambleSeconds = 0;

    document.getElementById("scrambleEraTag").textContent = `${scene.era} · 100% FREE`;
    document.getElementById("scrambleTitle").textContent = scene.title;
    document.getElementById("scrambleMoves").textContent = "0";
    document.getElementById("scrambleTimer").textContent = "00:00";
    document.getElementById("scrambleStatusText").textContent = "Study the scene, then hit Scramble!";
    document.getElementById("scrambleFactBox").classList.add("hidden");
    document.getElementById("scrambleCountdown").classList.add("hidden");

    const imgUrl = await resolveImage(scene.image, scene.fallbackTheme);
    const stage = document.getElementById("scrambleStage");
    stage.innerHTML = "";
    stage.className = "puzzle-stage preview-mode";
    stage.style.backgroundImage = `url("${imgUrl}")`;

    document.querySelectorAll(".scene-choice").forEach((el) => {
      el.classList.toggle("active", el.textContent.includes(scene.title));
    });
  }

  function stopScrambleTimer() {
    if (scrambleTimerId) {
      clearInterval(scrambleTimerId);
      scrambleTimerId = null;
    }
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  async function startMemoryScramble() {
    if (scrambleMode === "counting") return;
    stopScrambleTimer();
    await loadScrambleScene(activeScramble);

    scrambleMode = "counting";
    const countdownEl = document.getElementById("scrambleCountdown");
    countdownEl.classList.remove("hidden");
    let count = 3;
    countdownEl.textContent = `LOCK IN MEMORY: ${count}`;

    const interval = setInterval(async () => {
      count--;
      if (count > 0) {
        countdownEl.textContent = `LOCK IN MEMORY: ${count}`;
      } else {
        clearInterval(interval);
        countdownEl.classList.add("hidden");
        launchScrambledBoard();
      }
    }, 950);
  }

  async function launchScrambledBoard() {
    const n = parseInt(document.getElementById("scrambleGridSize").value, 10);
    const total = n * n;
    scrambleOrder = Array.from({ length: total }, (_, i) => i);

    do {
      for (let i = total - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [scrambleOrder[i], scrambleOrder[j]] = [scrambleOrder[j], scrambleOrder[i]];
      }
    } while (scrambleOrder.every((val, idx) => val === idx));

    scrambleMode = "playing";
    scrambleMoves = 0;
    scrambleSeconds = 0;
    document.getElementById("scrambleMoves").textContent = "0";
    document.getElementById("scrambleStatusText").textContent = "Tap two tiles to swap them!";

    scrambleTimerId = setInterval(() => {
      scrambleSeconds++;
      document.getElementById("scrambleTimer").textContent = formatTime(scrambleSeconds);
    }, 1000);

    drawScrambleTiles();
  }

  async function drawScrambleTiles() {
    const n = parseInt(document.getElementById("scrambleGridSize").value, 10);
    const stage = document.getElementById("scrambleStage");
    const imgUrl = await resolveImage(activeScramble.image, activeScramble.fallbackTheme);

    stage.className = "puzzle-stage";
    stage.style.backgroundImage = "none";
    stage.style.gridTemplateColumns = `repeat(${n}, 1fr)`;
    stage.style.gridTemplateRows = `repeat(${n}, 1fr)`;
    stage.innerHTML = "";

    scrambleOrder.forEach((pieceIdx, posIdx) => {
      const tile = document.createElement("div");
      tile.className = `puzzle-tile ${selectedTilePos === posIdx ? "selected" : ""}`;
      const origCol = pieceIdx % n;
      const origRow = Math.floor(pieceIdx / n);
      tile.style.backgroundImage = `url("${imgUrl}")`;
      tile.style.backgroundSize = `${n * 100}% ${n * 100}%`;
      tile.style.backgroundPosition = `${(origCol / (n - 1)) * 100}% ${(origRow / (n - 1)) * 100}%`;

      tile.addEventListener("click", () => handleTileTap(posIdx));
      stage.appendChild(tile);
    });
  }

  function handleTileTap(posIdx) {
    if (scrambleMode !== "playing") return;
    if (selectedTilePos === null) {
      selectedTilePos = posIdx;
      drawScrambleTiles();
      return;
    }
    if (selectedTilePos === posIdx) {
      selectedTilePos = null;
      drawScrambleTiles();
      return;
    }

    [scrambleOrder[selectedTilePos], scrambleOrder[posIdx]] = [scrambleOrder[posIdx], scrambleOrder[selectedTilePos]];
    selectedTilePos = null;
    scrambleMoves++;
    document.getElementById("scrambleMoves").textContent = scrambleMoves;

    if (scrambleOrder.every((val, idx) => val === idx)) {
      scrambleMode = "solved";
      stopScrambleTimer();
      drawScrambleTiles().then(() => {
        document.getElementById("scrambleStage").classList.add("solved");
      });
      document.getElementById("scrambleStatusText").textContent = "Memory Restored!";

      const factBox = document.getElementById("scrambleFactBox");
      factBox.classList.remove("hidden");
      factBox.innerHTML = `
        <strong>✦ VINTAGE FACT UNLOCKED:</strong> ${activeScramble.fact}
        <div style="margin-top:0.75rem;">
          <button id="claimScrambleBadgeBtn" class="btn btn-gold btn-sm">🏆 View &amp; Save My Personalized Badge</button>
        </div>
      `;

      const seal = scrambleMoves <= 14 ? "★ HEADLINER ★" : "CHROME FINISH";
      const badgeData = awardBadge({
        id: activeScramble.id,
        title: `${activeScramble.title} (Memory Scramble)`,
        series: activeScramble.badgeSeries,
        card: activeScramble.badgeCard,
        tier: "chrome",
        stat: `${scrambleMoves} Moves · ${formatTime(scrambleSeconds)}`,
        seal,
        fact: activeScramble.fact
      });

      factBox.querySelector("#claimScrambleBadgeBtn").addEventListener("click", () => openBadgeModal(badgeData));
    } else {
      drawScrambleTiles();
    }
  }

  document.getElementById("btnStartScramble").addEventListener("click", startMemoryScramble);
  document.getElementById("btnPreviewScene").addEventListener("click", () => loadScrambleScene(activeScramble));
  document.getElementById("scrambleGridSize").addEventListener("change", () => loadScrambleScene(activeScramble));

  // ---------- PERSONALIZED COLLECTOR'S BADGES (COMPACT HOME SUMMARY + PNG GENERATOR) ----------
  function awardBadge(badge) {
    const record = {
      ...badge,
      player: collectorName,
      earnedAt: new Date().toLocaleDateString()
    };
    earnedBadges[badge.id] = record;
    localStorage.setItem(STORAGE_KEYS.badges, JSON.stringify(earnedBadges));
    renderCollectorCase();
    return record;
  }

  function renderCollectorCase() {
    const totalBadges =
      MEMORY_SCRAMBLES.length +
      JUKEBOX_GAMES.filter((g) => g.type !== "coming-soon").length +
      VIP_COLLECTOR_TEASERS.length +
      6 + // Commercial Break badges (5 decades + completion)
      6 + // Sound Booth badges (5 decades + completion)
      6 + // Memory Lane badges (5 decades + completion)
      1; // Time Capsule badge

    const unlockedCount = Object.keys(earnedBadges).length;
    document.getElementById("navBadgeCount").textContent = unlockedCount;

    const totalSets = typeof THEMED_SETS !== "undefined" ? THEMED_SETS.length : 0;
    const completedSets = (typeof THEMED_SETS !== "undefined" ? THEMED_SETS : []).filter((s) => isSetComplete(s)).length;

    const grid = document.getElementById("collectorGrid");
    grid.style.gridTemplateColumns = "repeat(auto-fit, minmax(290px, 1fr))";
    grid.innerHTML = `
      <article class="collector-slot unlocked">
        <div>
          <span class="slot-series">🏆 YOUR TROPHY WALL</span>
          <h3 class="slot-title">${unlockedCount} of ${totalBadges} Badges Claimed</h3>
          <p class="slot-meta">Engraved for: <strong class="summary-player-name"></strong> · Save any earned plaque as a PNG social card.</p>
        </div>
        <a href="badges.html" class="btn btn-gold btn-sm">🏆 Open Full Badge Case →</a>
      </article>
      <article class="collector-slot" style="border-color:var(--neon-teal);box-shadow:0 0 18px rgba(24,230,220,0.18);">
        <div>
          <span class="slot-series" style="color:var(--neon-teal);">🎁 FREE COLLECTOR PDF SETS</span>
          <h3 class="slot-title">${completedSets} of ${totalSets} Sets Complete</h3>
          <p class="slot-meta">Beat all 3 games (Word Find, Crossword &amp; Quiz) in a set to unlock its free PDF guide.</p>
        </div>
        <a href="rewards.html" class="btn btn-neon-teal btn-sm">🎁 Open Free Gifts Page →</a>
      </article>
      ${isMember() ? "" : `
      <article class="collector-slot" style="border-color:var(--gold);border-style:dashed;box-shadow:0 0 18px rgba(255,179,44,0.16);">
        <div>
          <span class="slot-series" style="color:var(--gold-core,#ffb32c);">🔒 ALL-ACCESS PASS</span>
          <h3 class="slot-title">${totalSets} Complete Compendiums</h3>
          <p class="slot-meta">Every game and highlights PDF is free. Members also get the full uncut compendium for every set, member-only games, and Secret Vault badges — from $7/month.</p>
        </div>
        <a href="box-office.html" class="btn btn-neon-red btn-sm">🎟️ Visit the Box Office →</a>
      </article>`}
    `;
    grid.querySelector(".summary-player-name").textContent = collectorName;
  }

  function openBadgeModal(badgeData) {
    currentBadgeContext = { ...badgeData, player: collectorName };
    document.getElementById("modalPlayerNameInput").value = collectorName;
    document.getElementById("badgeShareFeedback").textContent = "";
    drawBadgeCanvas(currentBadgeContext);

    const bragText = `Just earned "${currentBadgeContext.title}" (${currentBadgeContext.stat}) on RetroDialInteractive.com! Think you can beat my retro score?`;
    document.getElementById("shareXBtn").href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(bragText)}&url=${encodeURIComponent("https://retrodialinteractive.com")}`;
    document.getElementById("shareFbBtn").href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent("https://retrodialinteractive.com")}`;

    let giftBanner = document.getElementById("badgeModalGiftBanner");
    if (!giftBanner) {
      giftBanner = document.createElement("div");
      giftBanner.id = "badgeModalGiftBanner";
      document.querySelector("#badgeModal .modal-badge").appendChild(giftBanner);
    }

    const completedSet = (typeof THEMED_SETS !== "undefined" ? THEMED_SETS : []).find(
      (s) => s.requiredGameIds.includes(badgeData.id) && isSetComplete(s)
    );

    if (completedSet) {
      giftBanner.className = "";
      giftBanner.style.cssText =
        "margin-top:1rem;padding:1rem;border-radius:8px;background:linear-gradient(135deg,#271d17,#14131d);border:2px solid var(--gold);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;";
      giftBanner.innerHTML = `
        <div>
          <span class="mono-tag">🎁 SET COMPLETE!</span>
          <strong style="display:block;">You unlocked: ${completedSet.giftTitle}</strong>
        </div>
        <button type="button" class="btn btn-gold btn-sm">🎁 Claim My Free PDF →</button>
      `;
      giftBanner.querySelector("button").addEventListener("click", () => {
        closeModal("badgeModal");
        openGiftModal(completedSet.id);
      });
    } else {
      giftBanner.className = "hidden";
      giftBanner.innerHTML = "";
    }

    let funnelBanner = document.getElementById("badgeModalFunnelBanner");
    if (!funnelBanner) {
      funnelBanner = document.createElement("div");
      funnelBanner.id = "badgeModalFunnelBanner";
      document.querySelector("#badgeModal .modal-badge").appendChild(funnelBanner);
    }
    const totalSets = (typeof THEMED_SETS !== "undefined" ? THEMED_SETS.length : 0);
    funnelBanner.innerHTML = completedSet
      ? funnelNudgeHtml(
          `Set complete! The full ${completedSet.title} compendium is members-only.`,
          `Your free highlights PDF is unlocked above. An All-Access pass adds the complete compendium for this set — and all ${totalSets} sets — from $7/month.`
        )
      : funnelNudgeHtml(
          "Nice win! Members collect the whole vault.",
          `Games stay free for everyone. An All-Access pass adds all ${totalSets} complete set compendiums, member-only games, and Secret Vault badges — from $7/month.`
        );
    wireFunnelDismiss(funnelBanner);

    openModal("badgeModal");
  }

  function drawBadgeCanvas(data) {
    const canvas = document.getElementById("badgeCanvas");
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#120f1e");
    bg.addColorStop(0.5, "#1d1730");
    bg.addColorStop(1, "#09080e");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const isGold = data.tier === "gold";
    const accent = isGold ? "#ffb32c" : "#18e6dc";
    ctx.strokeStyle = "#8a92a3";
    ctx.lineWidth = 10;
    ctx.strokeRect(18, 18, W - 36, H - 36);

    ctx.save();
    ctx.strokeStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 18;
    ctx.lineWidth = 3;
    ctx.strokeRect(32, 32, W - 64, H - 64);
    ctx.restore();

    ctx.save();
    ctx.fillStyle = "#0e0d15";
    ctx.beginPath();
    ctx.arc(165, H / 2, 106, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#4b5163";
    for (let r = 56; r <= 96; r += 10) {
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(165, H / 2, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = isGold ? "#ffb32c" : "#d0d7e3";
    ctx.beginPath();
    ctx.arc(165, H / 2, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#09080e";
    ctx.beginPath();
    ctx.arc(165, H / 2, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = "bold 20px sans-serif";
    ctx.fillStyle = "#161311";
    ctx.textAlign = "center";
    ctx.fillText("RD", 165, H / 2 - 18);
    ctx.restore();

    ctx.fillStyle = accent;
    ctx.font = "bold 18px monospace";
    ctx.fillText(`RETRO DIAL INTERACTIVE · ${data.series.toUpperCase()}`, 305, 86);

    ctx.fillStyle = "#b5b0c4";
    ctx.font = "bold 16px monospace";
    ctx.fillText(data.card.toUpperCase(), 305, 116);

    ctx.fillStyle = "#f3ead3";
    ctx.fillRect(305, 142, 530, 82);
    ctx.strokeStyle = "#6b7282";
    ctx.lineWidth = 3;
    ctx.strokeRect(305, 142, 530, 82);

    ctx.fillStyle = "#8a162b";
    ctx.font = "bold 14px monospace";
    ctx.fillText("OFFICIAL COLLECTOR PLAQUE ISSUED TO:", 324, 168);

    ctx.fillStyle = "#161311";
    ctx.font = "bold 36px sans-serif";
    ctx.fillText((data.player || "Retro Legend").toUpperCase(), 324, 208);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 28px sans-serif";
    ctx.fillText(data.title.slice(0, 42), 305, 276);

    ctx.fillStyle = "#ffb32c";
    ctx.font = "bold 21px monospace";
    ctx.fillText(`${data.stat}  |  ${data.seal}`, 305, 318);

    ctx.fillStyle = "#c9c4d6";
    ctx.font = "16px sans-serif";
    wrapCanvasText(ctx, `Fact Unlocked: ${data.fact}`, 305, 368, 520, 22);

    ctx.fillStyle = accent;
    ctx.font = "bold 18px monospace";
    ctx.fillText("PLAY & COLLECT AT RETRODIALINTERACTIVE.COM", 305, 458);
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(" ");
    let line = "";
    let lines = 0;
    for (let i = 0; i < words.length; i++) {
      const testLine = line + words[i] + " ";
      if (ctx.measureText(testLine).width > maxWidth && i > 0) {
        ctx.fillText(line, x, y);
        line = words[i] + " ";
        y += lineHeight;
        lines++;
        if (lines >= 2) break;
      } else {
        line = testLine;
      }
    }
    if (lines < 3) ctx.fillText(line, x, y);
  }

  document.getElementById("modalUpdateNameBtn").addEventListener("click", () => {
    const val = document.getElementById("modalPlayerNameInput").value.trim();
    collectorName = val || "Retro Legend";
    localStorage.setItem(STORAGE_KEYS.name, collectorName);
    document.getElementById("collectorNameInput").value = collectorName;
    if (currentBadgeContext) {
      currentBadgeContext.player = collectorName;
      earnedBadges[currentBadgeContext.id] = currentBadgeContext;
      localStorage.setItem(STORAGE_KEYS.badges, JSON.stringify(earnedBadges));
      drawBadgeCanvas(currentBadgeContext);
      renderCollectorCase();
    }
  });

  document.getElementById("downloadBadgeBtn").addEventListener("click", () => {
    const canvas = document.getElementById("badgeCanvas");
    const link = document.createElement("a");
    const slug = (currentBadgeContext?.id || "retro-badge").replace(/[^a-z0-9-]/gi, "");
    link.download = `retrodial-${slug}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    document.getElementById("badgeShareFeedback").textContent = "PNG plaque saved—ready to post on social media!";
  });

  document.getElementById("copyBragBtn").addEventListener("click", async () => {
    if (!currentBadgeContext) return;
    const text = `Just unlocked "${currentBadgeContext.title}" (${currentBadgeContext.stat} · ${currentBadgeContext.seal}) stamped for ${collectorName} at https://retrodialinteractive.com — think you can top it?`;
    try {
      await navigator.clipboard.writeText(text);
      document.getElementById("badgeShareFeedback").textContent = "Brag text copied! Paste straight into Facebook, Instagram, or X.";
    } catch {
      document.getElementById("badgeShareFeedback").textContent = text;
    }
  });

  // ---------- STORY VAULT ----------
  function renderStories() {
    const grid = document.getElementById("storiesGrid");
    grid.innerHTML = "";
    STORY_ARTICLES.forEach((art) => {
      const card = document.createElement("article");
      card.className = "story-card";
      card.innerHTML = `
        <div>
          <span class="mono-tag">${art.category} · ${art.readTime}</span>
          <h3>${art.title}</h3>
          <p>${art.teaser}</p>
        </div>
        <button class="btn btn-neon-red btn-sm read-story-btn" data-story-id="${art.id}">📖 Read Full Story →</button>
      `;
      grid.appendChild(card);
    });

    grid.querySelectorAll(".read-story-btn").forEach((btn) => {
      btn.addEventListener("click", () => openStoryModal(btn.dataset.storyId));
    });
  }

  function openStoryModal(storyId) {
    const art = STORY_ARTICLES.find((a) => a.id === storyId);
    if (!art) return;

    document.getElementById("modalStoryMeta").textContent = `${art.category} · ${art.readTime}`;
    document.getElementById("modalStoryTitle").textContent = art.title;

    const body = document.getElementById("modalStoryBody");
    body.innerHTML = art.body.map((p) => `<p>${p}</p>`).join("");

    if (art.relatedGameId) {
      const btn = document.createElement("button");
      btn.className = "btn btn-neon-teal btn-sm";
      btn.textContent = "▶ Play Matching Jukebox Game";
      btn.addEventListener("click", () => {
        closeModal("storyModal");
        openJukeboxGame(art.relatedGameId);
      });
      body.appendChild(btn);
    }

    openModal("storyModal");
  }

  // ---------- NEWSLETTER (GOOGLE SHEETS + APPS SCRIPT) ----------
  document.getElementById("newsletterForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const emailInput = document.getElementById("newsletterEmail");
    const msgEl = document.getElementById("newsletterMsg");
    const submitBtn = e.target.querySelector("button[type='submit']");
    const email = emailInput.value.trim();
    if (!email) return;

    submitBtn.disabled = true;
    submitBtn.textContent = "📻 Tuning In...";
    msgEl.textContent = "";

    try {
      const res = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: new URLSearchParams({ email })
      });

      if (res.ok) {
        const data = await res.json().catch(() => ({ ok: true }));
        if (data.ok !== false) {
          msgEl.textContent = `You're tuned in! (${email}) Check your inbox for your welcome email!`;
          e.target.reset();
        } else {
          msgEl.textContent = "Signal static—please try again in a moment!";
        }
      } else {
        msgEl.textContent = "Signal static—please try again in a moment!";
      }
    } catch {
      msgEl.textContent = "Signal static—please check your connection and try again.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "📻 Tune Me In Free";
    }
  });

  // ---------- MODAL HELPERS ----------
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("hidden");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => closeModal(el.dataset.closeModal));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      ["gameModal", "storyModal", "badgeModal", "giftUnlockModal"].forEach(closeModal);
    }
  });

  // ---------- BOOT ----------
  initHeaderAndName();
  initHeroBackdrop();
  renderJukebox();
  renderThemedSets();
  renderScrambleSelectors("all");
  loadScrambleScene(activeScramble);
  renderStories();

  const params = new URLSearchParams(window.location.search);
  const autoPlayId = params.get("play");
  if (autoPlayId) {
    setTimeout(() => openJukeboxGame(autoPlayId), 150);
  }

  // Deep link from a show landing page (shows/<set-id>.html):
  // index.html?show=<set-id> resets filters, scrolls to the set's cards,
  // and glow-highlights them — same behavior as the Jump dropdown.
  // An unknown show id is a no-op.
  const deepLinkShowId = params.get("show");
  if (deepLinkShowId && THEMED_SETS.some((s) => s.id === deepLinkShowId)) {
    setTimeout(() => jumpToShow(deepLinkShowId), 150);
  }
})();