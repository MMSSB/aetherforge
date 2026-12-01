/**
 * AetherForge — Modular Asset Catalog (assets.js)
 * ------------------------------------------------
 * All Frames, Backgrounds, and Artworks point to real local image files in:
 *  - /assets/*.png (Card Frames)
 *  - /assets/backgrounds/*.jpg (Web-sourced high-res Backgrounds)
 *  - /assets/artworks/*.jpg (Web-sourced high-res Artworks)
 * Plus global window.registerCardAsset(name, category, src, options).
 */

(function () {
  "use strict";

  function resolveAssetSrc(src) {
    if (!src || typeof src !== "string") return "";
    if (src.startsWith("data:") || src.startsWith("blob:") || /^https?:\/\//i.test(src)) {
      return src;
    }
    // Always resolve /assets/... relative to current directory so GitHub Pages
    // subpaths (https://user.github.io/repo/dashboard.html), root domains,
    // localhost, and file:// all load frames & assets cleanly.
    const relativePath = src.replace(/^\/+/, "");
    return "./" + relativePath.split("/").map((seg) => encodeURIComponent(seg)).join("/");
  }

  /* ==================== 1. CARD FRAMES (/assets/*.png) ==================== */
  window.CARD_FRAMES = [
    {
      id: "frame-ancient-egyptian",
      name: "Ancient Egyptian Scarab",
      category: "Mythic",
      src: "/assets/Ancient Egyptian Stone & Golden Scarab Frame.png",
      matchedBgId: "bg-egyptian-pyramids",
      artSlot: { x: 86, y: 120, w: 578, h: 480 }
    },
    {
      id: "frame-antique-gold",
      name: "Antique Gold Relic",
      category: "Relic",
      src: "/assets/Antique Gold & Bronze Relic Frame.png",
      matchedBgId: "bg-antique-ruins",
      artSlot: { x: 88, y: 122, w: 574, h: 475 }
    },
    {
      id: "frame-cybernetic-neon",
      name: "Cybernetic Titanium Neon",
      category: "Sci-Fi",
      src: "/assets/Cybernetic Titanium & Cyan Neon Frame.png",
      matchedBgId: "bg-cyberpunk-neon",
      artSlot: { x: 82, y: 118, w: 586, h: 486 }
    },
    {
      id: "frame-divine-marble",
      name: "Divine Marble & Wings",
      category: "Celestial",
      src: "/assets/Divine White Marble & Golden Angel Wings Frame.png",
      matchedBgId: "bg-celestial-sky",
      artSlot: { x: 92, y: 125, w: 566, h: 470 }
    },
    {
      id: "frame-full-art-gold",
      name: "Full-Art Borderless Gold",
      category: "Full-Art",
      src: "/assets/Full-Art Borderless Gold Rim Frame.png",
      matchedBgId: "bg-astral-nebula",
      artSlot: { x: 36, y: 36, w: 678, h: 978 }
    },
    {
      id: "frame-gothic-obsidian",
      name: "Gothic Obsidian & Skull",
      category: "Shadow",
      src: "/assets/Gothic Obsidian & Crimson Skull Frame.png",
      matchedBgId: "bg-gothic-bloodmoon",
      artSlot: { x: 88, y: 122, w: 574, h: 476 }
    },
    {
      id: "frame-royal-sapphire",
      name: "Royal Sapphire Frost",
      category: "Elemental",
      src: "/assets/Royal Sapphire & Silver Frost Crystal Frame.png",
      matchedBgId: "bg-frozen-glacier",
      artSlot: { x: 88, y: 122, w: 574, h: 476 }
    },
    {
      id: "frame-shadow-vines",
      name: "Shadow Vines & Amethyst",
      category: "Arcane",
      src: "/assets/Shadow Vines & Amethyst Crystal Frame.png",
      matchedBgId: "bg-amethyst-aurora",
      artSlot: { x: 88, y: 122, w: 574, h: 476 }
    },
    {
      id: "frame-volcanic-magma",
      name: "Volcanic Magma & Ember",
      category: "Elemental",
      src: "/assets/Volcanic Magma & Ember Cracks Frame.png",
      matchedBgId: "bg-volcanic-lava",
      artSlot: { x: 88, y: 122, w: 574, h: 476 }
    }
  ];

  /* ==================== 2. REAL WEB-SOURCED BACKGROUNDS (/assets/backgrounds/*.jpg) ==================== */
  window.CARD_BACKGROUNDS = [
    { id: "bg-astral-nebula", name: "Carina Astral Nebula", category: "Frame-Match", src: "/assets/backgrounds/bg-astral-nebula.jpg" },
    { id: "bg-egyptian-pyramids", name: "Giza Pyramids Sunset", category: "Frame-Match", src: "/assets/backgrounds/bg-egyptian-pyramids.jpg" },
    { id: "bg-volcanic-lava", name: "Volcanic Lava Eruption", category: "Frame-Match", src: "/assets/backgrounds/bg-volcanic-lava.jpg" },
    { id: "bg-frozen-glacier", name: "Sapphire Ice Cave", category: "Frame-Match", src: "/assets/backgrounds/bg-frozen-glacier.jpg" },
    { id: "bg-cyberpunk-neon", name: "Shinjuku Cyber Neon", category: "Frame-Match", src: "/assets/backgrounds/bg-cyberpunk-neon.jpg" },
    { id: "bg-amethyst-aurora", name: "Amethyst Aurora Sky", category: "Frame-Match", src: "/assets/backgrounds/bg-amethyst-aurora.jpg" },
    { id: "bg-gothic-bloodmoon", name: "Gothic Blood Moon", category: "Frame-Match", src: "/assets/backgrounds/bg-gothic-bloodmoon.jpg" },
    { id: "bg-celestial-sky", name: "Celestial Sunbeams", category: "Frame-Match", src: "/assets/backgrounds/bg-celestial-sky.jpg" },
    { id: "bg-antique-ruins", name: "Angkor Ancient Ruins", category: "Frame-Match", src: "/assets/backgrounds/bg-antique-ruins.jpg" },
    { id: "bg-emerald-forest", name: "Emerald Forest Rays", category: "Elemental", src: "/assets/backgrounds/bg-emerald-forest.jpg" },
    { id: "bg-storm-tempest", name: "Lightning Storm Sky", category: "Elemental", src: "/assets/backgrounds/bg-storm-tempest.jpg" },
    { id: "bg-cosmic-starfield", name: "Milky Way Starfield", category: "Cosmic", src: "/assets/backgrounds/bg-cosmic-starfield.jpg" }
  ];

  /* ==================== 3. REAL WEB-SOURCED ARTWORKS (/assets/artworks/*.jpg) ==================== */
  window.CARD_ARTWORKS = [
    { id: "art-dragon-slayer", name: "Dragon Slayer Knight", category: "Character", src: "/assets/artworks/art-dragon-slayer.jpg" },
    { id: "art-iron-knight", name: "15th-Century Paladin", category: "Character", src: "/assets/artworks/art-iron-knight.jpg" },
    { id: "art-arcane-wizard", name: "Merlin the Archmage", category: "Character", src: "/assets/artworks/art-arcane-wizard.jpg" },
    { id: "art-divine-archangel", name: "Archangel Michael", category: "Character", src: "/assets/artworks/art-divine-archangel.jpg" },
    { id: "art-anubis-guardian", name: "Golden Anubis Relic", category: "Relic", src: "/assets/artworks/art-anubis-guardian.jpg" },
    { id: "art-crimson-samurai", name: "Crimson Shogun Armor", category: "Character", src: "/assets/artworks/art-crimson-samurai.jpg" },
    { id: "art-frost-valkyrie", name: "Norse Valkyrie", category: "Character", src: "/assets/artworks/art-frost-valkyrie.jpg" },
    { id: "art-imperial-dragon", name: "Mythic Peri & Dragon", category: "Spell", src: "/assets/artworks/art-imperial-dragon.jpg" },
    { id: "art-abyssal-kraken", name: "Abyssal Sea Kraken", category: "Character", src: "/assets/artworks/art-abyssal-kraken.jpg" },
    { id: "art-obsidian-citadel", name: "Misty Mountain Citadel", category: "Spell", src: "/assets/artworks/art-obsidian-citadel.jpg" },
    { id: "art-royal-crown", name: "Crown of the Andes", category: "Relic", src: "/assets/artworks/art-royal-crown.jpg" },
    { id: "art-solar-phoenix", name: "Celestial Crater", category: "Spell", src: "/assets/artworks/art-solar-phoenix.jpg" }
  ];

  /* ==================== 4. ONE-CLICK CARD ARCHETYPE TEMPLATES ==================== */
  window.CARD_TEMPLATES = [
    {
      id: "tpl-arcane-wizard",
      name: "Astral Archmage",
      frameId: "frame-shadow-vines",
      bgId: "bg-amethyst-aurora",
      artId: "art-arcane-wizard",
      title: "AETHER ARCHMAGE",
      mana: "7",
      typeLine: "MYTHIC CREATURE — WIZARD",
      ability: "Arcane Surge: Draw two cards and deal\n3 astral damage to any target.",
      stats: "8 / 7",
      finish: "astral"
    },
    {
      id: "tpl-dragon-slayer",
      name: "Volcanic Slayer",
      frameId: "frame-volcanic-magma",
      bgId: "bg-volcanic-lava",
      artId: "art-dragon-slayer",
      title: "DRAKE SLAYER",
      mana: "8",
      typeLine: "LEGENDARY KNIGHT — HERO",
      ability: "Magma Strike: Deals double damage to\nDragons and Elemental creatures.",
      stats: "10 / 8",
      finish: "embers"
    },
    {
      id: "tpl-frost-valkyrie",
      name: "Frost Valkyrie",
      frameId: "frame-royal-sapphire",
      bgId: "bg-frozen-glacier",
      artId: "art-frost-valkyrie",
      title: "GLACIAL VALKYRIE",
      mana: "6",
      typeLine: "ELEMENTAL WARRIOR — NORSE",
      ability: "Permafrost Ward: Freeze target foe;\nit cannot attack next turn.",
      stats: "7 / 8",
      finish: "ice"
    },
    {
      id: "tpl-egyptian-relic",
      name: "Anubis Guardian",
      frameId: "frame-ancient-egyptian",
      bgId: "bg-egyptian-pyramids",
      artId: "art-anubis-guardian",
      title: "ANUBIS SUNKEEPER",
      mana: "7",
      typeLine: "MYTHIC DEITY — RELIC",
      ability: "Sands of Eternity: Revive one fallen ally\nfrom your Deck with +3/+3.",
      stats: "8 / 9",
      finish: "gold"
    },
    {
      id: "tpl-crimson-samurai",
      name: "Cyber Shogun",
      frameId: "frame-cybernetic-neon",
      bgId: "bg-cyberpunk-neon",
      artId: "art-crimson-samurai",
      title: "NEON SHOGUN",
      mana: "5",
      typeLine: "CYBERNETIC SAMURAI — STRIKER",
      ability: "First Strike: Bypasses shields and deals\n+2 damage on counterattacks.",
      stats: "7 / 6",
      finish: "prism"
    },
    {
      id: "tpl-obsidian-citadel",
      name: "Gothic Citadel",
      frameId: "frame-gothic-obsidian",
      bgId: "bg-gothic-bloodmoon",
      artId: "art-obsidian-citadel",
      title: "BLOOD MOON CITADEL",
      mana: "6",
      typeLine: "SHADOW FORTRESS — LAND",
      ability: "Dark Tribute: Summon a 3/3 Obsidian\nWraith at the start of each turn.",
      stats: "0 / 12",
      finish: "rainbow"
    },
    {
      id: "tpl-royal-relic",
      name: "Royal Relic",
      frameId: "frame-antique-gold",
      bgId: "bg-antique-ruins",
      artId: "art-royal-crown",
      title: "CROWN OF SOVEREIGNS",
      mana: "4",
      typeLine: "LEGENDARY ARTIFACT — RELIC",
      ability: "Imperial Decree: All allied creatures\ngain +2/+2 and Ward.",
      stats: "★ / ★",
      finish: "gold"
    }
  ];

  /* ==================== ONE-LINE GLOBAL ASSET HELPER ==================== */
  window.registerCardAsset = function registerCardAsset(name, category, src, options) {
    if (!name || !src) {
      console.warn("[AetherForge] registerCardAsset requires (name, category, src).");
      return null;
    }
    const cleanCat = (category || "Artwork").trim();
    const isFrame = /^frames?$/i.test(cleanCat) || (options && options.isFrame);
    const isBg = /^backgrounds?$/i.test(cleanCat) || (options && options.isBackground);
    const prefix = isFrame ? "frame-" : isBg ? "bg-" : "art-";
    const id = prefix +
      name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") +
      "-" + Math.random().toString(36).slice(2, 6);

    const entry = {
      id,
      name: String(name).trim(),
      category: (isFrame || isBg) ? ((options && options.subCategory) || "Custom") : cleanCat,
      src: String(src).trim()
    };

    if (isFrame) {
      entry.artSlot = (options && options.artSlot) || { x: 88, y: 122, w: 574, h: 476 };
      window.CARD_FRAMES.push(entry);
    } else if (isBg) {
      window.CARD_BACKGROUNDS.push(entry);
    } else {
      window.CARD_ARTWORKS.push(entry);
    }

    if (typeof window.dispatchEvent === "function") {
      window.dispatchEvent(new CustomEvent("aetherforge:assets-updated", { detail: { entry, isFrame, isBg } }));
    }
    return entry;
  };

  /* ==================== SHARED INDEXEDDB + LOCALSTORAGE DECK & AUTOSAVE PERSISTENCE ==================== */
  const DECK_DB_NAME = "AetherForgeDB_v2";
  const DECK_STORE = "deck";
  const AUTOSAVE_STORE = "autosave";
  const DECK_LS_KEY = "aetherforge_deck_v1";
  const AUTOSAVE_LS_KEY = "aetherforge_autosave_v1";

  function openDeckDb() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === "undefined") { reject(new Error("No IndexedDB")); return; }
      const req = indexedDB.open(DECK_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(DECK_STORE)) {
          db.createObjectStore(DECK_STORE, { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains(AUTOSAVE_STORE)) {
          db.createObjectStore(AUTOSAVE_STORE, { keyPath: "key" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function readLsDeck() {
    try {
      const raw = localStorage.getItem(DECK_LS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) { return []; }
  }

  function mirrorLsDeck(cards) {
    try { localStorage.setItem("aetherforge_deck_count_v1", String(cards.length)); } catch (_) {}
    try { localStorage.setItem(DECK_LS_KEY, JSON.stringify(cards)); } catch (_) {
      // If full cards exceed 5MB localStorage limit, store lightweight index in localStorage while IndexedDB holds full cards!
      try {
        const light = cards.map((c) => ({ id: c.id, title: c.title, savedAt: c.savedAt, preview: c.preview || "", layerCount: (c.layers || []).length }));
        localStorage.setItem(DECK_LS_KEY, JSON.stringify(light));
      } catch (__) {}
    }
  }

  window.AetherDeckDB = {
    async getAll() {
      const lsCards = readLsDeck();
      try {
        const db = await openDeckDb();
        const idbCards = await new Promise((resolve, reject) => {
          const tx = db.transaction(DECK_STORE, "readonly");
          const req = tx.objectStore(DECK_STORE).getAll();
          req.onsuccess = () => resolve(req.result || []);
          req.onerror = () => reject(req.error);
        });
        // Merge by id (IndexedDB wins because it always has full layers)
        const map = new Map();
        lsCards.forEach((c) => { if (c && c.id) map.set(c.id, c); });
        idbCards.forEach((c) => { if (c && c.id) map.set(c.id, c); });
        const merged = Array.from(map.values()).sort((a, b) => (b.savedTs || 0) - (a.savedTs || 0));
        try { localStorage.setItem("aetherforge_deck_count_v1", String(merged.length)); } catch (_) {}
        return merged;
      } catch (_) {
        return lsCards;
      }
    },

    async saveCard(card) {
      if (!card || !card.id) return false;
      if (!card.savedTs) card.savedTs = Date.now();
      let savedInIdb = false;
      try {
        const db = await openDeckDb();
        await new Promise((resolve, reject) => {
          const tx = db.transaction(DECK_STORE, "readwrite");
          tx.objectStore(DECK_STORE).put(card);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
        savedInIdb = true;
      } catch (_) {}

      const all = await this.getAll();
      if (!all.some((c) => c.id === card.id)) all.unshift(card);
      mirrorLsDeck(all);
      return savedInIdb || true;
    },

    async deleteCard(id) {
      try {
        const db = await openDeckDb();
        await new Promise((resolve, reject) => {
          const tx = db.transaction(DECK_STORE, "readwrite");
          tx.objectStore(DECK_STORE).delete(id);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      } catch (_) {}
      const remaining = (await this.getAll()).filter((c) => c.id !== id);
      mirrorLsDeck(remaining);
      return remaining;
    },

    async clear() {
      try {
        const db = await openDeckDb();
        await new Promise((resolve, reject) => {
          const tx = db.transaction(DECK_STORE, "readwrite");
          tx.objectStore(DECK_STORE).clear();
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      } catch (_) {}
      try {
        localStorage.removeItem(DECK_LS_KEY);
        localStorage.setItem("aetherforge_deck_count_v1", "0");
      } catch (_) {}
    },

    async saveAutoSession(sessionData) {
      const record = { key: "last_session", ...sessionData, updatedAt: Date.now() };
      try {
        const db = await openDeckDb();
        await new Promise((resolve, reject) => {
          const tx = db.transaction(AUTOSAVE_STORE, "readwrite");
          tx.objectStore(AUTOSAVE_STORE).put(record);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      } catch (_) {}
      try {
        localStorage.setItem(AUTOSAVE_LS_KEY, JSON.stringify(record));
      } catch (_) {}
    },

    async loadAutoSession() {
      try {
        const db = await openDeckDb();
        const rec = await new Promise((resolve, reject) => {
          const tx = db.transaction(AUTOSAVE_STORE, "readonly");
          const req = tx.objectStore(AUTOSAVE_STORE).get("last_session");
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = () => reject(req.error);
        });
        if (rec) return rec;
      } catch (_) {}
      try {
        const raw = localStorage.getItem(AUTOSAVE_LS_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (_) { return null; }
    },

    async clearAutoSession() {
      try {
        const db = await openDeckDb();
        await new Promise((resolve, reject) => {
          const tx = db.transaction(AUTOSAVE_STORE, "readwrite");
          tx.objectStore(AUTOSAVE_STORE).delete("last_session");
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      } catch (_) {}
      try { localStorage.removeItem(AUTOSAVE_LS_KEY); } catch (_) {}
    }
  };

  window.resolveCardAssetSrc = resolveAssetSrc;
})();
