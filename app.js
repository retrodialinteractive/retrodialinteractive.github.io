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

    // Site-wide Member Lounge button + Footer Member Login link
    const memberTier = localStorage.getItem("rdi_member_tier");
    const navActionBtn = document.querySelector(".nav-actions a.btn-gold");
    if (navActionBtn && (memberTier === "vip" || memberTier === "backstage")) {
      navActionBtn.href = "members.html";
      navActionBtn.textContent = memberTier === "vip" ? "★ VIP Lounge" : "🎟️ Backstage Lounge";
    }
    const footerLinks = document.querySelector(".footer-links");
    if (footerLinks && !footerLinks.querySelector('a[href="members.html"]')) {
      const mLink = document.createElement("a");
      mLink.href = "members.html";
      mLink.textContent = "Member Login";
      footerLinks.appendChild(mLink);
    }
  }

  // ---------- THEMED SETS & EMAIL-TO-UNLOCK GIFT SYSTEM ----------
  function ensureSetContainersAndModal() {
    if (!document.getElementById("jukeboxSetsBar")) {
      const jukeboxCab = document.querySelector(".jukebox-cabinet");
      const bar = document.createElement("div");
      bar.id = "jukeboxSetsBar";
      bar.style.marginBottom = "1.25rem";
      jukeboxCab.parentNode.insertBefore(bar, jukeboxCab);
    }

    if (!document.getElementById("collectorSetsBar")) {
      const colGrid = document.getElementById("collectorGrid");
      const bar = document.createElement("div");
      bar.id = "collectorSetsBar";
      bar.style.marginBottom = "1.4rem";
      colGrid.parentNode.insertBefore(bar, colGrid);
    }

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

          <p id="giftFormMsg" class="saved-msg" aria-live="polite"></p>

          <div id="giftDownloadReady" class="hidden" style="background:var(--marquee-ivory);color:var(--ink-dark);padding:1.15rem;border-radius:8px;border:2.5px solid var(--neon-teal);margin-top:0.85rem;">
            <strong style="display:block;font-size:1rem;margin-bottom:0.45rem;">★ Your Collector's Guide Is Ready!</strong>
            <a id="giftDownloadLink" href="#" target="_blank" rel="noopener" download class="btn btn-neon-red">⬇ Download Your Free PDF Guide</a>
          </div>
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

  function renderThemedSets() {
    if (typeof THEMED_SETS === "undefined" || !THEMED_SETS.length) return;
    ensureSetContainersAndModal();

    const buildBannerHtml = (setObj) => {
      const doneCount = setObj.requiredGameIds.filter((id) => Boolean(earnedBadges[id])).length;
      const totalCount = setObj.requiredGameIds.length;
      const complete = doneCount === totalCount;

      const pillsHtml = setObj.requiredGameIds
        .map((gid) => {
          const g = JUKEBOX_GAMES.find((x) => x.id === gid);
          const label = g ? `${g.code}: ${g.title}` : gid;
          const done = Boolean(earnedBadges[gid]);
          return `<button type="button" class="filter-btn ${done ? "active" : ""} set-jump-game-btn" data-game-id="${gid}" style="${done ? "border-color:var(--neon-teal);background:rgba(24,230,220,0.16);" : ""}">${done ? "✓" : "▶"} ${label}</button>`;
        })
        .join("");

      return `
        <div style="background:linear-gradient(135deg,#1d1429,#111822);border:2.5px solid ${complete ? "var(--gold)" : "var(--neon-teal)"};border-radius:12px;padding:1.15rem 1.35rem;box-shadow:0 0 24px ${complete ? "rgba(255,179,44,0.28)" : "rgba(24,230,220,0.16)"};">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.85rem;">
            <div>
              <span class="mono-tag">${complete ? "★ SET COMPLETE · GIFT UNLOCKED!" : `🎁 SET PROGRESS: ${doneCount} OF ${totalCount} COMPLETE`}</span>
              <h3 style="font-family:var(--font-marquee);font-size:1.75rem;margin:0.15rem 0;letter-spacing:0.03em;">${setObj.title}</h3>
              <p style="margin:0;font-size:0.9rem;color:var(--text-muted);">${setObj.subtitle}</p>
            </div>
            <div>
              ${
                complete
                  ? `<button type="button" class="btn btn-gold open-gift-btn" data-set-id="${setObj.id}">🎁 Claim Free PDF Guide</button>`
                  : `<span class="mono-tag" style="border:1px solid var(--gold);padding:0.4rem 0.75rem;border-radius:6px;">Reward: ${setObj.giftTitle}</span>`
              }
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:0.85rem;">${pillsHtml}</div>
        </div>
      `;
    };

    const html = THEMED_SETS.map(buildBannerHtml).join("");
    ["jukeboxSetsBar", "collectorSetsBar"].forEach((barId) => {
      const el = document.getElementById(barId);
      el.innerHTML = html;
      el.querySelectorAll(".set-jump-game-btn").forEach((b) => {
        b.addEventListener("click", () => openJukeboxGame(b.dataset.gameId));
      });
      el.querySelectorAll(".open-gift-btn").forEach((b) => {
        b.addEventListener("click", () => openGiftModal(b.dataset.setId));
      });
    });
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
  function renderJukebox(filter = "all") {
    const grid = document.getElementById("jukeboxGrid");
    grid.innerHTML = "";

    const items = JUKEBOX_GAMES.filter((g) => {
      if (filter === "all") return true;
      return g.category === filter || g.type === filter;
    });

    items.forEach((game) => {
      const card = document.createElement("article");
      card.className = "jukebox-strip";

      const isSoon = game.type === "coming-soon";
      const typeLabel = game.type === "wordfind" ? "WORD FIND" : game.type === "quiz" ? "TRIVIA QUIZ" : "COMING SOON";

      card.innerHTML = `
        <div>
          <div class="strip-top">
            <span class="strip-code">${game.code}</span>
            <span class="strip-cat">${game.category} · ${typeLabel}</span>
          </div>
          <h3 class="strip-title">${game.title}</h3>
          <p class="strip-blurb">${game.blurb}</p>
        </div>
        <div>
          <div class="strip-badge-note">🏆 Awards: ${game.badgeSeries} (${game.badgeCard})</div>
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

  document.getElementById("jukeboxFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    document.querySelectorAll("#jukeboxFilters .filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderJukebox(btn.dataset.filter);
  });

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

    document.getElementById("modalGameMeta").textContent = `${game.code} · ${game.category} · ${game.era}`;
    document.getElementById("modalGameTitle").textContent = game.title;

    const body = document.getElementById("modalGameBody");
    body.innerHTML = "";

    if (game.type === "wordfind") {
      renderWordFindModal(game, body);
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

  // ---------- PERSONALIZED COLLECTOR'S BADGES & PNG GENERATOR ----------
  function awardBadge(badge) {
    const record = {
      ...badge,
      player: collectorName,
      earnedAt: new Date().toLocaleDateString()
    };
    earnedBadges[badge.id] = record;
    localStorage.setItem(STORAGE_KEYS.badges, JSON.stringify(earnedBadges));
    renderCollectorCase();
    renderThemedSets();
    return record;
  }

  function renderCollectorCase() {
    const grid = document.getElementById("collectorGrid");
    grid.innerHTML = "";

    const allPossible = [
      ...MEMORY_SCRAMBLES.map((s) => ({
        id: s.id,
        title: s.title,
        series: s.badgeSeries,
        card: s.badgeCard,
        source: "Free Memory Scramble"
      })),
      ...JUKEBOX_GAMES.filter((g) => g.type !== "coming-soon").map((g) => ({
        id: g.id,
        title: g.title,
        series: g.badgeSeries,
        card: g.badgeCard,
        source: `Jukebox ${g.code}`
      })),
      ...VIP_COLLECTOR_TEASERS.map((v) => ({
        id: v.id,
        title: v.title,
        series: v.badgeSeries,
        card: v.badgeCard,
        source: v.note
      }))
    ];

    const unlockedCount = Object.keys(earnedBadges).length;
    document.getElementById("navBadgeCount").textContent = unlockedCount;

    allPossible.forEach((slot) => {
      const earned = earnedBadges[slot.id];
      const div = document.createElement("article");
      div.className = `collector-slot ${earned ? "unlocked" : "locked"}`;

      if (earned) {
        div.innerHTML = `
          <div>
            <span class="slot-series">${earned.series} · ${earned.card}</span>
            <h3 class="slot-title">🏆 ${slot.title}</h3>
            <p class="slot-meta">Issued to: <strong class="slot-player"></strong></p>
            <p class="slot-meta">${earned.stat} · ${earned.seal}</p>
          </div>
          <button class="btn btn-gold btn-sm open-earned-badge-btn">⬇ View / Share Plaque</button>
        `;
        div.querySelector(".slot-player").textContent = collectorName;
        div.querySelector(".open-earned-badge-btn").addEventListener("click", () => {
          openBadgeModal({ ...earned, player: collectorName });
        });
      } else {
        div.innerHTML = `
          <div>
            <span class="slot-series">${slot.series} · ${slot.card}</span>
            <h3 class="slot-title">🔒 ${slot.title}</h3>
            <p class="slot-meta">Locked · Earn in ${slot.source}</p>
          </div>
          <span class="mono-tag" style="color:var(--text-muted);">Empty Collector Slot</span>
        `;
      }
      grid.appendChild(div);
    });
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

  // ---------- STRIPE CHECKOUT HANDLER ----------
  document.querySelectorAll(".stripe-checkout-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tier = btn.dataset.tier;
      const hasBumps =
        document.getElementById("bumpWordBook").checked ||
        document.getElementById("bumpCheatSheet").checked;

      let url = "";
      if (tier === "backstage") {
        url = hasBumps ? STRIPE_CONFIG.backstageWithBumps : STRIPE_CONFIG.backstageBase;
      } else {
        url = hasBumps ? STRIPE_CONFIG.vipWithBumps : STRIPE_CONFIG.vipBase;
      }

      if (!url || url.includes("YOUR_")) {
        document.getElementById("stripeModalText").textContent =
          `Open data.js and paste your live Stripe Payment Link into STRIPE_CONFIG.${tier}${hasBumps ? "WithBumps" : "Base"} to send buyers straight to Stripe Checkout.`;
        openModal("stripeModal");
      } else {
        window.open(url, "_blank", "noopener");
      }
    });
  });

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
    document.getElementById(id).classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    document.getElementById(id).classList.add("hidden");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => closeModal(el.dataset.closeModal));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      ["gameModal", "storyModal", "badgeModal", "stripeModal", "giftUnlockModal"].forEach(closeModal);
    }
  });

  // ---------- BOOT ----------
  initHeaderAndName();
  initHeroBackdrop();
  renderJukebox("all");
  renderThemedSets();
  renderScrambleSelectors("all");
  loadScrambleScene(activeScramble);
  renderCollectorCase();
  renderStories();
})();