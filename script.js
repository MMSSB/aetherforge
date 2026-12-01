/**
 * AetherForge — Mythic Card Studio Engine (script.js)
 * ---------------------------------------------------
 * 750x1050 High-DPI Canvas, Backgrounds (Built-in / Color / Gradient / Upload / URL),
 * Holographic Foil Finishes, Super Advanced Crop & Shape Cutout Studio,
 * Floating Preview Context Edit Menu, Pro Typography, 80 Vector Icons,
 * Photoshop FX & Presets, 35-Step Undo/Redo, and Multi-Page Handoff.
 */

(function () {
    "use strict";

    const CANVAS_W = 750;
    const CANVAS_H = 1050;
    const MAX_HISTORY = 35;
    const SNAP_THRESHOLD = 10;

    const STORAGE_KEYS = {
        theme: "aetherforge_theme_v1",
        uploads: "aetherforge_custom_assets_v1",
        deck: "aetherforge_deck_v1",
        handoff: "aetherforge_studio_handoff_v1"
    };

    /* ==================== 80 MYTHIC VECTOR ICONS & EMBLEMS ==================== */
    const VECTOR_ICONS = [
        // Elements (10)
        { id: "fire", name: "Flame", cat: "Elements", path: "M12 2c.6 3.2 4 5.2 4 9.2 0 2.7-1.9 4.8-4 5.6 1-1.3 1.2-2.8.3-4.1-.8 1.5-2.3 2.1-2.3 4.1 0 1.4.8 2.6 2 3.2-3.8-.5-6.5-3.4-6.5-7.3 0-3.4 2.4-6.5 4.2-8.7.2 1.4 1 2.2 1.8 2.7-.2-1.8.1-3.5.5-4.7z" },
        { id: "water", name: "Droplet", cat: "Elements", path: "M12 2.5C8.5 7.5 5.5 11 5.5 14.5a6.5 6.5 0 0013 0c0-3.5-3-7-6.5-12z" },
        { id: "bolt", name: "Lightning", cat: "Elements", path: "M13 2L4 14h6.5L9.5 22 20 10h-6.5L13 2z" },
        { id: "frost", name: "Frost", cat: "Elements", path: "M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" },
        { id: "wind", name: "Tempest", cat: "Elements", path: "M3 8h11a3 3 0 10-3-3M3 12h15a3 3 0 11-3 3M3 16h8a2.5 2.5 0 11-2.5 2.5" },
        { id: "leaf", name: "Nature", cat: "Elements", path: "M20 4C11 4 5 9.5 5 18.5c0 .8.7 1.5 1.5 1.5C15.5 20 20 14 20 4z" },
        { id: "sun", name: "Solar", cat: "Elements", path: "M12 7a5 5 0 100 10 5 5 0 000-10zm0-5v3m0 14v3M2 12h3m14 0h3" },
        { id: "moon", name: "Crescent", cat: "Elements", path: "M20.5 14.5A8.5 8.5 0 019.5 3.5a8.5 8.5 0 1011 11z" },
        { id: "mountain", name: "Earth", cat: "Elements", path: "M3 19l6.5-11 4 6.5 2.5-3.5L21 19H3z" },
        { id: "wave", name: "Tide", cat: "Elements", path: "M2 15c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2.5 5-1v4H2v-3z" },

        // Combat (10)
        { id: "sword", name: "Blade", cat: "Combat", path: "M19.5 3.5l-9.8 9.8-2.2-2.2-1.5 1.5 2.2 2.2-3.7 3.7 1.5 1.5 3.7-3.7 2.2 2.2 1.5-1.5-2.2-2.2 9.8-9.8V3.5h-1.5z" },
        { id: "shield", name: "Aegis", cat: "Combat", path: "M12 2.5L4 6v6c0 5.2 3.4 8.8 8 10.5 4.6-1.7 8-5.3 8-10.5V6l-8-3.5z" },
        { id: "axe", name: "Battleaxe", cat: "Combat", path: "M14 4c3 0 6 2 6 5s-3 5-6 5h-1v7h-2v-7h-1c-3 0-6-2-6-5s3-5 6-5h4z" },
        { id: "bow", name: "Longbow", cat: "Combat", path: "M5 19L19 5M14 5h5v5M6 4c6 2 10 6 12 12" },
        { id: "dagger", name: "Dagger", cat: "Combat", path: "M18 3l-8 8-2.5-2.5L6 10l2.5 2.5-4.5 4.5 2 2 4.5-4.5L13 17l1.5-1.5L12 13l8-8-2-2z" },
        { id: "helmet", name: "Helm", cat: "Combat", path: "M12 3a7 7 0 00-7 7v7l4 3h6l4-3v-7a7 7 0 00-7-7zm-4 9h8v2h-3v4h-2v-4H8v-2z" },
        { id: "target", name: "Precision", cat: "Combat", path: "M12 3a9 9 0 100 18 9 9 0 000-18zm0 4a5 5 0 110 10 5 5 0 010-10zm0 3a2 2 0 100 4 2 2 0 000-4z" },
        { id: "fist", name: "Might", cat: "Combat", path: "M7 11V7a2 2 0 014 0v2h1V6a2 2 0 014 0v3h1V8a2 2 0 013 1.7V15a6 6 0 01-6 6h-2a6 6 0 01-6-6v-4h1z" },
        { id: "spear", name: "Lance", cat: "Combat", path: "M19 3l-5 2 1.5 1.5L4 18l2 2L17.5 8.5 19 10l2-5-2-2z" },
        { id: "hammer", name: "Warhammer", cat: "Combat", path: "M6 4h12v6H6V4zm5 6h2v11h-2V10z" },

        // Arcane (10)
        { id: "eye", name: "All-Seeing", cat: "Arcane", path: "M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12zm10-3a3 3 0 100 6 3 3 0 000-6z" },
        { id: "crystal", name: "Shard", cat: "Arcane", path: "M12 2l6 6-6 14L6 8l6-6z" },
        { id: "rune", name: "Rune", cat: "Arcane", path: "M12 2l5 5-5 5 5 5-5 5-5-5 5-5-5-5 5-5z" },
        { id: "star4", name: "Astral", cat: "Arcane", path: "M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2z" },
        { id: "portal", name: "Vortex", cat: "Arcane", path: "M12 3a9 9 0 109 9 6 6 0 01-6 6 4 4 0 114-4" },
        { id: "wand", name: "Scepter", cat: "Arcane", path: "M4 20l10-10 2 2-10 10-2-2zm11-15l1.5 3L20 9.5 16.5 11 15 14.5 13.5 11 10 9.5 13.5 8 15 5z" },
        { id: "book", name: "Grimoire", cat: "Arcane", path: "M4 5a2 2 0 012-2h12a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm4 2v10h8V7H8z" },
        { id: "hourglass", name: "Chronos", cat: "Arcane", path: "M6 3h12v3l-4.5 6L18 18v3H6v-3l4.5-6L6 6V3z" },
        { id: "eclipse", name: "Eclipse", cat: "Arcane", path: "M12 3a9 9 0 109 9 7 7 0 01-9-9z" },
        { id: "pentacle", name: "Hexagram", cat: "Arcane", path: "M12 2l8.5 15h-17L12 2zm0 20L3.5 7h17L12 22z" },

        // Crowns & Crests (10)
        { id: "crown", name: "Crown", cat: "Crowns", path: "M3 18h18l-1.5-10-4.5 4.5L12 5l-3 7.5L4.5 8 3 18zm1 2h16v2H4v-2z" },
        { id: "star5", name: "Mythic Star", cat: "Crowns", path: "M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2l-5-4.9 6.9-1L12 2z" },
        { id: "crest", name: "Royal Crest", cat: "Crowns", path: "M12 2l8 4v6c0 5.5-3.8 9.2-8 10-4.2-.8-8-4.5-8-10V6l8-4z" },
        { id: "wings", name: "Seraph", cat: "Crowns", path: "M2 7c4 0 7 2 10 5 3-3 6-5 10-5-1 5-4 9-10 11C6 16 3 12 2 7z" },
        { id: "laurel", name: "Champion", cat: "Crowns", path: "M7 20c-3-3-4-8-2-13 2 2 3 5 3 8 0-4 2-7 4-10 2 3 4 6 4 10 0-3 1-6 3-8 2 5 1 10-2 13H7z" },
        { id: "banner", name: "Banner", cat: "Crowns", path: "M5 3h14v18l-7-4-7 4V3z" },
        { id: "diamond", name: "Sovereign", cat: "Crowns", path: "M12 2L22 12 12 22 2 12 12 2z" },
        { id: "ankh", name: "Ankh", cat: "Crowns", path: "M12 3a4 4 0 100 8 4 4 0 000-8zm0 8v10M7 14h10" },
        { id: "halo", name: "Divine Halo", cat: "Crowns", path: "M12 6c5.5 0 10 1.8 10 4s-4.5 4-10 4S2 12.2 2 10s4.5-4 10-4z" },
        { id: "trophy", name: "Chalice", cat: "Crowns", path: "M6 4h12v5a6 6 0 01-12 0V4zm5 11h2v4h4v2H7v-2h4v-4z" },

        // Creatures (10)
        { id: "skull", name: "Skull", cat: "Creatures", path: "M12 3a7 7 0 00-7 7c0 2.6 1.4 4.8 3 6v3h8v-3c1.6-1.2 3-3.4 3-6a7 7 0 00-7-7z" },
        { id: "dragon", name: "Wyrm", cat: "Creatures", path: "M4 18c2-6 5-11 10-13l-1 4 5-2-3 5 5 1-6 4c-2 2-6 3-10 1z" },
        { id: "claw", name: "Claw", cat: "Creatures", path: "M5 19C6 12 9 7 14 4c-2 4-3 9-2 15H5zm6 0c1-5 3-9 7-12-1 4-1 8 0 12h-7z" },
        { id: "fang", name: "Viper", cat: "Creatures", path: "M6 4l4 16 2-8 2 8 4-16H6z" },
        { id: "feather", name: "Phoenix", cat: "Creatures", path: "M20 4c-6 0-12 5-14 13l-2 3 3-2c8-2 13-8 13-14z" },
        { id: "spider", name: "Arachnid", cat: "Creatures", path: "M12 7a3 3 0 100 6 3 3 0 000-6zm0 6a4 4 0 100 8 4 4 0 000-8z" },
        { id: "wolf", name: "Lupine", cat: "Creatures", path: "M5 5l4 4h6l4-4 1 8-8 8-8-8 1-8z" },
        { id: "scarab", name: "Scarab", cat: "Creatures", path: "M12 4c-3.5 0-6 3-6 7.5S8.5 20 12 20s6-4 6-8.5S15.5 4 12 4z" },
        { id: "bat", name: "Nightwing", cat: "Creatures", path: "M2 10c3-1 5 0 7 2l3-4 3 4c2-2 4-3 7-2-2 4-5 6-10 7-5-1-8-3-10-7z" },
        { id: "paw", name: "Beast", cat: "Creatures", path: "M12 13c-3 0-5 2-5 4.5S9 21 12 21s5-1 5-3.5S15 13 12 13zm-5-3a2 2 0 110-4 2 2 0 010 4zm10 0a2 2 0 110-4 2 2 0 010 4zm-5-2a2 2 0 110-4 2 2 0 010 4z" },

        // Resources (10)
        { id: "heart", name: "Vitality", cat: "Resources", path: "M12 21l-1.4-1.3C5.4 15.1 2 12 2 8.2A5.2 5.2 0 017.2 3c1.8 0 3.6.9 4.8 2.4A6.3 6.3 0 0116.8 3 5.2 5.2 0 0122 8.2c0 3.8-3.4 6.9-8.6 11.5L12 21z" },
        { id: "mana", name: "Mana Orb", cat: "Resources", path: "M12 2a10 10 0 100 20 10 10 0 000-20zm-3 8a3 3 0 015-2.2A4.5 4.5 0 0010 15a3 3 0 01-1-5z" },
        { id: "coin", name: "Gold Coin", cat: "Resources", path: "M12 2a10 10 0 100 20 10 10 0 000-20zm0 4a6 6 0 110 12 6 6 0 010-12z" },
        { id: "potion", name: "Elixir", cat: "Resources", path: "M9 3h6v2l-1 1v3.5l5 7.5A3 3 0 0116.5 21h-9A3 3 0 015 17l5-7.5V6L9 5V3z" },
        { id: "key", name: "Relic Key", cat: "Resources", path: "M8 14a5 5 0 114.6-7H21v3h-2v3h-3v-3h-3.4A5 5 0 018 14z" },
        { id: "gem", name: "Arcane Gem", cat: "Resources", path: "M6 3h12l4 6-10 12L2 9l4-6z" },
        { id: "infinity", name: "Infinity", cat: "Resources", path: "M18.6 8a4 4 0 110 8c-3.2 0-5.4-8-9.2-8a4 4 0 100 8c3.8 0 6-8 9.2-8z" },
        { id: "compass", name: "Compass", cat: "Resources", path: "M12 2a10 10 0 100 20 10 10 0 000-20zm3.8 6.2l-2.4 5.2-5.2 2.4 2.4-5.2 5.2-2.4z" },
        { id: "scroll", name: "Scroll", cat: "Resources", path: "M6 4h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2zm2 4h8v2H8V8zm0 4h8v2H8v-2z" },
        { id: "chest", name: "Vault", cat: "Resources", path: "M3 8a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V8zm0 4h18" },

        // Tech & Sci-Fi (10)
        { id: "chip", name: "Cyber Chip", cat: "Tech", path: "M7 7h10v10H7V7zm2-5v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3" },
        { id: "atom", name: "Quantum", cat: "Tech", path: "M12 10a2 2 0 100 4 2 2 0 000-4zm0-7c4.4 0 8 4 8 9s-3.6 9-8 9-8-4-8-9 3.6-9 8-9z" },
        { id: "radar", name: "Scanner", cat: "Tech", path: "M12 2a10 10 0 1010 10h-2a8 8 0 11-8-8V2zm0 4a6 6 0 106 6h-2a4 4 0 11-4-4V6z" },
        { id: "robot", name: "Mecha", cat: "Tech", path: "M5 8h14v10H5V8zm4-4h6v4H9V4zm0 8h2v2H9v-2zm4 0h2v2h-2v-2z" },
        { id: "rocket", name: "Starship", cat: "Tech", path: "M12 2c4 3 6 7 6 12l-6 4-6-4c0-5 2-9 6-12zm-3 15l-2 4m8-4l2 4" },
        { id: "hex", name: "Hex Core", cat: "Tech", path: "M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z" },
        { id: "battery", name: "Energy Cell", cat: "Tech", path: "M7 5h10v16H7V5zm3-3h4v3h-4V2zm0 9h4v4h-4v-4z" },
        { id: "signal", name: "Pulse", cat: "Tech", path: "M3 12h4l2-6 4 12 2-6h6" },
        { id: "visor", name: "Cyber Visor", cat: "Tech", path: "M3 9h18v6l-4 2H7l-4-2V9z" },
        { id: "orbit", name: "Orbit", cat: "Tech", path: "M12 2a10 10 0 100 20 10 10 0 000-20zm-8 10h16" },

        // Runes & Symbols (10)
        { id: "tri", name: "Triforce", cat: "Runes", path: "M12 3l9 16H3L12 3z" },
        { id: "omega", name: "Omega", cat: "Runes", path: "M6 19h4v-2.2a6 6 0 114 0V19h4v2H6v-2z" },
        { id: "cross", name: "Templar", cat: "Runes", path: "M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7V3z" },
        { id: "spiral", name: "Sigil", cat: "Runes", path: "M12 12a2 2 0 102-2 4 4 0 10-4 4 6 6 0 106-6" },
        { id: "yin", name: "Balance", cat: "Runes", path: "M12 2a10 10 0 100 20 10 10 0 000-20zm0 3a3.5 3.5 0 010 7 3.5 3.5 0 000 7" },
        { id: "spark", name: "Nova", cat: "Runes", path: "M12 2v6m0 8v6M2 12h6m8 0h6M5 5l4 4m6 6l4 4M19 5l-4 4M9 15l-4 4" },
        { id: "chevron", name: "Rank Up", cat: "Runes", path: "M4 15l8-8 8 8-2 2-6-6-6 6-2-2z" },
        { id: "bolt2", name: "Overdrive", cat: "Runes", path: "M11 2L3 13h7l-1 9 10-12h-7l1-8z" },
        { id: "prism", name: "Prism", cat: "Runes", path: "M12 2L2 19h20L12 2zm0 5l6 10H6l6-10z" },
        { id: "sigil2", name: "Aether Mark", cat: "Runes", path: "M12 2l7 10-7 10-7-10 7-10zm0 5l3.5 5-3.5 5-3.5-5L12 7z" }
    ];

    /* ==================== 16 POWERPOINT-STYLE BLOCKS & SHAPES ==================== */
    const POWERPOINT_SHAPES = [
        { id: "rect", name: "Box", w: 320, h: 180, svg: '<rect x="3" y="5" width="18" height="14" rx="1"/>' },
        { id: "rounded", name: "Round Box", w: 340, h: 160, svg: '<rect x="3" y="5" width="18" height="14" rx="4"/>' },
        { id: "pill", name: "Pill Tag", w: 300, h: 86, svg: '<rect x="2" y="7" width="20" height="10" rx="5"/>' },
        { id: "circle", name: "Circle", w: 200, h: 200, svg: '<circle cx="12" cy="12" r="9"/>' },
        { id: "oval", name: "Oval", w: 280, h: 150, svg: '<ellipse cx="12" cy="12" rx="10" ry="6.5"/>' },
        { id: "triangle", name: "Triangle", w: 220, h: 200, svg: '<polygon points="12,3 22,20 2,20"/>' },
        { id: "diamond", name: "Diamond", w: 200, h: 220, svg: '<polygon points="12,2 22,12 12,22 2,12"/>' },
        { id: "pentagon", name: "Pentagon", w: 210, h: 200, svg: '<polygon points="12,2 22,9.5 18,21 6,21 2,9.5"/>' },
        { id: "hexagon", name: "Hexagon", w: 220, h: 200, svg: '<polygon points="12,2 21,7 21,17 12,22 3,17 3,7"/>' },
        { id: "octagon", name: "Octagon", w: 210, h: 210, svg: '<polygon points="8,2 16,2 22,8 22,16 16,22 8,22 2,16 2,8"/>' },
        { id: "star", name: "5-Star", w: 220, h: 220, svg: '<polygon points="12,2 15,9 22,9.5 16.5,14 18,21 12,17.5 6,21 7.5,14 2,9.5 9,9"/>' },
        { id: "burst", name: "Seal Burst", w: 220, h: 220, svg: '<polygon points="12,1 14.5,6 20,4 18,9.5 23,12 18,14.5 20,20 14.5,18 12,23 9.5,18 4,20 6,14.5 1,12 6,9.5 4,4 9.5,6"/>' },
        { id: "shield", name: "Shield", w: 220, h: 250, svg: '<path d="M12 2L4 5.5v6c0 5 3.3 8.5 8 10.5 4.7-2 8-5.5 8-10.5v-6L12 2z"/>' },
        { id: "arrow", name: "Arrow", w: 260, h: 120, svg: '<polygon points="2,8 14,8 14,4 22,12 14,20 14,16 2,16"/>' },
        { id: "ribbon", name: "Banner", w: 420, h: 96, svg: '<polygon points="2,5 22,5 19,12 22,19 2,19 5,12"/>' },
        { id: "callout", name: "Lore Box", w: 480, h: 190, svg: '<path d="M3 4h18v12h-7l-4 4v-4H3V4z"/>' }
    ];

    /* ==================== BACKGROUND COLOR PALETTE SWATCHES ==================== */
    const BG_SWATCHES = [
        { name: "Astral Violet", c1: "#2E1065", c2: "#11131C", c3: "#07080D" },
        { name: "Arcane Cyan", c1: "#083344", c2: "#0F172A", c3: "#040812" },
        { name: "Volcanic Magma", c1: "#7C2D12", c2: "#2A0804", c3: "#0A0302" },
        { name: "Blood Moon", c1: "#7F1D1D", c2: "#1F050A", c3: "#070306" },
        { name: "Imperial Gold", c1: "#78350F", c2: "#271404", c3: "#0A0602" },
        { name: "Emerald Wilds", c1: "#064E3B", c2: "#052E16", c3: "#020D08" },
        { name: "Sapphire Frost", c1: "#0C4A6E", c2: "#082032", c3: "#040B14" },
        { name: "Celestial Dawn", c1: "#FEF3C7", c2: "#4C1D95", c3: "#0F172A" },
        { name: "Synthwave", c1: "#831843", c2: "#312E81", c3: "#07080D" },
        { name: "Obsidian Steel", c1: "#334155", c2: "#0F172A", c3: "#020617" }
    ];

    /* ==================== APPLICATION STATE ==================== */
    const state = {
        activeTool: "frames",
        placeMode: "slot",
        urlTarget: "slot",
        zoom: 1,
        snapEnabled: true,
        showSlotGuide: false,
        exportScale: 2,
        cardTitle: "Aether Sovereign",
        cardRarity: "Mythic",
        activeDeckCardId: null,
        saveMode: "update",
        // Background & Finish State
        bgConfig: {
            visible: true,
            fillType: "linear",
            c1: "#1E1B4B",
            c2: "#0F172A",
            c3: "#07080D",
            angle: 135,
            src: "",
            bgId: "",
            dim: 0,
            blur: 0,
            vignette: 25
        },
        finishVisible: true,
        cardFinish: "astral",
        cardFinishOpacity: 28,
        layers: [],
        selectedId: null,
        history: [],
        historyIndex: -1,
        customAssets: [],
        deck: [],
        // Filters
        frameSearch: "",
        frameCategory: "All",
        bgSearch: "",
        bgCategory: "All",
        assetSearch: "",
        assetCategory: "All",
        iconSearch: "",
        iconCategory: "All",
        modalIconSearch: "",
        modalIconCategory: "All",
        // Shape Style Defaults (PowerPoint Blocks & Shapes)
        shapeFill1: "#8B5CF6",
        shapeFill2: "#06B6D4",
        shapeUseGradient: true,
        shapeNoFill: false,
        shapeStrokeColor: "#F8FAFC",
        shapeStrokeWidth: 4,
        shapeStrokeStyle: "solid",
        shapeRadius: 20,
        // Icon Style
        iconFill: "#F8FAFC",
        iconGlow: "#06B6D4",
        iconGlowBlur: 14,
        // Super Advanced Crop Mode
        cropMode: false,
        cropRect: null,
        cropRatio: "free",
        cropShape: "rect",
        cropRadius: 36,
        cropGrid: "thirds",
        freeformPoints: [],
        isDrawingFreeform: false,
        // Pointer
        drag: null,
        snapLines: { v: false, h: false }
    };

    const imageCache = new Map();
    const alphaMapCache = new Map();
    const $ = (id) => document.getElementById(id);
    const canvas = $("cardCanvas");
    const ctx = canvas ? canvas.getContext("2d") : null;

    /* ==================== UTILITIES ==================== */
    function uid(prefix = "layer") {
        return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    }

    function clamp(v, min, max) {
        return Math.max(min, Math.min(max, v));
    }

    function resolveSrc(src) {
        return typeof window.resolveCardAssetSrc === "function" ? window.resolveCardAssetSrc(src) : src;
    }

    function showToast(message) {
        const container = $("toastContainer");
        if (!container) return;
        const el = document.createElement("div");
        el.className = "toast";
        el.textContent = message;
        container.appendChild(el);
        setTimeout(() => {
            el.style.opacity = "0";
            el.style.transform = "translateY(-8px)";
            el.style.transition = "all 0.25s ease";
            setTimeout(() => el.remove(), 260);
        }, 2400);
    }

    function getSelectedLayer() {
        return state.layers.find((l) => l.id === state.selectedId) || null;
    }

    function getActiveFrameLayer() {
        return state.layers.find((l) => l.type === "frame") || null;
    }

    function getActiveArtSlot() {
        const frame = getActiveFrameLayer();
        return (frame && frame.artSlot) || { x: 88, y: 122, w: 574, h: 476 };
    }

    /* ==================== IMAGE CACHE & LOADER ==================== */
    function loadImage(src) {
        const resolved = resolveSrc(src);
        if (!resolved) return Promise.reject(new Error("Empty image src"));
        if (imageCache.has(resolved)) {
            const cached = imageCache.get(resolved);
            if (cached.complete && cached.naturalWidth > 0) return Promise.resolve(cached);
        }
        return new Promise((resolve, reject) => {
            const img = new Image();
            const isRemote = /^https?:\/\//i.test(resolved);
            if (isRemote) img.crossOrigin = "anonymous";
            img.onload = () => {
                imageCache.set(resolved, img);
                renderCanvas();
                resolve(img);
            };
            img.onerror = () => {
                if (isRemote && img.crossOrigin) {
                    const fb = new Image();
                    fb.onload = () => {
                        imageCache.set(resolved, fb);
                        renderCanvas();
                        resolve(fb);
                    };
                    fb.onerror = () => reject(new Error("Image load failed"));
                    fb.src = resolved;
                } else {
                    reject(new Error("Image load failed"));
                }
            };
            img.src = resolved;
        });
    }

    /* ==================== THEME ENGINE ==================== */
    const systemDarkMQ = window.matchMedia("(prefers-color-scheme: dark)");

    function getStoredThemeMode() {
        try {
            const val = localStorage.getItem(STORAGE_KEYS.theme);
            if (val === "dark" || val === "light" || val === "system") return val;
        } catch (_) { }
        return "dark";
    }

    function applyTheme(mode, persist = true) {
        const valid = (mode === "dark" || mode === "light" || mode === "system") ? mode : "dark";
        if (persist) {
            try { localStorage.setItem(STORAGE_KEYS.theme, valid); } catch (_) { }
        }
        const meta = document.querySelector('meta[name="color-scheme"]');
        if (meta) meta.content = valid === "system" ? "light dark" : valid;
        const isDark = valid === "dark" || (valid === "system" && systemDarkMQ.matches);
        document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
        document.documentElement.setAttribute("data-theme-mode", valid);

        document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
            btn.classList.toggle("active", btn.dataset.themeChoice === valid);
        });
        const sysBtn = $("themeSystemBtn");
        if (sysBtn) sysBtn.textContent = `System (${systemDarkMQ.matches ? "Dark" : "Light"})`;
    }

    systemDarkMQ.addEventListener("change", () => {
        if (getStoredThemeMode() === "system") applyTheme("system", false);
    });
    window.addEventListener("storage", (e) => {
        if (e.key === STORAGE_KEYS.theme) applyTheme(getStoredThemeMode(), false);
    });

    /* ==================== PERSISTENCE ==================== */
    async function loadPersistedData() {
        try {
            const u = JSON.parse(localStorage.getItem(STORAGE_KEYS.uploads) || "[]");
            if (Array.isArray(u)) state.customAssets = u;
        } catch (_) { }
        if (window.AetherDeckDB) {
            state.deck = await window.AetherDeckDB.getAll();
        } else {
            try {
                const d = JSON.parse(localStorage.getItem(STORAGE_KEYS.deck) || "[]");
                if (Array.isArray(d)) state.deck = d;
            } catch (_) { }
        }
        updateBadges();
    }

    function saveCustomAssets() {
        try {
            localStorage.setItem(STORAGE_KEYS.uploads, JSON.stringify(state.customAssets));
        } catch (_) {
            showToast("Storage full — clear older custom uploads to save more.");
        }
        updateBadges();
    }

    function saveDeckStorage() {
        try {
            localStorage.setItem(STORAGE_KEYS.deck, JSON.stringify(state.deck));
        } catch (_) {
            showToast("Storage full for My Deck.");
        }
        updateBadges();
    }

    function updateBadges() {
        const frames = window.CARD_FRAMES || [];
        const bgs = window.CARD_BACKGROUNDS || [];
        const arts = window.CARD_ARTWORKS || [];
        const totalVault = frames.length + bgs.length + arts.length + state.customAssets.length;
        if ($("vaultCountBadge")) $("vaultCountBadge").textContent = String(totalVault);
        if ($("deckCountBadge")) $("deckCountBadge").textContent = String(state.deck.length);
        if ($("layerCountBadge")) $("layerCountBadge").textContent = String(state.layers.length);
    }

    /* ==================== 35-STEP UNDO / REDO ==================== */
    function snapshotState() {
        return JSON.stringify({
            cardTitle: state.cardTitle,
            selectedId: state.selectedId,
            bgConfig: state.bgConfig,
            cardFinish: state.cardFinish,
            cardFinishOpacity: state.cardFinishOpacity,
            layers: state.layers
        });
    }

    let autoSaveTimer = null;

    function scheduleAutoSave() {
        if ($("autosaveStatus")) $("autosaveStatus").textContent = "Saving...";
        if (autoSaveTimer) clearTimeout(autoSaveTimer);
        autoSaveTimer = setTimeout(async () => {
            if (!window.AetherDeckDB) return;
            const cleanLayers = state.layers.map((l) => {
                const copy = JSON.parse(JSON.stringify(l));
                if (copy.origSrc && copy.origSrc === copy.src) delete copy.origSrc;
                return copy;
            });
            await window.AetherDeckDB.saveAutoSession({
                cardTitle: state.cardTitle,
                cardRarity: state.cardRarity,
                activeDeckCardId: state.activeDeckCardId,
                bgConfig: JSON.parse(JSON.stringify(state.bgConfig)),
                cardFinish: state.cardFinish,
                cardFinishOpacity: state.cardFinishOpacity,
                finishVisible: state.finishVisible,
                layers: cleanLayers
            });
            if ($("autosaveStatus")) $("autosaveStatus").textContent = "Auto-saved";
        }, 350);
    }

    async function restoreAutoSavedSession() {
        if (!window.AetherDeckDB) return false;
        const saved = await window.AetherDeckDB.loadAutoSession();
        if (!saved || !Array.isArray(saved.layers)) return false;

        state.cardTitle = saved.cardTitle || "Aether Sovereign";
        state.cardRarity = saved.cardRarity || "Mythic";
        state.activeDeckCardId = saved.activeDeckCardId || null;
        $("cardTitleMeta").value = state.cardTitle;
        if (saved.bgConfig) state.bgConfig = { ...state.bgConfig, ...saved.bgConfig };
        if (saved.cardFinish !== undefined) state.cardFinish = saved.cardFinish;
        if (saved.cardFinishOpacity !== undefined) state.cardFinishOpacity = saved.cardFinishOpacity;
        if (saved.finishVisible !== undefined) state.finishVisible = saved.finishVisible;
        state.layers = saved.layers;
        state.selectedId = null;

        if (state.bgConfig.src) await loadImage(state.bgConfig.src).catch(() => { });
        for (const l of state.layers) {
            if (l.src) await loadImage(l.src).catch(() => { });
        }

        state.history = [snapshotState()];
        state.historyIndex = 0;
        updateHistoryButtons();
        syncAllInspectors();
        renderFramesGrid();
        renderBackgroundsGrid();
        renderCanvas();
        if ($("autosaveStatus")) $("autosaveStatus").textContent = "Restored";
        return true;
    }

    function pushHistory() {
        const snap = snapshotState();
        if (state.historyIndex >= 0 && state.history[state.historyIndex] === snap) return;
        state.history = state.history.slice(0, state.historyIndex + 1);
        state.history.push(snap);
        if (state.history.length > MAX_HISTORY) state.history.shift();
        state.historyIndex = state.history.length - 1;
        updateHistoryButtons();
        scheduleAutoSave();
    }

    function restoreSnapshot(snapStr) {
        try {
            const data = JSON.parse(snapStr);
            state.cardTitle = data.cardTitle || "Untitled Card";
            state.layers = Array.isArray(data.layers) ? data.layers : [];
            state.selectedId = data.selectedId || null;
            if (data.bgConfig) state.bgConfig = { ...state.bgConfig, ...data.bgConfig };
            if (data.cardFinish !== undefined) state.cardFinish = data.cardFinish;
            if (data.cardFinishOpacity !== undefined) state.cardFinishOpacity = data.cardFinishOpacity;
            $("cardTitleMeta").value = state.cardTitle;
            exitCropMode(false);
            if (state.bgConfig.src) loadImage(state.bgConfig.src).catch(() => { });
            state.layers.forEach((l) => { if (l.src) loadImage(l.src).catch(() => { }); });
            syncAllInspectors();
            renderCanvas();
        } catch (_) { }
    }

    function undo() {
        if (state.historyIndex <= 0) return;
        state.historyIndex--;
        restoreSnapshot(state.history[state.historyIndex]);
        updateHistoryButtons();
        showToast("Undid action");
    }

    function redo() {
        if (state.historyIndex >= state.history.length - 1) return;
        state.historyIndex++;
        restoreSnapshot(state.history[state.historyIndex]);
        updateHistoryButtons();
        showToast("Redid action");
    }

    function updateHistoryButtons() {
        $("btnUndo").disabled = state.historyIndex <= 0;
        $("btnRedo").disabled = state.historyIndex >= state.history.length - 1;
    }

    /* ==================== LAYER FACTORIES ==================== */
    function baseLayerProps(overrides) {
        return Object.assign({
            id: uid(),
            name: "Layer",
            type: "image",
            x: CANVAS_W / 2,
            y: CANVAS_H / 2,
            w: 420,
            h: 420,
            rotation: 0,
            visible: true,
            locked: false,
            opacity: 100,
            brightness: 100,
            contrast: 100,
            saturation: 100,
            hue: 0,
            sepia: 0,
            grayscale: 0,
            invert: 0,
            blur: 0,
            shadowBlur: 0,
            shadowColor: "#8B5CF6",
            blendMode: "source-over",
            flipH: false,
            flipV: false,
            circleMask: false
        }, overrides);
    }

    async function applyBackgroundImage(bgObj) {
        if (!bgObj || !bgObj.src) return;
        try {
            await loadImage(bgObj.src);
        } catch (_) {
            showToast("Failed to load background image.");
            return;
        }
        state.bgConfig.src = bgObj.src;
        state.bgConfig.bgId = bgObj.id || "";
        pushHistory();
        renderBackgroundsGrid();
        renderCanvas();
        showToast(`Background applied: ${bgObj.name || "Custom BG"}`);
    }

    async function applyCardFrame(frameObj, autoMatchBg = false) {
        if (!frameObj) return;
        try {
            await loadImage(frameObj.src);
        } catch (_) {
            showToast("Could not load frame image.");
            return;
        }

        const existingIdx = state.layers.findIndex((l) => l.type === "frame");
        const frameLayer = baseLayerProps({
            id: existingIdx >= 0 ? state.layers[existingIdx].id : uid("frame"),
            name: frameObj.name,
            type: "frame",
            frameId: frameObj.id,
            matchedBgId: frameObj.matchedBgId || "",
            src: frameObj.src,
            origSrc: frameObj.src,
            artSlot: frameObj.artSlot || { x: 88, y: 122, w: 574, h: 476 },
            x: CANVAS_W / 2,
            y: CANVAS_H / 2,
            w: CANVAS_W,
            h: CANVAS_H
        });

        if (existingIdx >= 0) {
            state.layers[existingIdx] = frameLayer;
        } else {
            const firstTextOrIcon = state.layers.findIndex((l) => l.type === "text" || l.type === "icon");
            if (firstTextOrIcon >= 0) state.layers.splice(firstTextOrIcon, 0, frameLayer);
            else state.layers.push(frameLayer);
        }

        if (autoMatchBg && frameObj.matchedBgId) {
            const match = (window.CARD_BACKGROUNDS || []).find((b) => b.id === frameObj.matchedBgId);
            if (match) {
                await loadImage(match.src).catch(() => { });
                state.bgConfig.src = match.src;
                state.bgConfig.bgId = match.id;
            }
        }

        state.selectedId = frameLayer.id;
        pushHistory();
        syncAllInspectors();
        renderFramesGrid();
        renderBackgroundsGrid();
        renderCanvas();
        showToast(`Applied frame: ${frameObj.name}`);
    }

    async function addImageLayer(name, src, mode = state.placeMode) {
        let img;
        try {
            img = await loadImage(src);
        } catch (_) {
            showToast("Failed to load image.");
            return;
        }

        const slot = getActiveArtSlot();
        const imgRatio = (img.naturalWidth || 600) / (img.naturalHeight || 600);
        let w, h, x, y;

        if (mode === "slot") {
            const slotRatio = slot.w / slot.h;
            if (imgRatio > slotRatio) {
                h = slot.h;
                w = h * imgRatio;
            } else {
                w = slot.w;
                h = w / imgRatio;
            }
            x = slot.x + slot.w / 2;
            y = slot.y + slot.h / 2;
        } else {
            w = Math.min(480, img.naturalWidth || 440);
            h = w / imgRatio;
            x = CANVAS_W / 2;
            y = CANVAS_H / 2;
        }

        const layer = baseLayerProps({
            id: uid("img"),
            name: name || "Custom Artwork",
            type: "image",
            src,
            origSrc: src,
            x, y, w, h
        });

        if (mode === "slot") {
            const frameIdx = state.layers.findIndex((l) => l.type === "frame");
            if (frameIdx >= 0) state.layers.splice(frameIdx, 0, layer);
            else state.layers.unshift(layer);
        } else {
            state.layers.push(layer);
        }

        state.selectedId = layer.id;
        pushHistory();
        syncAllInspectors();
        renderCanvas();
        showToast(mode === "slot" ? `Placed "${layer.name}" in Artwork Slot` : `Added "${layer.name}"`);
    }

    function addTextLayer(preset = "custom", customText = null) {
        const presets = {
            title: { name: "Card Title", text: customText || "AETHER SOVEREIGN", fontFamily: "'Cinzel', serif", fontSize: 40, bold: true, x: CANVAS_W / 2, y: 88, fill: "#F8FAFC", strokeColor: "#07080D", strokeWidth: 5 },
            mana: { name: "Mana Cost", text: customText || "7", fontFamily: "'Orbitron', sans-serif", fontSize: 46, bold: true, x: 646, y: 92, fill: "#22D3EE", strokeColor: "#07080D", strokeWidth: 6 },
            type: { name: "Type Line", text: customText || "MYTHIC CREATURE — ARCHON", fontFamily: "'Space Grotesk', sans-serif", fontSize: 23, bold: true, x: CANVAS_W / 2, y: 632, fill: "#E2E8F0", strokeColor: "#07080D", strokeWidth: 4 },
            ability: { name: "Ability Text", text: customText || "Arcane Surge: When this card enters\nthe arena, conjure two Astral Shards.", fontFamily: "'Cormorant Garamond', serif", fontSize: 27, italic: false, x: CANVAS_W / 2, y: 775, fill: "#F8FAFC", strokeColor: "#07080D", strokeWidth: 3 },
            stats: { name: "ATK / DEF", text: customText || "9 / 8", fontFamily: "'Cinzel', serif", fontSize: 38, bold: true, x: 608, y: 958, fill: "#FACC15", strokeColor: "#07080D", strokeWidth: 6 },
            flavor: { name: "Flavor Quote", text: customText || "“Forged in the Astral Rift, eternal in power.”", fontFamily: "'Playfair Display', serif", fontSize: 22, italic: true, x: CANVAS_W / 2, y: 895, fill: "#CBD5E1", strokeColor: "#07080D", strokeWidth: 2.5 },
            custom: { name: "Custom Text", text: customText || "MYTHIC LEGEND", fontFamily: "'Cinzel', serif", fontSize: 44, bold: true, x: CANVAS_W / 2, y: CANVAS_H / 2, fill: "#F8FAFC", strokeColor: "#07080D", strokeWidth: 4 }
        };

        const cfg = presets[preset] || presets.custom;
        const layer = baseLayerProps({
            id: uid("txt"),
            type: "text",
            name: cfg.name,
            text: cfg.text,
            fontFamily: cfg.fontFamily,
            fontSize: cfg.fontSize,
            bold: !!cfg.bold,
            italic: !!cfg.italic,
            underline: false,
            uppercase: false,
            useGradient: false,
            gradColor: "#06B6D4",
            bgBox: false,
            bgBoxColor: "#11131C",
            align: "center",
            valign: "middle",
            fitMode: "wrap",
            fill: cfg.fill,
            strokeColor: cfg.strokeColor,
            strokeWidth: cfg.strokeWidth,
            letterSpacing: 0,
            lineHeight: 1.22,
            x: cfg.x, y: cfg.y, w: 540, h: 96
        });

        measureTextLayerBox(layer, true);
        state.layers.push(layer);
        state.selectedId = layer.id;
        pushHistory();
        syncAllInspectors();
        renderCanvas();
    }

    function addShapeLayer(shapeObj) {
        if (!shapeObj) return;
        const layer = baseLayerProps({
            id: uid("shp"),
            type: "shape",
            name: `Block: ${shapeObj.name}`,
            shapeType: shapeObj.id,
            fill1: state.shapeFill1,
            fill2: state.shapeFill2,
            useGradient: state.shapeUseGradient,
            noFill: state.shapeNoFill,
            strokeColor: state.shapeStrokeColor,
            strokeWidth: state.shapeStrokeWidth,
            strokeStyle: state.shapeStrokeStyle,
            cornerRadius: state.shapeRadius,
            x: CANVAS_W / 2,
            y: CANVAS_H / 2,
            w: shapeObj.w || 260,
            h: shapeObj.h || 180
        });
        state.layers.push(layer);
        state.selectedId = layer.id;
        pushHistory();
        syncAllInspectors();
        renderCanvas();
        showToast(`Added ${shapeObj.name} block`);
    }

    function addIconLayer(iconObj) {
        if (!iconObj) return;
        const layer = baseLayerProps({
            id: uid("ico"),
            type: "icon",
            name: `Icon: ${iconObj.name}`,
            iconId: iconObj.id,
            pathData: iconObj.path,
            fill: state.iconFill,
            shadowColor: state.iconGlow,
            shadowBlur: state.iconGlowBlur,
            x: CANVAS_W / 2,
            y: CANVAS_H / 2,
            w: 132,
            h: 132
        });
        state.layers.push(layer);
        state.selectedId = layer.id;
        pushHistory();
        syncAllInspectors();
        renderCanvas();
        showToast(`Stamped emblem: ${iconObj.name}`);
    }

    async function applyCardTemplate(tpl) {
        if (!tpl) return;
        state.layers = [];
        state.cardTitle = tpl.title;
        $("cardTitleMeta").value = tpl.title;
        state.cardFinish = tpl.finish || "astral";

        const bg = (window.CARD_BACKGROUNDS || []).find((b) => b.id === tpl.bgId);
        if (bg) {
            await loadImage(bg.src).catch(() => { });
            state.bgConfig.src = bg.src;
            state.bgConfig.bgId = bg.id;
        }

        const frame = (window.CARD_FRAMES || []).find((f) => f.id === tpl.frameId);
        const art = (window.CARD_ARTWORKS || []).find((a) => a.id === tpl.artId);
        if (frame) await loadImage(frame.src).catch(() => { });
        if (art) await loadImage(art.src).catch(() => { });

        if (frame) {
            const frameLayer = baseLayerProps({
                id: uid("frame"), name: frame.name, type: "frame", frameId: frame.id,
                matchedBgId: frame.matchedBgId || "", src: frame.src, origSrc: frame.src,
                artSlot: frame.artSlot, x: CANVAS_W / 2, y: CANVAS_H / 2, w: CANVAS_W, h: CANVAS_H
            });
            state.layers.push(frameLayer);
        }

        if (art) await addImageLayer(art.name, art.src, "slot");
        addTextLayer("title", tpl.title);
        addTextLayer("mana", tpl.mana);
        addTextLayer("type", tpl.typeLine);
        addTextLayer("ability", tpl.ability);
        addTextLayer("stats", tpl.stats);

        state.selectedId = null;
        pushHistory();
        syncAllInspectors();
        renderFramesGrid();
        renderBackgroundsGrid();
        renderCanvas();
        showToast(`Forged template: ${tpl.name}`);
    }

    /* ==================== LAYER OPERATIONS ==================== */
    function moveLayerOrder(delta) {
        const idx = state.layers.findIndex((l) => l.id === state.selectedId);
        if (idx < 0) return;
        const target = clamp(idx + delta, 0, state.layers.length - 1);
        if (target === idx) return;
        const [item] = state.layers.splice(idx, 1);
        state.layers.splice(target, 0, item);
        pushHistory();
        syncAllInspectors();
        renderCanvas();
    }

    function moveSelectedRelativeToFrame(behind) {
        const idx = state.layers.findIndex((l) => l.id === state.selectedId);
        const frameIdx = state.layers.findIndex((l) => l.type === "frame");
        if (idx < 0 || frameIdx < 0 || idx === frameIdx) return;
        const [item] = state.layers.splice(idx, 1);
        const newFrameIdx = state.layers.findIndex((l) => l.type === "frame");
        state.layers.splice(behind ? newFrameIdx : newFrameIdx + 1, 0, item);
        pushHistory();
        syncAllInspectors();
        renderCanvas();
        showToast(behind ? "Moved behind Card Frame" : "Brought in front of Card Frame");
    }

    function duplicateSelectedLayer() {
        const layer = getSelectedLayer();
        if (!layer) return;
        const clone = JSON.parse(JSON.stringify(layer));
        clone.id = uid(layer.type);
        clone.name = `${layer.name} Copy`;
        clone.x = clamp(clone.x + 24, 40, CANVAS_W - 40);
        clone.y = clamp(clone.y + 24, 40, CANVAS_H - 40);
        if (clone.type === "frame") clone.type = "image";
        state.layers.push(clone);
        state.selectedId = clone.id;
        pushHistory();
        syncAllInspectors();
        renderCanvas();
        showToast("Duplicated layer");
    }

    function deleteSelectedLayer() {
        const idx = state.layers.findIndex((l) => l.id === state.selectedId);
        if (idx < 0) return;
        exitCropMode(false);
        const removed = state.layers.splice(idx, 1)[0];
        state.selectedId = state.layers[Math.min(idx, state.layers.length - 1)]?.id || null;
        pushHistory();
        syncAllInspectors();
        renderFramesGrid();
        renderCanvas();
        showToast(`Deleted "${removed.name}"`);
    }

    function snapSelectedArtToSlot() {
        const layer = getSelectedLayer();
        if (!layer || layer.type === "frame") {
            showToast("Select an image or artwork layer first.");
            return;
        }
        const slot = getActiveArtSlot();
        const img = layer.src ? imageCache.get(resolveSrc(layer.src)) : null;
        if (img && img.naturalWidth && img.naturalHeight) {
            const imgRatio = img.naturalWidth / img.naturalHeight;
            const slotRatio = slot.w / slot.h;
            if (imgRatio > slotRatio) { layer.h = slot.h; layer.w = slot.h * imgRatio; }
            else { layer.w = slot.w; layer.h = slot.w / imgRatio; }
        } else {
            layer.w = slot.w;
            layer.h = slot.h;
        }
        layer.x = slot.x + slot.w / 2;
        layer.y = slot.y + slot.h / 2;
        layer.rotation = 0;
        moveSelectedRelativeToFrame(true);
        pushHistory();
        renderCanvas();
    }

    /* ==================== CANVAS RENDERING ENGINE ==================== */
    function drawBackground(targetCtx) {
        const bg = state.bgConfig;
        if (bg.visible === false) return;
        if (bg.fillType === "none" && !bg.src) return; // True transparent PNG background

        targetCtx.save();

        // 1. Color or Gradient Base (skipped when fillType is "none")
        if (bg.fillType === "solid") {
            targetCtx.fillStyle = bg.c1 || "#07080D";
            targetCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
        } else if (bg.fillType === "radial") {
            const grad = targetCtx.createRadialGradient(CANVAS_W / 2, CANVAS_H * 0.4, 40, CANVAS_W / 2, CANVAS_H / 2, CANVAS_H * 0.72);
            grad.addColorStop(0, bg.c1 || "#1E1B4B");
            grad.addColorStop(0.55, bg.c2 || "#0F172A");
            grad.addColorStop(1, bg.c3 || "#07080D");
            targetCtx.fillStyle = grad;
            targetCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
        } else if (bg.fillType === "linear") {
            const rad = ((bg.angle || 135) * Math.PI) / 180;
            const dx = Math.cos(rad) * CANVAS_W * 0.65;
            const dy = Math.sin(rad) * CANVAS_H * 0.65;
            const grad = targetCtx.createLinearGradient(CANVAS_W / 2 - dx, CANVAS_H / 2 - dy, CANVAS_W / 2 + dx, CANVAS_H / 2 + dy);
            grad.addColorStop(0, bg.c1 || "#1E1B4B");
            grad.addColorStop(0.5, bg.c2 || "#0F172A");
            grad.addColorStop(1, bg.c3 || "#07080D");
            targetCtx.fillStyle = grad;
            targetCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
        }

        // 2. Background Image (Built-in / Uploaded / URL)
        if (bg.src) {
            const img = imageCache.get(resolveSrc(bg.src));
            if (img && img.complete && img.naturalWidth > 0) {
                targetCtx.save();
                if ((bg.blur || 0) > 0) targetCtx.filter = `blur(${bg.blur}px)`;
                const imgRatio = img.naturalWidth / img.naturalHeight;
                const canRatio = CANVAS_W / CANVAS_H;
                let dw, dh, dx, dy;
                if (imgRatio > canRatio) {
                    dh = CANVAS_H;
                    dw = dh * imgRatio;
                    dx = (CANVAS_W - dw) / 2;
                    dy = 0;
                } else {
                    dw = CANVAS_W;
                    dh = dw / imgRatio;
                    dx = 0;
                    dy = (CANVAS_H - dh) / 2;
                }
                targetCtx.drawImage(img, dx, dy, dw, dh);
                targetCtx.restore();
            }
        }

        // 3. Dimmer Overlay
        if ((bg.dim || 0) > 0) {
            targetCtx.fillStyle = `rgba(7, 8, 13, ${bg.dim / 100})`;
            targetCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
        }

        // 4. Edge Vignette
        if ((bg.vignette || 0) > 0) {
            const vig = targetCtx.createRadialGradient(CANVAS_W / 2, CANVAS_H / 2, CANVAS_W * 0.25, CANVAS_W / 2, CANVAS_H / 2, CANVAS_H * 0.68);
            vig.addColorStop(0, "rgba(0,0,0,0)");
            vig.addColorStop(1, `rgba(0,0,0,${(bg.vignette / 100) * 0.85})`);
            targetCtx.fillStyle = vig;
            targetCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
        }

        targetCtx.restore();
    }

    function drawCardFinish(targetCtx) {
        if (state.finishVisible === false) return;
        const finish = state.cardFinish;
        const alpha = clamp((state.cardFinishOpacity || 0) / 100, 0, 1);
        if (!finish || finish === "none" || alpha <= 0) return;

        targetCtx.save();
        targetCtx.globalAlpha = alpha;
        targetCtx.globalCompositeOperation = "screen";

        if (finish === "rainbow") {
            const g = targetCtx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
            g.addColorStop(0, "rgba(239,68,68,0.45)");
            g.addColorStop(0.2, "rgba(250,204,21,0.45)");
            g.addColorStop(0.4, "rgba(52,211,153,0.45)");
            g.addColorStop(0.6, "rgba(6,182,212,0.5)");
            g.addColorStop(0.8, "rgba(139,92,246,0.55)");
            g.addColorStop(1, "rgba(236,72,153,0.45)");
            targetCtx.fillStyle = g;
            targetCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
        } else if (finish === "astral") {
            const g = targetCtx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
            g.addColorStop(0, "rgba(139,92,246,0.5)");
            g.addColorStop(0.45, "rgba(255,255,255,0.12)");
            g.addColorStop(0.55, "rgba(6,182,212,0.5)");
            g.addColorStop(1, "rgba(139,92,246,0.35)");
            targetCtx.fillStyle = g;
            targetCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
        } else if (finish === "gold") {
            const g = targetCtx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
            g.addColorStop(0, "rgba(253,224,71,0.45)");
            g.addColorStop(0.5, "rgba(245,158,11,0.15)");
            g.addColorStop(1, "rgba(254,240,138,0.5)");
            targetCtx.fillStyle = g;
            targetCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
        } else if (finish === "prism") {
            targetCtx.strokeStyle = "rgba(6,182,212,0.45)";
            targetCtx.lineWidth = 1.5;
            for (let i = -CANVAS_H; i < CANVAS_W + CANVAS_H; i += 44) {
                targetCtx.beginPath();
                targetCtx.moveTo(i, 0);
                targetCtx.lineTo(i + CANVAS_H * 0.5, CANVAS_H);
                targetCtx.stroke();
            }
        } else if (finish === "ice") {
            const g = targetCtx.createRadialGradient(CANVAS_W * 0.25, CANVAS_H * 0.2, 20, CANVAS_W * 0.5, CANVAS_H * 0.5, CANVAS_H * 0.7);
            g.addColorStop(0, "rgba(186,230,253,0.65)");
            g.addColorStop(0.5, "rgba(56,189,248,0.2)");
            g.addColorStop(1, "rgba(14,165,233,0.45)");
            targetCtx.fillStyle = g;
            targetCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
        } else if (finish === "embers") {
            targetCtx.fillStyle = "#fb923c";
            const pts = [[120, 210, 5], [610, 160, 4], [220, 440, 6], [540, 510, 5], [170, 790, 7], [640, 860, 6], [390, 320, 4], [460, 690, 5], [95, 620, 4], [675, 380, 5]];
            pts.forEach(([x, y, r]) => {
                targetCtx.beginPath();
                targetCtx.arc(x, y, r, 0, Math.PI * 2);
                targetCtx.fill();
            });
        } else if (finish === "scanlines") {
            targetCtx.fillStyle = "rgba(6,182,212,0.28)";
            for (let y = 0; y < CANVAS_H; y += 8) {
                targetCtx.fillRect(0, y, CANVAS_W, 2);
            }
        }
        targetCtx.restore();
    }

    function buildFontString(layer, overrideSize) {
        const sz = overrideSize || layer.fontSize || 40;
        return `${layer.italic ? "italic " : ""}${layer.bold ? "700 " : "500 "}${sz}px ${layer.fontFamily}`;
    }

    function measureLineWidth(targetCtx, text, spacing) {
        if (!text) return 0;
        return targetCtx.measureText(text).width + Math.max(0, text.length - 1) * (spacing || 0);
    }

    function wrapTextLines(targetCtx, rawText, maxWidth, spacing) {
        const paragraphs = String(rawText || "").split("\n");
        const wrapped = [];
        const safeMax = Math.max(40, maxWidth);

        for (const para of paragraphs) {
            if (!para) { wrapped.push(""); continue; }
            const words = para.split(" ");
            let current = "";
            for (const word of words) {
                const candidate = current ? `${current} ${word}` : word;
                if (measureLineWidth(targetCtx, candidate, spacing) <= safeMax || !current) {
                    current = candidate;
                } else {
                    wrapped.push(current);
                    current = word;
                }
            }
            if (current) wrapped.push(current);
        }
        return wrapped.length ? wrapped : [""];
    }

    function measureTextLayerBox(layer, keepCustomWidth = false) {
        if (!ctx) return;
        ctx.save();
        ctx.font = buildFontString(layer);
        const raw = layer.uppercase ? String(layer.text || "").toUpperCase() : String(layer.text || "");
        const lh = layer.fontSize * (layer.lineHeight || 1.2);
        const spacing = layer.letterSpacing || 0;

        if (keepCustomWidth && layer.w >= 80) {
            const lines = wrapTextLines(ctx, raw, layer.w - 32, spacing);
            const neededH = Math.max(48, lines.length * lh + 24);
            if (layer.fitMode === "wrap" || !layer.fitMode) {
                layer.h = Math.max(layer.h || 48, neededH);
            }
        } else {
            const lines = raw.split("\n");
            let maxW = 80;
            for (const line of lines) {
                const w = measureLineWidth(ctx, line, spacing);
                if (w > maxW) maxW = w;
            }
            layer.w = clamp(maxW + 36, 100, CANVAS_W - 40);
            layer.h = Math.max(48, lines.length * lh + 24);
        }
        ctx.restore();
    }

    function drawTextWithSpacing(targetCtx, text, x, y, spacing, mode) {
        if (!spacing) {
            if (mode === "stroke") targetCtx.strokeText(text, x, y);
            else targetCtx.fillText(text, x, y);
            return;
        }
        const chars = Array.from(text);
        const totalW = chars.reduce((acc, ch) => acc + targetCtx.measureText(ch).width, 0) + (chars.length - 1) * spacing;
        let curX = x;
        if (targetCtx.textAlign === "center") curX = x - totalW / 2;
        else if (targetCtx.textAlign === "right") curX = x - totalW;
        const prevAlign = targetCtx.textAlign;
        targetCtx.textAlign = "left";
        for (const ch of chars) {
            if (mode === "stroke") targetCtx.strokeText(ch, curX, y);
            else targetCtx.fillText(ch, curX, y);
            curX += targetCtx.measureText(ch).width + spacing;
        }
        targetCtx.textAlign = prevAlign;
    }

    function drawLayer(targetCtx, layer) {
        if (!layer.visible) return;
        targetCtx.save();
        targetCtx.globalAlpha = clamp((layer.opacity ?? 100) / 100, 0, 1);
        targetCtx.globalCompositeOperation = layer.blendMode || "source-over";

        const filters = [];
        if ((layer.brightness ?? 100) !== 100) filters.push(`brightness(${layer.brightness}%)`);
        if ((layer.contrast ?? 100) !== 100) filters.push(`contrast(${layer.contrast}%)`);
        if ((layer.saturation ?? 100) !== 100) filters.push(`saturate(${layer.saturation}%)`);
        if ((layer.hue ?? 0) !== 0) filters.push(`hue-rotate(${layer.hue}deg)`);
        if ((layer.sepia ?? 0) > 0) filters.push(`sepia(${layer.sepia}%)`);
        if ((layer.grayscale ?? 0) > 0) filters.push(`grayscale(${layer.grayscale}%)`);
        if ((layer.invert ?? 0) > 0) filters.push(`invert(${layer.invert}%)`);
        if ((layer.blur ?? 0) > 0) filters.push(`blur(${layer.blur}px)`);
        targetCtx.filter = filters.length ? filters.join(" ") : "none";

        if ((layer.shadowBlur ?? 0) > 0) {
            targetCtx.shadowColor = layer.shadowColor || "#8B5CF6";
            targetCtx.shadowBlur = layer.shadowBlur;
        }

        targetCtx.translate(layer.x, layer.y);
        targetCtx.rotate(layer.rotation || 0);
        targetCtx.scale(layer.flipH ? -1 : 1, layer.flipV ? -1 : 1);

        if (layer.circleMask) {
            targetCtx.beginPath();
            targetCtx.arc(0, 0, Math.min(layer.w, layer.h) / 2, 0, Math.PI * 2);
            targetCtx.closePath();
            targetCtx.clip();
        }

        if (layer.type === "frame" || layer.type === "image") {
            const img = imageCache.get(resolveSrc(layer.src));
            if (img && img.complete && img.naturalWidth > 0) {
                targetCtx.drawImage(img, -layer.w / 2, -layer.h / 2, layer.w, layer.h);
            } else {
                targetCtx.fillStyle = "rgba(139, 92, 246, 0.14)";
                targetCtx.fillRect(-layer.w / 2, -layer.h / 2, layer.w, layer.h);
            }
        } else if (layer.type === "text") {
            if (layer.bgBox) {
                targetCtx.save();
                targetCtx.fillStyle = layer.bgBoxColor || "rgba(17, 19, 28, 0.78)";
                targetCtx.globalAlpha *= 0.86;
                targetCtx.beginPath();
                targetCtx.roundRect(-layer.w / 2, -layer.h / 2, layer.w, layer.h, 14);
                targetCtx.fill();
                targetCtx.restore();
            }

            const fitMode = layer.fitMode || "wrap";
            const valign = layer.valign || "middle";
            const spacing = layer.letterSpacing || 0;
            const raw = layer.uppercase ? String(layer.text || "").toUpperCase() : String(layer.text || "");
            const padX = 16;
            const padY = 12;
            const innerW = Math.max(40, layer.w - padX * 2);
            const innerH = Math.max(24, layer.h - padY * 2);

            let drawFontSize = layer.fontSize || 40;
            let lines = [];

            if (fitMode === "autofit") {
                // Shrink font size smoothly until wrapped text fits inside the box height & width
                for (let sz = drawFontSize; sz >= 12; sz -= 1) {
                    targetCtx.font = buildFontString(layer, sz);
                    lines = wrapTextLines(targetCtx, raw, innerW, spacing);
                    const totalH = lines.length * sz * (layer.lineHeight || 1.2);
                    const widest = Math.max(...lines.map((ln) => measureLineWidth(targetCtx, ln, spacing)));
                    if (totalH <= innerH && widest <= innerW + 4) {
                        drawFontSize = sz;
                        break;
                    }
                    drawFontSize = sz;
                }
            } else if (fitMode === "stretch") {
                targetCtx.font = buildFontString(layer, drawFontSize);
                lines = raw.split("\n");
            } else {
                targetCtx.font = buildFontString(layer, drawFontSize);
                lines = wrapTextLines(targetCtx, raw, innerW, spacing);
            }

            targetCtx.save();
            targetCtx.font = buildFontString(layer, drawFontSize);
            targetCtx.textBaseline = "middle";
            targetCtx.textAlign = layer.align || "center";
            targetCtx.lineJoin = "round";

            const lh = drawFontSize * (layer.lineHeight || 1.2);
            const blockH = lines.length * lh;

            if (fitMode === "stretch") {
                const natW = Math.max(20, ...lines.map((ln) => measureLineWidth(targetCtx, ln, spacing)));
                const natH = Math.max(20, blockH);
                targetCtx.scale(innerW / natW, innerH / natH);
            }

            let startY = -((lines.length - 1) * lh) / 2;
            if (fitMode !== "stretch") {
                if (valign === "top") startY = -layer.h / 2 + padY + lh / 2;
                else if (valign === "bottom") startY = layer.h / 2 - padY - blockH + lh / 2;
            }

            const anchorX = fitMode === "stretch"
                ? 0
                : (layer.align === "left" ? -layer.w / 2 + padX : layer.align === "right" ? layer.w / 2 - padX : 0);

            let fillStyle = layer.fill || "#F8FAFC";
            if (layer.useGradient) {
                const tg = targetCtx.createLinearGradient(0, -blockH / 2, 0, blockH / 2);
                tg.addColorStop(0, layer.fill || "#F8FAFC");
                tg.addColorStop(1, layer.gradColor || "#06B6D4");
                fillStyle = tg;
            }

            lines.forEach((line, i) => {
                const ly = startY + i * lh;
                if ((layer.strokeWidth || 0) > 0) {
                    targetCtx.strokeStyle = layer.strokeColor || "#07080D";
                    targetCtx.lineWidth = layer.strokeWidth;
                    drawTextWithSpacing(targetCtx, line, anchorX, ly, spacing, "stroke");
                }
                targetCtx.fillStyle = fillStyle;
                drawTextWithSpacing(targetCtx, line, anchorX, ly, spacing, "fill");
                if (layer.underline) {
                    const w = measureLineWidth(targetCtx, line, spacing);
                    let ux = anchorX;
                    if (layer.align === "center") ux -= w / 2;
                    else if (layer.align === "right") ux -= w;
                    targetCtx.fillRect(ux, ly + drawFontSize * 0.42, w, Math.max(2, drawFontSize * 0.07));
                }
            });
            targetCtx.restore();
        } else if (layer.type === "shape") {
            const hw = layer.w / 2;
            const hh = layer.h / 2;
            buildBlockShapePath(targetCtx, layer.shapeType || "rect", -hw, -hh, layer.w, layer.h, layer.cornerRadius ?? 20);

            if (!layer.noFill) {
                if (layer.useGradient) {
                    const g = targetCtx.createLinearGradient(-hw, -hh, hw, hh);
                    g.addColorStop(0, layer.fill1 || "#8B5CF6");
                    g.addColorStop(1, layer.fill2 || "#06B6D4");
                    targetCtx.fillStyle = g;
                } else {
                    targetCtx.fillStyle = layer.fill1 || "#8B5CF6";
                }
                targetCtx.fill();
            }

            if ((layer.strokeWidth || 0) > 0) {
                targetCtx.strokeStyle = layer.strokeColor || "#F8FAFC";
                targetCtx.lineWidth = layer.strokeWidth;
                if (layer.strokeStyle === "dashed") targetCtx.setLineDash([14, 9]);
                else if (layer.strokeStyle === "dotted") targetCtx.setLineDash([4, 6]);
                targetCtx.lineJoin = "round";
                targetCtx.stroke();
                targetCtx.setLineDash([]);
            }
        } else if (layer.type === "icon") {
            const path2D = new Path2D(layer.pathData);
            targetCtx.save();
            targetCtx.scale(layer.w / 24, layer.h / 24);
            targetCtx.translate(-12, -12);
            targetCtx.fillStyle = layer.fill || "#F8FAFC";
            targetCtx.strokeStyle = layer.fill || "#F8FAFC";
            targetCtx.lineWidth = 1.4;
            targetCtx.lineCap = "round";
            targetCtx.lineJoin = "round";
            targetCtx.fill(path2D);
            targetCtx.stroke(path2D);
            targetCtx.restore();
        }

        targetCtx.restore();
    }

    function buildBlockShapePath(targetCtx, shapeType, x, y, w, h, radius) {
        const cx = x + w / 2;
        const cy = y + h / 2;
        targetCtx.beginPath();
        if (shapeType === "rounded") {
            targetCtx.roundRect(x, y, w, h, Math.min(radius || 20, w / 2, h / 2));
        } else if (shapeType === "pill") {
            targetCtx.roundRect(x, y, w, h, Math.min(w, h) / 2);
        } else if (shapeType === "circle" || shapeType === "oval") {
            targetCtx.ellipse(cx, cy, w / 2, h / 2, 0, 0, Math.PI * 2);
        } else if (shapeType === "triangle") {
            targetCtx.moveTo(cx, y);
            targetCtx.lineTo(x + w, y + h);
            targetCtx.lineTo(x, y + h);
            targetCtx.closePath();
        } else if (shapeType === "diamond") {
            targetCtx.moveTo(cx, y);
            targetCtx.lineTo(x + w, cy);
            targetCtx.lineTo(cx, y + h);
            targetCtx.lineTo(x, cy);
            targetCtx.closePath();
        } else if (shapeType === "pentagon" || shapeType === "hexagon" || shapeType === "octagon") {
            const sides = shapeType === "pentagon" ? 5 : shapeType === "hexagon" ? 6 : 8;
            const startAng = shapeType === "octagon" ? Math.PI / 8 : -Math.PI / 2;
            for (let i = 0; i < sides; i++) {
                const a = startAng + (Math.PI * 2 * i) / sides;
                const px = cx + (w / 2) * Math.cos(a);
                const py = cy + (h / 2) * Math.sin(a);
                if (i === 0) targetCtx.moveTo(px, py); else targetCtx.lineTo(px, py);
            }
            targetCtx.closePath();
        } else if (shapeType === "star" || shapeType === "burst") {
            const spikes = shapeType === "burst" ? 8 : 5;
            const innerF = shapeType === "burst" ? 0.34 : 0.22;
            for (let i = 0; i < spikes * 2; i++) {
                const rx = i % 2 === 0 ? w / 2 : w * innerF;
                const ry = i % 2 === 0 ? h / 2 : h * innerF;
                const a = (Math.PI / spikes) * i - Math.PI / 2;
                const px = cx + rx * Math.cos(a);
                const py = cy + ry * Math.sin(a);
                if (i === 0) targetCtx.moveTo(px, py); else targetCtx.lineTo(px, py);
            }
            targetCtx.closePath();
        } else if (shapeType === "shield") {
            targetCtx.moveTo(cx, y);
            targetCtx.lineTo(x + w, y + h * 0.16);
            targetCtx.lineTo(x + w * 0.94, y + h * 0.62);
            targetCtx.quadraticCurveTo(x + w * 0.85, y + h * 0.88, cx, y + h);
            targetCtx.quadraticCurveTo(x + w * 0.15, y + h * 0.88, x + w * 0.06, y + h * 0.62);
            targetCtx.lineTo(x, y + h * 0.16);
            targetCtx.closePath();
        } else if (shapeType === "arrow") {
            targetCtx.moveTo(x, y + h * 0.26);
            targetCtx.lineTo(x + w * 0.62, y + h * 0.26);
            targetCtx.lineTo(x + w * 0.62, y);
            targetCtx.lineTo(x + w, cy);
            targetCtx.lineTo(x + w * 0.62, y + h);
            targetCtx.lineTo(x + w * 0.62, y + h * 0.74);
            targetCtx.lineTo(x, y + h * 0.74);
            targetCtx.closePath();
        } else if (shapeType === "ribbon") {
            const notch = Math.min(w * 0.12, 34);
            targetCtx.moveTo(x, y);
            targetCtx.lineTo(x + w, y);
            targetCtx.lineTo(x + w - notch, cy);
            targetCtx.lineTo(x + w, y + h);
            targetCtx.lineTo(x, y + h);
            targetCtx.lineTo(x + notch, cy);
            targetCtx.closePath();
        } else if (shapeType === "callout") {
            const bodyH = h * 0.78;
            targetCtx.moveTo(x, y);
            targetCtx.lineTo(x + w, y);
            targetCtx.lineTo(x + w, y + bodyH);
            targetCtx.lineTo(x + w * 0.42, y + bodyH);
            targetCtx.lineTo(x + w * 0.26, y + h);
            targetCtx.lineTo(x + w * 0.26, y + bodyH);
            targetCtx.lineTo(x, y + bodyH);
            targetCtx.closePath();
        } else {
            targetCtx.rect(x, y, w, h);
        }
    }

    /* ==================== CROP SHAPE PATH BUILDER ==================== */
    function buildCropShapePath(targetCtx, rect, shape, radius) {
        const { x, y, w, h } = rect;
        const cx = x + w / 2;
        const cy = y + h / 2;
        targetCtx.beginPath();

        if (shape === "circle") {
            targetCtx.ellipse(cx, cy, w / 2, h / 2, 0, 0, Math.PI * 2);
        } else if (shape === "rounded") {
            const r = Math.min(radius || 36, w / 2, h / 2);
            targetCtx.roundRect(x, y, w, h, r);
        } else if (shape === "diamond") {
            targetCtx.moveTo(cx, y);
            targetCtx.lineTo(x + w, cy);
            targetCtx.lineTo(cx, y + h);
            targetCtx.lineTo(x, cy);
            targetCtx.closePath();
        } else if (shape === "hexagon") {
            for (let i = 0; i < 6; i++) {
                const a = (Math.PI / 3) * i - Math.PI / 2;
                const px = cx + (w / 2) * Math.cos(a);
                const py = cy + (h / 2) * Math.sin(a);
                if (i === 0) targetCtx.moveTo(px, py);
                else targetCtx.lineTo(px, py);
            }
            targetCtx.closePath();
        } else if (shape === "shield") {
            targetCtx.moveTo(cx, y);
            targetCtx.lineTo(x + w, y + h * 0.16);
            targetCtx.lineTo(x + w * 0.94, y + h * 0.62);
            targetCtx.quadraticCurveTo(x + w * 0.85, y + h * 0.88, cx, y + h);
            targetCtx.quadraticCurveTo(x + w * 0.15, y + h * 0.88, x + w * 0.06, y + h * 0.62);
            targetCtx.lineTo(x, y + h * 0.16);
            targetCtx.closePath();
        } else if (shape === "star") {
            const spikes = 5;
            for (let i = 0; i < spikes * 2; i++) {
                const rX = i % 2 === 0 ? w / 2 : w * 0.22;
                const rY = i % 2 === 0 ? h / 2 : h * 0.22;
                const a = (Math.PI / spikes) * i - Math.PI / 2;
                const px = cx + rX * Math.cos(a);
                const py = cy + rY * Math.sin(a);
                if (i === 0) targetCtx.moveTo(px, py);
                else targetCtx.lineTo(px, py);
            }
            targetCtx.closePath();
        } else {
            targetCtx.rect(x, y, w, h);
        }
    }

    function drawCropOverlay(targetCtx, rect) {
        targetCtx.save();

        if (state.cropShape === "freeform") {
            // Freeform Lasso / Polygon Cutout Overlay
            targetCtx.fillStyle = "rgba(7, 8, 13, 0.52)";
            targetCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);

            const pts = state.freeformPoints || [];
            if (pts.length > 0) {
                targetCtx.beginPath();
                targetCtx.moveTo(pts[0].x, pts[0].y);
                for (let i = 1; i < pts.length; i++) targetCtx.lineTo(pts[i].x, pts[i].y);
                if (pts.length > 2) targetCtx.closePath();

                targetCtx.fillStyle = "rgba(6, 182, 212, 0.18)";
                targetCtx.fill();
                targetCtx.strokeStyle = "#06B6D4";
                targetCtx.lineWidth = 3.5;
                targetCtx.setLineDash([8, 5]);
                targetCtx.stroke();
                targetCtx.setLineDash([]);

                // Draw vertex handles (only show sparse handles if freehand drag created many points)
                const step = pts.length > 40 ? Math.ceil(pts.length / 24) : 1;
                for (let i = 0; i < pts.length; i += step) {
                    targetCtx.beginPath();
                    targetCtx.arc(pts[i].x, pts[i].y, 6.5, 0, Math.PI * 2);
                    targetCtx.fillStyle = i === 0 ? "#8B5CF6" : "#06B6D4";
                    targetCtx.fill();
                    targetCtx.lineWidth = 2;
                    targetCtx.strokeStyle = "#F8FAFC";
                    targetCtx.stroke();
                }
            }
            targetCtx.restore();
            if ($("cropDimReadout")) $("cropDimReadout").textContent = pts.length >= 3 ? `Freeform Path: ${pts.length} pts — Ready to Cut` : `Click or drag on canvas to draw cutout (${pts.length} pts)`;
            if ($("hudCropDims")) $("hudCropDims").textContent = `Freeform Lasso (${pts.length} pts)`;
            return;
        }

        targetCtx.fillStyle = "rgba(7, 8, 13, 0.62)";
        targetCtx.beginPath();
        targetCtx.rect(0, 0, CANVAS_W, CANVAS_H);
        targetCtx.rect(rect.x, rect.y, rect.w, rect.h);
        targetCtx.fill("evenodd");

        // Grid inside crop box
        if (state.cropGrid !== "none") {
            targetCtx.strokeStyle = "rgba(248, 250, 252, 0.42)";
            targetCtx.lineWidth = 1.4;
            if (state.cropGrid === "thirds") {
                for (let i = 1; i <= 2; i++) {
                    targetCtx.beginPath();
                    targetCtx.moveTo(rect.x + (rect.w * i) / 3, rect.y);
                    targetCtx.lineTo(rect.x + (rect.w * i) / 3, rect.y + rect.h);
                    targetCtx.moveTo(rect.x, rect.y + (rect.h * i) / 3);
                    targetCtx.lineTo(rect.x + rect.w, rect.y + (rect.h * i) / 3);
                    targetCtx.stroke();
                }
            } else if (state.cropGrid === "golden") {
                [0.382, 0.618].forEach((f) => {
                    targetCtx.beginPath();
                    targetCtx.moveTo(rect.x + rect.w * f, rect.y);
                    targetCtx.lineTo(rect.x + rect.w * f, rect.y + rect.h);
                    targetCtx.moveTo(rect.x, rect.y + rect.h * f);
                    targetCtx.lineTo(rect.x + rect.w, rect.y + rect.h * f);
                    targetCtx.stroke();
                });
            } else if (state.cropGrid === "crosshair") {
                targetCtx.beginPath();
                targetCtx.moveTo(rect.x + rect.w / 2, rect.y);
                targetCtx.lineTo(rect.x + rect.w / 2, rect.y + rect.h);
                targetCtx.moveTo(rect.x, rect.y + rect.h / 2);
                targetCtx.lineTo(rect.x + rect.w, rect.y + rect.h / 2);
                targetCtx.stroke();
            }
        }

        // Bounding crop rectangle
        targetCtx.strokeStyle = "rgba(6, 182, 212, 0.65)";
        targetCtx.lineWidth = 2;
        targetCtx.setLineDash([6, 4]);
        targetCtx.strokeRect(rect.x, rect.y, rect.w, rect.h);
        targetCtx.setLineDash([]);

        // Active Cutout Shape Preview Outline
        buildCropShapePath(targetCtx, rect, state.cropShape, state.cropRadius);
        targetCtx.strokeStyle = "#06B6D4";
        targetCtx.lineWidth = 3.5;
        targetCtx.stroke();

        // 4 Corner Handles
        [[rect.x, rect.y], [rect.x + rect.w, rect.y], [rect.x + rect.w, rect.y + rect.h], [rect.x, rect.y + rect.h]].forEach(([px, py]) => {
            targetCtx.beginPath();
            targetCtx.arc(px, py, 11, 0, Math.PI * 2);
            targetCtx.fillStyle = "#06B6D4";
            targetCtx.fill();
            targetCtx.lineWidth = 3;
            targetCtx.strokeStyle = "#F8FAFC";
            targetCtx.stroke();
        });

        targetCtx.restore();

        const dimStr = `${Math.round(rect.w)} × ${Math.round(rect.h)} px`;
        if ($("cropDimReadout")) $("cropDimReadout").textContent = `Crop: ${dimStr} (${state.cropShape})`;
        if ($("hudCropDims")) $("hudCropDims").textContent = `Crop ${dimStr}`;
    }

    function drawTransformGizmo(targetCtx, layer) {
        targetCtx.save();
        targetCtx.translate(layer.x, layer.y);
        targetCtx.rotate(layer.rotation || 0);
        const hw = layer.w / 2;
        const hh = layer.h / 2;

        targetCtx.strokeStyle = "#8B5CF6";
        targetCtx.lineWidth = 2.5;
        targetCtx.setLineDash([9, 6]);
        targetCtx.strokeRect(-hw, -hh, layer.w, layer.h);
        targetCtx.setLineDash([]);

        const rotY = -hh - 36;
        targetCtx.strokeStyle = "#06B6D4";
        targetCtx.lineWidth = 2.5;
        targetCtx.beginPath();
        targetCtx.moveTo(0, -hh);
        targetCtx.lineTo(0, rotY);
        targetCtx.stroke();

        targetCtx.beginPath();
        targetCtx.arc(0, rotY, 11, 0, Math.PI * 2);
        targetCtx.fillStyle = "#06B6D4";
        targetCtx.fill();
        targetCtx.lineWidth = 3;
        targetCtx.strokeStyle = "#F8FAFC";
        targetCtx.stroke();

        // 4 Corner Handles
        [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].forEach(([cx, cy]) => {
            targetCtx.beginPath();
            targetCtx.arc(cx, cy, 9.5, 0, Math.PI * 2);
            targetCtx.fillStyle = "#F8FAFC";
            targetCtx.fill();
            targetCtx.lineWidth = 3;
            targetCtx.strokeStyle = "#8B5CF6";
            targetCtx.stroke();
        });

        // 4 Side Edge Free-Form Stretch Pill Handles (Enabled on ALL layers including PowerPoint Text Boxes!)
        const sideHandles = [
            { x: 0, y: -hh, w: 22, h: 9 },
            { x: hw, y: 0, w: 9, h: 22 },
            { x: 0, y: hh, w: 22, h: 9 },
            { x: -hw, y: 0, w: 9, h: 22 }
        ];
        sideHandles.forEach((sh) => {
            targetCtx.beginPath();
            targetCtx.roundRect(sh.x - sh.w / 2, sh.y - sh.h / 2, sh.w, sh.h, 5);
            targetCtx.fillStyle = "#06B6D4";
            targetCtx.fill();
            targetCtx.lineWidth = 2;
            targetCtx.strokeStyle = "#F8FAFC";
            targetCtx.stroke();
        });
        targetCtx.restore();
    }

    function renderSceneToContext(targetCtx, includeOverlays = true) {
        targetCtx.save();
        targetCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
        drawBackground(targetCtx);

        for (const layer of state.layers) {
            drawLayer(targetCtx, layer);
        }

        drawCardFinish(targetCtx);

        if (includeOverlays) {
            if (state.showSlotGuide) {
                const slot = getActiveArtSlot();
                targetCtx.save();
                targetCtx.strokeStyle = "rgba(6, 182, 212, 0.78)";
                targetCtx.lineWidth = 2.5;
                targetCtx.setLineDash([10, 6]);
                targetCtx.strokeRect(slot.x, slot.y, slot.w, slot.h);
                targetCtx.restore();
            }
            if (state.snapLines.v || state.snapLines.h) {
                targetCtx.save();
                targetCtx.strokeStyle = "#06B6D4";
                targetCtx.lineWidth = 2;
                targetCtx.setLineDash([8, 6]);
                if (state.snapLines.v) {
                    targetCtx.beginPath(); targetCtx.moveTo(CANVAS_W / 2, 0); targetCtx.lineTo(CANVAS_W / 2, CANVAS_H); targetCtx.stroke();
                }
                if (state.snapLines.h) {
                    targetCtx.beginPath(); targetCtx.moveTo(0, CANVAS_H / 2); targetCtx.lineTo(CANVAS_W, CANVAS_H / 2); targetCtx.stroke();
                }
                targetCtx.restore();
            }

            if (state.cropMode && state.cropRect) {
                drawCropOverlay(targetCtx, state.cropRect);
            } else {
                const sel = getSelectedLayer();
                if (sel && sel.visible) drawTransformGizmo(targetCtx, sel);
            }
        }
        targetCtx.restore();
    }

    function updateFloatingContextMenu() {
        const menu = $("canvasContextMenu");
        if (!menu) return;
        const sel = getSelectedLayer();
        if (!sel || state.cropMode) {
            menu.hidden = true;
            return;
        }
        menu.hidden = false;
        $("cctxCrop").hidden = !(sel.type === "image" || sel.type === "frame");
        $("cctxBehind").hidden = sel.type === "frame";
        $("cctxLock").textContent = sel.locked ? "Unlock" : "Lock";

        // Position near top of selected layer inside canvasFrameShell
        const displayH = canvas.getBoundingClientRect().height || 600;
        const topPx = ((sel.y - sel.h / 2) / CANVAS_H) * displayH - 46;
        menu.style.top = `${clamp(topPx, 8, Math.max(12, displayH - 48))}px`;
    }

    function renderCanvas() {
        if (!ctx) return;
        renderSceneToContext(ctx, true);
        updateFloatingContextMenu();
    }

    function setupHighDpiCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = CANVAS_W * dpr;
        canvas.height = CANVAS_H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        applyZoomToCanvasDisplay();
    }

    /* ==================== ZOOM ==================== */
    function setZoom(percent) {
        const clamped = clamp(Math.round(percent), 50, 160);
        state.zoom = clamped / 100;
        $("zoomRange").value = String(clamped);
        $("zoomReadout").textContent = `${clamped}%`;
        applyZoomToCanvasDisplay();
        updateFloatingContextMenu();
    }

    function applyZoomToCanvasDisplay() {
        const baseHeight = Math.min(window.innerHeight - 190, 680);
        const baseScale = clamp(baseHeight / CANVAS_H, 0.34, 0.72);
        canvas.style.width = `${Math.round(CANVAS_W * baseScale * state.zoom)}px`;
        canvas.style.height = `${Math.round(CANVAS_H * baseScale * state.zoom)}px`;
    }

    /* ==================== POINTER INTERACTIONS ==================== */
    function getCanvasPoint(evt) {
        const rect = canvas.getBoundingClientRect();
        return {
            x: ((evt.clientX - rect.left) / rect.width) * CANVAS_W,
            y: ((evt.clientY - rect.top) / rect.height) * CANVAS_H
        };
    }

    function toLayerLocal(pt, layer) {
        const dx = pt.x - layer.x;
        const dy = pt.y - layer.y;
        const cos = Math.cos(-(layer.rotation || 0));
        const sin = Math.sin(-(layer.rotation || 0));
        return { x: dx * cos - dy * sin, y: dx * sin + dy * cos };
    }

    function hitTestGizmo(pt, layer) {
        if (!layer || !layer.visible) return null;
        const local = toLayerLocal(pt, layer);
        const hw = layer.w / 2;
        const hh = layer.h / 2;
        if (Math.hypot(local.x, local.y - (-hh - 36)) <= 22) return "rotate";
        if (Math.hypot(local.x + hw, local.y + hh) <= 22) return "tl";
        if (Math.hypot(local.x - hw, local.y + hh) <= 22) return "tr";
        if (Math.hypot(local.x - hw, local.y - hh) <= 22) return "br";
        if (Math.hypot(local.x + hw, local.y - hh) <= 22) return "bl";
        if (Math.hypot(local.x, local.y + hh) <= 20) return "tm";
        if (Math.hypot(local.x - hw, local.y) <= 20) return "rm";
        if (Math.hypot(local.x, local.y - hh) <= 20) return "bm";
        if (Math.hypot(local.x + hw, local.y) <= 20) return "lm";
        return null;
    }

    function hitTestCropHandle(pt, rect) {
        if (Math.hypot(pt.x - rect.x, pt.y - rect.y) <= 26) return "crop-tl";
        if (Math.hypot(pt.x - (rect.x + rect.w), pt.y - rect.y) <= 26) return "crop-tr";
        if (Math.hypot(pt.x - (rect.x + rect.w), pt.y - (rect.y + rect.h)) <= 26) return "crop-br";
        if (Math.hypot(pt.x - rect.x, pt.y - (rect.y + rect.h)) <= 26) return "crop-bl";
        if (pt.x >= rect.x && pt.x <= rect.x + rect.w && pt.y >= rect.y && pt.y <= rect.y + rect.h) return "crop-move";
        return null;
    }

    /* ==================== ALPHA-AWARE HIT TESTING (SELECT THROUGH TRANSPARENT) ==================== */
    function getAlphaSampler(src, img) {
        const key = resolveSrc(src);
        if (alphaMapCache.has(key)) return alphaMapCache.get(key);
        if (!img || !img.complete || !img.naturalWidth) return null;

        const maxDim = 420;
        const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
        const w = Math.max(1, Math.round(img.naturalWidth * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        const cctx = c.getContext("2d", { willReadFrequently: true });
        cctx.drawImage(img, 0, 0, w, h);

        try {
            // Probe once to detect CORS taint
            cctx.getImageData(0, 0, 1, 1);
            const entry = { ctx: cctx, w, h, tainted: false };
            alphaMapCache.set(key, entry);
            return entry;
        } catch (_) {
            const entry = { tainted: true };
            alphaMapCache.set(key, entry);
            return entry;
        }
    }

    function isPointOpaqueOnLayer(layer, local) {
        if (Math.abs(local.x) > layer.w / 2 || Math.abs(local.y) > layer.h / 2) return false;

        // Respect Circular Mask transparency
        if (layer.circleMask) {
            const r = Math.min(layer.w, layer.h) / 2;
            if (Math.hypot(local.x, local.y) > r) return false;
        }

        if (layer.type === "frame" || layer.type === "image") {
            const img = imageCache.get(resolveSrc(layer.src));
            const sampler = getAlphaSampler(layer.src, img);
            if (sampler && !sampler.tainted) {
                let u = (local.x + layer.w / 2) / layer.w;
                let v = (local.y + layer.h / 2) / layer.h;
                if (layer.flipH) u = 1 - u;
                if (layer.flipV) v = 1 - v;
                const px = clamp(Math.floor(u * sampler.w), 0, sampler.w - 1);
                const py = clamp(Math.floor(v * sampler.h), 0, sampler.h - 1);
                const alpha = sampler.ctx.getImageData(px, py, 1, 1).data[3];
                // Transparent pixel -> pass selection right through to layers underneath!
                if (alpha < 18) return false;
            }
        }
        return true;
    }

    function hitTestTopLayer(pt) {
        for (let i = state.layers.length - 1; i >= 0; i--) {
            const l = state.layers[i];
            if (!l.visible || l.locked) continue;
            const local = toLayerLocal(pt, l);
            if (isPointOpaqueOnLayer(l, local)) return l;
        }
        return null;
    }

    canvas.addEventListener("pointerdown", (evt) => {
        const pt = getCanvasPoint(evt);
        canvas.setPointerCapture(evt.pointerId);

        if (state.cropMode && state.cropRect) {
            if (state.cropShape === "freeform") {
                state.isDrawingFreeform = true;
                state.freeformPoints.push({ x: clamp(pt.x, 0, CANVAS_W), y: clamp(pt.y, 0, CANVAS_H) });
                renderCanvas();
                return;
            }
            const hit = hitTestCropHandle(pt, state.cropRect);
            if (hit) state.drag = { mode: hit, startPt: pt, origRect: { ...state.cropRect } };
            return;
        }

        const sel = getSelectedLayer();
        if (sel && !sel.locked) {
            const gizmo = hitTestGizmo(pt, sel);
            if (gizmo) {
                state.drag = {
                    mode: gizmo === "rotate" ? "rotate" : "resize",
                    handle: gizmo,
                    layer: sel,
                    startPt: pt,
                    origX: sel.x, origY: sel.y, origW: sel.w, origH: sel.h,
                    origRot: sel.rotation || 0, origFontSize: sel.fontSize || 40
                };
                return;
            }
        }

        const hitLayer = hitTestTopLayer(pt);
        if (hitLayer) {
            state.selectedId = hitLayer.id;
            syncAllInspectors();
            state.drag = { mode: "move", layer: hitLayer, startPt: pt, origX: hitLayer.x, origY: hitLayer.y };
            renderCanvas();
        } else {
            state.selectedId = null;
            syncAllInspectors();
            renderCanvas();
        }
    });

    canvas.addEventListener("pointermove", (evt) => {
        const pt = getCanvasPoint(evt);

        // Freeform Lasso drag-drawing
        if (state.cropMode && state.cropShape === "freeform" && state.isDrawingFreeform) {
            const last = state.freeformPoints[state.freeformPoints.length - 1];
            if (!last || Math.hypot(pt.x - last.x, pt.y - last.y) >= 12) {
                state.freeformPoints.push({ x: clamp(pt.x, 0, CANVAS_W), y: clamp(pt.y, 0, CANVAS_H) });
                renderCanvas();
            }
            return;
        }

        if (!state.drag) {
            if (state.cropMode && state.cropRect) {
                if (state.cropShape === "freeform") { canvas.style.cursor = "crosshair"; return; }
                const hit = hitTestCropHandle(pt, state.cropRect);
                canvas.style.cursor = hit === "crop-move" ? "move" : hit ? "nwse-resize" : "default";
                return;
            }
            const sel = getSelectedLayer();
            const gizmo = sel && !sel.locked ? hitTestGizmo(pt, sel) : null;
            if (gizmo === "rotate") canvas.style.cursor = "grab";
            else if (gizmo === "tm" || gizmo === "bm") canvas.style.cursor = "ns-resize";
            else if (gizmo === "lm" || gizmo === "rm") canvas.style.cursor = "ew-resize";
            else if (gizmo) canvas.style.cursor = "nwse-resize";
            else canvas.style.cursor = hitTestTopLayer(pt) ? "move" : "default";
            return;
        }

        const d = state.drag;
        if (d.mode.startsWith("crop-")) {
            const dx = pt.x - d.startPt.x;
            const dy = pt.y - d.startPt.y;
            const r = { ...d.origRect };
            const minSize = 60;
            const ratio = state.cropRatio === "free" ? null : Number(state.cropRatio);

            if (d.mode === "crop-move") {
                r.x = clamp(d.origRect.x + dx, 0, CANVAS_W - r.w);
                r.y = clamp(d.origRect.y + dy, 0, CANVAS_H - r.h);
            } else if (d.mode === "crop-br") {
                r.w = clamp(d.origRect.w + dx, minSize, CANVAS_W - d.origRect.x);
                r.h = ratio ? clamp(r.w / ratio, minSize, CANVAS_H - d.origRect.y) : clamp(d.origRect.h + dy, minSize, CANVAS_H - d.origRect.y);
                if (ratio) r.w = r.h * ratio;
            } else if (d.mode === "crop-tl") {
                const nx = clamp(d.origRect.x + dx, 0, d.origRect.x + d.origRect.w - minSize);
                const ny = clamp(d.origRect.y + dy, 0, d.origRect.y + d.origRect.h - minSize);
                r.w = d.origRect.w + (d.origRect.x - nx);
                r.h = ratio ? r.w / ratio : d.origRect.h + (d.origRect.y - ny);
                r.x = d.origRect.x + d.origRect.w - r.w;
                r.y = d.origRect.y + d.origRect.h - r.h;
            } else if (d.mode === "crop-tr") {
                r.w = clamp(d.origRect.w + dx, minSize, CANVAS_W - d.origRect.x);
                r.h = ratio ? r.w / ratio : clamp(d.origRect.h - dy, minSize, d.origRect.y + d.origRect.h);
                r.y = d.origRect.y + d.origRect.h - r.h;
            } else if (d.mode === "crop-bl") {
                const nx = clamp(d.origRect.x + dx, 0, d.origRect.x + d.origRect.w - minSize);
                r.w = d.origRect.w + (d.origRect.x - nx);
                r.h = ratio ? r.w / ratio : clamp(d.origRect.h + dy, minSize, CANVAS_H - d.origRect.y);
                r.x = d.origRect.x + d.origRect.w - r.w;
            }

            r.x = clamp(r.x, 0, CANVAS_W - minSize);
            r.y = clamp(r.y, 0, CANVAS_H - minSize);
            r.w = clamp(r.w, minSize, CANVAS_W - r.x);
            r.h = clamp(r.h, minSize, CANVAS_H - r.y);
            state.cropRect = r;
            renderCanvas();
            return;
        }

        const layer = d.layer;
        if (d.mode === "move") {
            let nx = d.origX + (pt.x - d.startPt.x);
            let ny = d.origY + (pt.y - d.startPt.y);
            state.snapLines.v = false;
            state.snapLines.h = false;
            if (state.snapEnabled) {
                if (Math.abs(nx - CANVAS_W / 2) <= SNAP_THRESHOLD) { nx = CANVAS_W / 2; state.snapLines.v = true; }
                if (Math.abs(ny - CANVAS_H / 2) <= SNAP_THRESHOLD) { ny = CANVAS_H / 2; state.snapLines.h = true; }
            }
            layer.x = nx;
            layer.y = ny;
            renderCanvas();
        } else if (d.mode === "rotate") {
            const angle = Math.atan2(pt.y - layer.y, pt.x - layer.x) + Math.PI / 2;
            let finalAngle = angle;
            for (const sa of [0, Math.PI / 2, Math.PI, -Math.PI / 2, -Math.PI]) {
                if (Math.abs(angle - sa) < 0.05) { finalAngle = sa; break; }
            }
            layer.rotation = finalAngle;
            renderCanvas();
        } else if (d.mode === "resize") {
            // Side handles (tm, bm, lm, rm) or Shift+Corner => Free-Form Independent Width/Height Resize (PowerPoint Style!)
            const isSide = d.handle === "tm" || d.handle === "bm" || d.handle === "lm" || d.handle === "rm";
            if (isSide || evt.shiftKey) {
                const localNow = toLayerLocal(pt, { x: d.origX, y: d.origY, rotation: d.origRot });
                if (d.handle === "lm" || d.handle === "rm") {
                    layer.w = Math.max(60, Math.abs(localNow.x) * 2);
                    if (layer.type === "text" && (layer.fitMode === "wrap" || !layer.fitMode)) {
                        measureTextLayerBox(layer, true);
                    }
                } else if (d.handle === "tm" || d.handle === "bm") {
                    layer.h = Math.max(36, Math.abs(localNow.y) * 2);
                } else {
                    layer.w = Math.max(60, Math.abs(localNow.x) * 2);
                    layer.h = Math.max(36, Math.abs(localNow.y) * 2);
                }
                syncLayerPrecisionCard();
            } else {
                const startDist = Math.max(10, Math.hypot(d.startPt.x - layer.x, d.startPt.y - layer.y));
                const curDist = Math.max(10, Math.hypot(pt.x - layer.x, pt.y - layer.y));
                const ratio = clamp(curDist / startDist, 0.15, 6);
                if (layer.type === "text") {
                    layer.w = Math.max(60, d.origW * ratio);
                    layer.h = Math.max(36, d.origH * ratio);
                    if (layer.fitMode !== "stretch") {
                        layer.fontSize = clamp(Math.round(d.origFontSize * ratio), 12, 160);
                    }
                    syncTextInspector();
                    syncLayerPrecisionCard();
                } else {
                    layer.w = Math.max(36, d.origW * ratio);
                    layer.h = Math.max(36, d.origH * ratio);
                    syncLayerPrecisionCard();
                }
            }
            renderCanvas();
        }
    });

    function finishPointerDrag() {
        if (state.isDrawingFreeform) {
            state.isDrawingFreeform = false;
            renderCanvas();
            return;
        }
        if (!state.drag) return;
        const wasLayerTransform = !state.drag.mode.startsWith("crop-");
        state.drag = null;
        state.snapLines.v = false;
        state.snapLines.h = false;
        if (wasLayerTransform) pushHistory();
        renderCanvas();
    }
    canvas.addEventListener("pointerup", finishPointerDrag);
    canvas.addEventListener("pointercancel", finishPointerDrag);

    /* ==================== SUPER ADVANCED CROP / SHAPE CUT ==================== */
    function enterCropMode() {
        const sel = getSelectedLayer();
        if (!sel || (sel.type !== "image" && sel.type !== "frame")) {
            showToast("Select an image or frame layer to crop.");
            return;
        }
        state.cropMode = true;
        const x = clamp(sel.x - sel.w / 2, 0, CANVAS_W - 60);
        const y = clamp(sel.y - sel.h / 2, 0, CANVAS_H - 60);
        const w = clamp(sel.w, 60, CANVAS_W - x);
        const h = clamp(sel.h, 60, CANVAS_H - y);
        state.cropRect = { x, y, w, h };

        $("cropStudioControls").hidden = false;
        $("cropFloatingHud").hidden = false;
        $("btnToggleCropMode").textContent = "Cropping...";
        switchTool("photoshop", false);
        renderCanvas();
    }

    function exitCropMode(rerender = true) {
        state.cropMode = false;
        state.cropRect = null;
        if ($("cropStudioControls")) $("cropStudioControls").hidden = true;
        if ($("cropFloatingHud")) $("cropFloatingHud").hidden = true;
        if ($("btnToggleCropMode")) $("btnToggleCropMode").textContent = "Enter Crop";
        if (rerender) renderCanvas();
    }

    function applyCropAspectRatio(ratioVal) {
        state.cropRatio = ratioVal;
        document.querySelectorAll("[data-crop-ratio]").forEach((b) => b.classList.toggle("active", b.dataset.cropRatio === ratioVal));
        if (!state.cropRect || ratioVal === "free") { renderCanvas(); return; }

        const ratio = Number(ratioVal);
        const r = state.cropRect;
        const cx = r.x + r.w / 2;
        const cy = r.y + r.h / 2;
        let nw = r.w;
        let nh = nw / ratio;
        if (nh > CANVAS_H - 40) { nh = CANVAS_H - 40; nw = nh * ratio; }
        if (nw > CANVAS_W - 40) { nw = CANVAS_W - 40; nh = nw / ratio; }
        state.cropRect = {
            x: clamp(cx - nw / 2, 0, CANVAS_W - nw),
            y: clamp(cy - nh / 2, 0, CANVAS_H - nh),
            w: nw, h: nh
        };
        renderCanvas();
    }

    async function applyCrop() {
        const sel = getSelectedLayer();
        if (!sel || !state.cropRect) { exitCropMode(); return; }

        const r = state.cropRect;
        const temp = document.createElement("canvas");
        temp.width = CANVAS_W;
        temp.height = CANVAS_H;
        const tctx = temp.getContext("2d");

        const cleanLayer = {
            ...sel, opacity: 100, brightness: 100, contrast: 100, saturation: 100,
            hue: 0, sepia: 0, grayscale: 0, invert: 0, blur: 0, shadowBlur: 0,
            blendMode: "source-over", circleMask: false
        };
        drawLayer(tctx, cleanLayer);

        let cropBounds = r;
        if (state.cropShape === "freeform") {
            const pts = state.freeformPoints || [];
            if (pts.length < 3) {
                showToast("Draw or click at least 3 points for Freeform Cut.");
                return;
            }
            const xs = pts.map((p) => p.x);
            const ys = pts.map((p) => p.y);
            const minX = clamp(Math.floor(Math.min(...xs)), 0, CANVAS_W - 10);
            const minY = clamp(Math.floor(Math.min(...ys)), 0, CANVAS_H - 10);
            const maxX = clamp(Math.ceil(Math.max(...xs)), minX + 10, CANVAS_W);
            const maxY = clamp(Math.ceil(Math.max(...ys)), minY + 10, CANVAS_H);
            cropBounds = { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
        }

        const out = document.createElement("canvas");
        out.width = Math.max(1, Math.round(cropBounds.w));
        out.height = Math.max(1, Math.round(cropBounds.h));
        const octx = out.getContext("2d");

        // Apply chosen Cutout Shape or Freeform Polygon clip
        octx.save();
        if (state.cropShape === "freeform") {
            const pts = state.freeformPoints;
            octx.beginPath();
            octx.moveTo(pts[0].x - cropBounds.x, pts[0].y - cropBounds.y);
            for (let i = 1; i < pts.length; i++) {
                octx.lineTo(pts[i].x - cropBounds.x, pts[i].y - cropBounds.y);
            }
            octx.closePath();
        } else {
            buildCropShapePath(octx, { x: 0, y: 0, w: out.width, h: out.height }, state.cropShape, state.cropRadius);
        }
        octx.clip();
        octx.drawImage(temp, cropBounds.x, cropBounds.y, cropBounds.w, cropBounds.h, 0, 0, out.width, out.height);
        octx.restore();

        try {
            const croppedUrl = out.toDataURL("image/png");
            await loadImage(croppedUrl);
            if (!sel.origSrc) sel.origSrc = sel.src;
            sel.src = croppedUrl;
            sel.x = cropBounds.x + cropBounds.w / 2;
            sel.y = cropBounds.y + cropBounds.h / 2;
            sel.w = out.width;
            sel.h = out.height;
            sel.rotation = 0;
            sel.flipH = false;
            sel.flipV = false;
            state.freeformPoints = [];

            exitCropMode(false);
            pushHistory();
            syncAllInspectors();
            renderCanvas();
            showToast(`Applied ${state.cropShape} cutout (${out.width}×${out.height})`);
        } catch (_) {
            showToast("Cannot crop cross-origin image without CORS headers.");
            exitCropMode();
        }
    }

    /* ==================== FILE UPLOADS ==================== */
    function readFileAsCompressedDataUrl(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onerror = () => reject(new Error("Read failed"));
            reader.onload = () => {
                const raw = reader.result;
                const img = new Image();
                img.onload = () => {
                    const maxDim = 1200;
                    if (img.naturalWidth <= maxDim && img.naturalHeight <= maxDim && file.size < 450 * 1024) {
                        resolve(raw);
                        return;
                    }
                    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
                    const c = document.createElement("canvas");
                    c.width = Math.round(img.naturalWidth * scale);
                    c.height = Math.round(img.naturalHeight * scale);
                    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
                    resolve(c.toDataURL(file.type === "image/png" ? "image/png" : "image/jpeg", 0.88));
                };
                img.onerror = () => resolve(raw);
                img.src = raw;
            };
            reader.readAsDataURL(file);
        });
    }

    async function handleDeviceFiles(files, asBackground = false) {
        if (!files || !files.length) return;
        for (const file of files) {
            if (!file.type.startsWith("image/")) continue;
            try {
                const dataUrl = await readFileAsCompressedDataUrl(file);
                const cleanName = file.name.replace(/\.[^.]+$/, "");
                const asset = { id: uid("upload"), name: cleanName, category: asBackground ? "Background" : "Custom", src: dataUrl, custom: true, isBg: asBackground };
                state.customAssets.unshift(asset);
                saveCustomAssets();
                if (asBackground) {
                    await applyBackgroundImage(asset);
                } else {
                    await addImageLayer(asset.name, asset.src, state.placeMode);
                }
            } catch (_) {
                showToast(`Failed to import ${file.name}`);
            }
        }
        renderAssetsGrid();
        renderBackgroundsGrid();
    }

    /* ==================== EXPORT & SAVE TO DECK ==================== */
    function exportCardPng() {
        const scale = Number(state.exportScale) || 2;
        const out = document.createElement("canvas");
        out.width = CANVAS_W * scale;
        out.height = CANVAS_H * scale;
        const octx = out.getContext("2d");
        octx.scale(scale, scale);
        renderSceneToContext(octx, false);

        try {
            const dataUrl = out.toDataURL("image/png");
            const link = document.createElement("a");
            const safeTitle = (state.cardTitle || "aetherforge-card").toLowerCase().replace(/[^a-z0-9]+/g, "-");
            link.download = `${safeTitle}-${out.width}x${out.height}.png`;
            link.href = dataUrl;
            link.click();
            showToast(`Exported ${out.width}×${out.height} High-Res PNG!`);
        } catch (_) {
            showToast("Export blocked by an external image without CORS headers.");
        }
    }

    function openSaveDeckModal() {
        const modal = $("modalSaveDeck");
        if (!modal) { saveCurrentCardToDeck(); return; }
        $("saveCardNameInput").value = state.cardTitle || "Untitled Mythic Card";
        $("saveCardRaritySelect").value = state.cardRarity || "Mythic";

        const hasExisting = !!(state.activeDeckCardId && state.deck.some((c) => c.id === state.activeDeckCardId));
        $("saveModeRow").hidden = !hasExisting;
        state.saveMode = hasExisting ? "update" : "new";
        document.querySelectorAll("[data-save-mode]").forEach((b) => b.classList.toggle("active", b.dataset.saveMode === state.saveMode));

        modal.showModal();
        setTimeout(() => {
            $("saveCardNameInput").focus();
            $("saveCardNameInput").select();
        }, 30);
    }

    async function saveCurrentCardToDeck(customTitle, customRarity, modeOverride) {
        if (customTitle) {
            state.cardTitle = customTitle.trim() || "Untitled Card";
            $("cardTitleMeta").value = state.cardTitle;
        }
        if (customRarity) state.cardRarity = customRarity;

        const thumb = document.createElement("canvas");
        thumb.width = CANVAS_W;
        thumb.height = CANVAS_H;
        const tctx = thumb.getContext("2d");
        renderSceneToContext(tctx, false);

        let previewUrl = "";
        try { previewUrl = thumb.toDataURL("image/png"); } catch (_) { previewUrl = ""; }

        const cleanLayers = state.layers.map((l) => {
            const copy = JSON.parse(JSON.stringify(l));
            if (copy.origSrc && copy.origSrc === copy.src) delete copy.origSrc;
            return copy;
        });

        const effectiveMode = modeOverride || state.saveMode;
        const cardId = (effectiveMode === "update" && state.activeDeckCardId) ? state.activeDeckCardId : uid("card");

        const cardRecord = {
            id: cardId,
            title: state.cardTitle || "Untitled Card",
            rarity: state.cardRarity || "Mythic",
            savedAt: new Date().toLocaleString(),
            savedTs: Date.now(),
            preview: previewUrl,
            bgConfig: JSON.parse(JSON.stringify(state.bgConfig)),
            cardFinish: state.cardFinish,
            cardFinishOpacity: state.cardFinishOpacity,
            finishVisible: state.finishVisible,
            layers: cleanLayers
        };

        state.activeDeckCardId = cardId;

        if (window.AetherDeckDB) {
            await window.AetherDeckDB.saveCard(cardRecord);
            state.deck = await window.AetherDeckDB.getAll();
        } else {
            state.deck.unshift(cardRecord);
            saveDeckStorage();
        }
        scheduleAutoSave();
        updateBadges();
        showToast(`Saved "${cardRecord.title}" to My Deck!`);
    }

    /* ==================== RENDER INSPECTOR PANELS ==================== */
    function renderTemplates() {
        const row = $("templateChipsRow");
        if (!row) return;
        const tpls = window.CARD_TEMPLATES || [];
        row.innerHTML = tpls.map((t) =>
            `<button type="button" class="filter-chip" data-tpl-id="${t.id}">${t.name}</button>`
        ).join("");
        row.querySelectorAll("[data-tpl-id]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const found = tpls.find((t) => t.id === btn.dataset.tplId);
                if (found) applyCardTemplate(found);
            });
        });
    }

    function renderFramesGrid() {
        const frames = window.CARD_FRAMES || [];
        const cats = ["All", ...new Set(frames.map((f) => f.category))];
        const chipsEl = $("frameCategoryChips");
        chipsEl.innerHTML = cats.map((c) =>
            `<button type="button" class="filter-chip ${state.frameCategory === c ? "active" : ""}" data-fcat="${c}">${c}</button>`
        ).join("");

        const activeFrameId = getActiveFrameLayer()?.frameId;
        const q = state.frameSearch.toLowerCase();
        const filtered = frames.filter((f) =>
            (state.frameCategory === "All" || f.category === state.frameCategory) &&
            (!q || f.name.toLowerCase().includes(q) || f.category.toLowerCase().includes(q))
        );

        const grid = $("framesGrid");
        grid.innerHTML = filtered.map((f) => `
      <div class="asset-card ${activeFrameId === f.id ? "active" : ""}" data-frame-id="${f.id}">
        <div class="asset-thumb"><img src="${resolveSrc(f.src)}" alt="${f.name}" loading="lazy" /></div>
        <div class="asset-meta"><span class="asset-name">${f.name}</span><span class="asset-cat">${f.category}</span></div>
      </div>
    `).join("");

        chipsEl.querySelectorAll("[data-fcat]").forEach((b) => b.addEventListener("click", () => { state.frameCategory = b.dataset.fcat; renderFramesGrid(); }));
        grid.querySelectorAll("[data-frame-id]").forEach((c) => c.addEventListener("click", () => {
            const found = frames.find((f) => f.id === c.dataset.frameId);
            if (found) applyCardFrame(found);
        }));
    }

    function renderBackgroundsGrid() {
        const customBgs = state.customAssets.filter((a) => a.isBg || a.category === "Background");
        const allBgs = [...customBgs, ...(window.CARD_BACKGROUNDS || [])];
        const cats = ["All", ...new Set(allBgs.map((b) => b.category))];

        const chipsEl = $("bgCategoryChips");
        chipsEl.innerHTML = cats.map((c) =>
            `<button type="button" class="filter-chip ${state.bgCategory === c ? "active" : ""}" data-bgcat="${c}">${c}</button>`
        ).join("");

        const q = state.bgSearch.toLowerCase();
        const filtered = allBgs.filter((b) =>
            (state.bgCategory === "All" || b.category === state.bgCategory) &&
            (!q || b.name.toLowerCase().includes(q) || b.category.toLowerCase().includes(q))
        );

        const grid = $("backgroundsGrid");
        grid.innerHTML = filtered.map((b) => `
      <div class="asset-card ${state.bgConfig.bgId === b.id ? "active" : ""}" data-bg-id="${b.id}">
        <div class="asset-thumb"><img src="${resolveSrc(b.src)}" alt="${b.name}" loading="lazy" /></div>
        <div class="asset-meta"><span class="asset-name">${b.name}</span><span class="asset-cat">${b.category}</span></div>
      </div>
    `).join("");

        chipsEl.querySelectorAll("[data-bgcat]").forEach((btn) => btn.addEventListener("click", () => { state.bgCategory = btn.dataset.bgcat; renderBackgroundsGrid(); }));
        grid.querySelectorAll("[data-bg-id]").forEach((card) => card.addEventListener("click", () => {
            const found = allBgs.find((x) => x.id === card.dataset.bgId);
            if (found) applyBackgroundImage(found);
        }));
    }

    function renderBgSwatches() {
        const row = $("bgColorSwatches");
        if (!row) return;
        row.innerHTML = BG_SWATCHES.map((s, idx) =>
            `<button type="button" class="swatch-dot" data-swatch-idx="${idx}" title="${s.name}" style="background:linear-gradient(135deg, ${s.c1}, ${s.c2}, ${s.c3})"></button>`
        ).join("");
        row.querySelectorAll("[data-swatch-idx]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const s = BG_SWATCHES[Number(btn.dataset.swatchIdx)];
                state.bgConfig.c1 = s.c1;
                state.bgConfig.c2 = s.c2;
                state.bgConfig.c3 = s.c3;
                state.bgConfig.src = "";
                state.bgConfig.bgId = "";
                syncBgInspector();
                pushHistory();
                renderBackgroundsGrid();
                renderCanvas();
                showToast(`Applied palette: ${s.name}`);
            });
        });
    }

    function renderAssetsGrid() {
        const allArts = [...state.customAssets, ...(window.CARD_ARTWORKS || [])];
        const cats = ["All", "Custom", ...new Set((window.CARD_ARTWORKS || []).map((a) => a.category))];
        const chipsEl = $("assetCategoryChips");
        chipsEl.innerHTML = cats.map((c) =>
            `<button type="button" class="filter-chip ${state.assetCategory === c ? "active" : ""}" data-acat="${c}">${c}</button>`
        ).join("");

        const q = state.assetSearch.toLowerCase();
        const filtered = allArts.filter((a) =>
            (state.assetCategory === "All" || a.category === state.assetCategory) &&
            (!q || a.name.toLowerCase().includes(q) || a.category.toLowerCase().includes(q))
        );

        const grid = $("studioAssetsGrid");
        grid.innerHTML = filtered.length ? filtered.map((a) => `
      <div class="asset-card" data-art-id="${a.id}">
        <div class="asset-thumb square"><img src="${resolveSrc(a.src)}" alt="${a.name}" loading="lazy" /></div>
        <div class="asset-meta"><span class="asset-name">${a.name}</span><span class="asset-cat">${a.category}</span></div>
      </div>
    `).join("") : `<div class="empty-hint" style="grid-column:1/-1">No matching artworks. Upload or import by URL!</div>`;

        chipsEl.querySelectorAll("[data-acat]").forEach((b) => b.addEventListener("click", () => { state.assetCategory = b.dataset.acat; renderAssetsGrid(); }));
        grid.querySelectorAll("[data-art-id]").forEach((c) => c.addEventListener("click", () => {
            const found = allArts.find((a) => a.id === c.dataset.artId);
            if (found) addImageLayer(found.name, found.src, state.placeMode);
        }));
    }

    function renderShapesGrid() {
        const grid = $("shapesGrid");
        if (!grid) return;
        grid.innerHTML = POWERPOINT_SHAPES.map((s) => `
      <button type="button" class="icon-tile" data-shape-id="${s.id}" title="Insert ${s.name}">
        <svg viewBox="0 0 24 24" fill="${state.shapeNoFill ? "none" : state.shapeFill1}" stroke="${state.shapeStrokeColor}" stroke-width="1.6">
          ${s.svg}
        </svg>
        <span>${s.name}</span>
      </button>
    `).join("");

        grid.querySelectorAll("[data-shape-id]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const found = POWERPOINT_SHAPES.find((x) => x.id === btn.dataset.shapeId);
                if (found) addShapeLayer(found);
            });
        });
    }

    function syncShapeInspector() {
        const sel = getSelectedLayer();
        if (sel && sel.type === "shape") {
            $("shapeFill1").value = sel.fill1 || "#8B5CF6";
            $("shapeFill2").value = sel.fill2 || "#06B6D4";
            $("shapeUseGradient").checked = !!sel.useGradient;
            $("shapeNoFill").checked = !!sel.noFill;
            $("shapeStrokeColor").value = sel.strokeColor || "#F8FAFC";
            $("shapeStrokeStyle").value = sel.strokeStyle || "solid";
            $("shapeStrokeWidth").value = String(sel.strokeWidth ?? 4);
            $("shapeStrokeWidthVal").textContent = `${sel.strokeWidth ?? 4}px`;
            $("shapeRadiusRange").value = String(sel.cornerRadius ?? 20);
            $("shapeRadiusVal").textContent = `${sel.cornerRadius ?? 20}px`;
        }
    }

    function renderIconsList(gridId, chipsId, searchVal, catKey, closeModalOnPick = false) {
        const cats = ["All", ...new Set(VECTOR_ICONS.map((i) => i.cat))];
        const chipsEl = $(chipsId);
        chipsEl.innerHTML = cats.map((c) =>
            `<button type="button" class="filter-chip ${state[catKey] === c ? "active" : ""}" data-icat="${c}">${c}</button>`
        ).join("");

        const q = searchVal.toLowerCase();
        const filtered = VECTOR_ICONS.filter((i) =>
            (state[catKey] === "All" || i.cat === state[catKey]) &&
            (!q || i.name.toLowerCase().includes(q) || i.cat.toLowerCase().includes(q))
        );

        const grid = $(gridId);
        grid.innerHTML = filtered.map((ico) => `
      <button type="button" class="icon-tile" data-icon-id="${ico.id}" title="${ico.name} (${ico.cat})">
        <svg viewBox="0 0 24 24" fill="${state.iconFill}" stroke="${state.iconFill}" stroke-width="1.2"
             style="filter: drop-shadow(0 0 ${Math.min(8, state.iconGlowBlur / 2)}px ${state.iconGlow});">
          <path d="${ico.path}" />
        </svg>
        <span>${ico.name}</span>
      </button>
    `).join("");

        chipsEl.querySelectorAll("[data-icat]").forEach((b) => b.addEventListener("click", () => {
            state[catKey] = b.dataset.icat;
            renderIconsList(gridId, chipsId, searchVal, catKey, closeModalOnPick);
        }));
        grid.querySelectorAll("[data-icon-id]").forEach((t) => t.addEventListener("click", () => {
            const found = VECTOR_ICONS.find((i) => i.id === t.dataset.iconId);
            if (found) {
                addIconLayer(found);
                if (closeModalOnPick) $("modalIconBrowser").close();
            }
        }));
    }

    function renderLayersList() {
        const list = $("layersList");
        $("layerCountBadge").textContent = String(state.layers.length);
        if (!state.layers.length) {
            list.innerHTML = `<div class="empty-hint">Canvas is empty. Pick a Template, Frame, Artwork, or Text!</div>`;
        } else {
            list.innerHTML = [...state.layers].reverse().map((l) => {
                let thumbHtml = "";
                if ((l.type === "frame" || l.type === "image") && l.src) {
                    thumbHtml = `<img src="${resolveSrc(l.src)}" alt="${l.name}" />`;
                } else if (l.type === "shape") {
                    const shp = POWERPOINT_SHAPES.find((s) => s.id === l.shapeType);
                    thumbHtml = `<svg viewBox="0 0 24 24" width="20" height="20" fill="${l.noFill ? "none" : (l.fill1 || "#8B5CF6")}" stroke="${l.strokeColor || "#F8FAFC"}" stroke-width="1.8">${shp ? shp.svg : '<rect x="3" y="5" width="18" height="14"/>'}</svg>`;
                } else if (l.type === "icon" && l.pathData) {
                    thumbHtml = `<svg viewBox="0 0 24 24" width="20" height="20" fill="${l.fill || "#F8FAFC"}"><path d="${l.pathData}"/></svg>`;
                } else {
                    thumbHtml = `<span style="color:${l.fill || "#F8FAFC"};font-weight:800">Aa</span>`;
                }

                return `
          <div class="layer-item ${l.id === state.selectedId ? "selected" : ""}" data-layer-id="${l.id}">
            <span class="layer-thumb-preview">${thumbHtml}</span>
            <div class="layer-info">
              <span class="layer-name">${l.name}</span>
              <span class="layer-sub">${l.type.toUpperCase()} • ${Math.round(l.w)}×${Math.round(l.h)} • ${Math.round(l.opacity)}%</span>
            </div>
            <div class="layer-item-actions">
              <button type="button" class="layer-mini-icon" data-layer-edit="${l.id}" title="Edit / Customize Layer">✎</button>
              <button type="button" class="layer-mini-icon ${l.visible ? "" : "muted"}" data-layer-vis="${l.id}" title="Toggle Visibility">${l.visible ? "👁" : "⊘"}</button>
              <button type="button" class="layer-mini-icon ${l.locked ? "" : "muted"}" data-layer-lock="${l.id}" title="Toggle Lock">${l.locked ? "🔒" : "🔓"}</button>
            </div>
          </div>
        `;
            }).join("");

            list.querySelectorAll("[data-layer-id]").forEach((row) => row.addEventListener("click", (e) => {
                if (e.target.closest("[data-layer-vis]") || e.target.closest("[data-layer-lock]") || e.target.closest("[data-layer-edit]")) return;
                state.selectedId = row.dataset.layerId;
                syncAllInspectors();
                renderCanvas();
            }));

            list.querySelectorAll("[data-layer-edit]").forEach((btn) => btn.addEventListener("click", () => {
                state.selectedId = btn.dataset.layerEdit;
                const l = getSelectedLayer();
                syncAllInspectors();
                renderCanvas();
                if (l) {
                    const targetTool = l.type === "text" ? "text" : l.type === "icon" ? "icons" : "photoshop";
                    switchTool(targetTool, true);
                }
            }));

            list.querySelectorAll("[data-layer-vis]").forEach((btn) => btn.addEventListener("click", () => {
                const l = state.layers.find((x) => x.id === btn.dataset.layerVis);
                if (!l) return;
                l.visible = !l.visible;
                pushHistory();
                renderLayersList();
                renderCanvas();
            }));

            list.querySelectorAll("[data-layer-lock]").forEach((btn) => btn.addEventListener("click", () => {
                const l = state.layers.find((x) => x.id === btn.dataset.layerLock);
                if (!l) return;
                l.locked = !l.locked;
                pushHistory();
                renderLayersList();
                updateFloatingContextMenu();
            }));
        }

        // Scene Base & Foil Overlay list (so EVERYTHING on the card is visible & editable in Layers!)
        const sceneList = $("layersSceneList");
        if (sceneList) {
            const bg = state.bgConfig;
            const bgLabel = bg.src ? "Image Background" : bg.fillType === "none" ? "None (Transparent PNG)" : `${bg.fillType.toUpperCase()} Color`;
            const bgThumb = bg.src
                ? `<img src="${resolveSrc(bg.src)}" alt="BG" />`
                : bg.fillType === "none"
                    ? `<span>∅</span>`
                    : `<span style="width:100%;height:100%;background:linear-gradient(135deg,${bg.c1},${bg.c2})"></span>`;

            sceneList.innerHTML = `
        <div class="layer-item" data-scene-open="backgrounds">
          <span class="layer-thumb-preview">✨</span>
          <div class="layer-info">
            <span class="layer-name">Holographic Finish</span>
            <span class="layer-sub">${state.cardFinish.toUpperCase()} • ${state.cardFinishOpacity}%</span>
          </div>
          <div class="layer-item-actions">
            <button type="button" class="layer-mini-icon" data-scene-edit="backgrounds" title="Customize Foil">✎</button>
            <button type="button" class="layer-mini-icon ${state.finishVisible !== false ? "" : "muted"}" id="btnToggleFinishVis" title="Toggle Foil">${state.finishVisible !== false ? "👁" : "⊘"}</button>
          </div>
        </div>
        <div class="layer-item" data-scene-open="backgrounds">
          <span class="layer-thumb-preview">${bgThumb}</span>
          <div class="layer-info">
            <span class="layer-name">Card Background</span>
            <span class="layer-sub">${bgLabel}</span>
          </div>
          <div class="layer-item-actions">
            <button type="button" class="layer-mini-icon" data-scene-edit="backgrounds" title="Customize Background">✎</button>
            <button type="button" class="layer-mini-icon ${bg.visible !== false ? "" : "muted"}" id="btnToggleBgVis" title="Toggle Background">${bg.visible !== false ? "👁" : "⊘"}</button>
          </div>
        </div>
      `;

            sceneList.querySelectorAll("[data-scene-edit]").forEach((b) => b.addEventListener("click", (e) => {
                e.stopPropagation();
                switchTool("backgrounds", true);
            }));
            sceneList.querySelectorAll("[data-scene-open]").forEach((row) => row.addEventListener("click", (e) => {
                if (e.target.closest("button")) return;
                switchTool("backgrounds", true);
            }));
            const btnBgVis = $("btnToggleBgVis");
            if (btnBgVis) btnBgVis.addEventListener("click", (e) => {
                e.stopPropagation();
                state.bgConfig.visible = state.bgConfig.visible === false ? true : false;
                pushHistory(); renderLayersList(); renderCanvas();
            });
            const btnFinVis = $("btnToggleFinishVis");
            if (btnFinVis) btnFinVis.addEventListener("click", (e) => {
                e.stopPropagation();
                state.finishVisible = state.finishVisible === false ? true : false;
                pushHistory(); renderLayersList(); renderCanvas();
            });
        }

        syncLayerPrecisionCard();
    }

    function syncLayerPrecisionCard() {
        const card = $("layerPrecisionCard");
        if (!card) return;
        const sel = getSelectedLayer();
        card.hidden = !sel;
        if (!sel) return;

        $("layerRenameInput").value = sel.name || "";
        $("layerPosX").value = String(Math.round(sel.x));
        $("layerPosY").value = String(Math.round(sel.y));
        $("layerSizeW").value = String(Math.round(sel.w));
        $("layerSizeH").value = String(Math.round(sel.h));
        const deg = Math.round(((sel.rotation || 0) * 180) / Math.PI);
        $("layerRotRange").value = String(clamp(deg, -180, 180));
        $("layerRotVal").textContent = `${deg}°`;
        $("layerOpacityQuick").value = String(Math.round(sel.opacity ?? 100));
        $("layerOpacityQuickVal").textContent = `${Math.round(sel.opacity ?? 100)}%`;
    }

    /* ==================== INSPECTOR SYNC ==================== */
    function syncBgInspector() {
        const bg = state.bgConfig;
        document.querySelectorAll("[data-bg-type]").forEach((b) => b.classList.toggle("active", b.dataset.bgType === bg.fillType));
        $("bgColor1").value = bg.c1;
        $("bgColor2").value = bg.c2;
        $("bgColor3").value = bg.c3;
        $("bgAngleRange").value = String(bg.angle);
        $("bgAngleVal").textContent = `${bg.angle}°`;
        $("bgDimRange").value = String(bg.dim);
        $("bgDimVal").textContent = `${bg.dim}%`;
        $("bgBlurRange").value = String(bg.blur);
        $("bgBlurVal").textContent = `${bg.blur}px`;
        $("bgVignetteRange").value = String(bg.vignette);
        $("bgVignetteVal").textContent = `${bg.vignette}%`;
        $("cardFinishSelect").value = state.cardFinish;
        $("cardFinishOpacity").value = String(state.cardFinishOpacity);
        $("cardFinishOpacityVal").textContent = `${state.cardFinishOpacity}%`;
    }

    function syncTextInspector() {
        const sel = getSelectedLayer();
        const isText = sel && sel.type === "text";
        $("textEmptyHint").hidden = !!isText;
        $("textEditorFields").hidden = !isText;
        if (!isText) return;

        $("textContentInput").value = sel.text || "";
        $("fontFamilySelect").value = sel.fontFamily || "'Cinzel', serif";
        $("fontSizeRange").value = String(sel.fontSize || 42);
        $("fontSizeVal").textContent = `${sel.fontSize || 42}px`;
        $("btnTextBold").classList.toggle("active", !!sel.bold);
        $("btnTextItalic").classList.toggle("active", !!sel.italic);
        $("btnTextUnderline").classList.toggle("active", !!sel.underline);
        $("btnTextUpper").classList.toggle("active", !!sel.uppercase);
        $("btnTextBgBox").classList.toggle("active", !!sel.bgBox);
        document.querySelectorAll("[data-align]").forEach((b) => b.classList.toggle("active", b.dataset.align === (sel.align || "center")));
        document.querySelectorAll("[data-valign]").forEach((b) => b.classList.toggle("active", b.dataset.valign === (sel.valign || "middle")));
        document.querySelectorAll("[data-text-fit]").forEach((b) => b.classList.toggle("active", b.dataset.textFit === (sel.fitMode || "wrap")));
        $("textFillColor").value = sel.fill || "#F8FAFC";
        $("textGradColor").value = sel.gradColor || "#06B6D4";
        $("chkTextGradient").checked = !!sel.useGradient;
        $("textStrokeColor").value = sel.strokeColor || "#07080D";
        $("textBoxColor").value = sel.bgBoxColor || "#11131C";
        $("textStrokeWidth").value = String(sel.strokeWidth ?? 4);
        $("textStrokeWidthVal").textContent = `${sel.strokeWidth ?? 4}px`;
        $("textLetterSpacing").value = String(sel.letterSpacing ?? 0);
        $("textLetterSpacingVal").textContent = `${sel.letterSpacing ?? 0}px`;
        $("textLineHeight").value = String(sel.lineHeight ?? 1.2);
        $("textLineHeightVal").textContent = String(sel.lineHeight ?? 1.2);
    }

    function syncFxInspector() {
        const sel = getSelectedLayer();
        $("fxSelectedName").textContent = sel ? `${sel.name} (${sel.type.toUpperCase()})` : "No layer selected";
        if (!sel) return;

        $("btnCircleMask").classList.toggle("active", !!sel.circleMask);
        $("btnFlipH").classList.toggle("active", !!sel.flipH);
        $("btnFlipV").classList.toggle("active", !!sel.flipV);
        $("blendModeSelect").value = sel.blendMode || "source-over";

        const map = [
            ["fxOpacity", "opacity", "%"],
            ["fxBrightness", "brightness", "%"],
            ["fxContrast", "contrast", "%"],
            ["fxSaturation", "saturation", "%"],
            ["fxHue", "hue", "°"],
            ["fxSepia", "sepia", "%"],
            ["fxGrayscale", "grayscale", "%"],
            ["fxInvert", "invert", "%"],
            ["fxBlur", "blur", "px"],
            ["fxShadowBlur", "shadowBlur", "px"]
        ];
        map.forEach(([id, prop, unit]) => {
            const val = sel[prop] ?? (prop === "opacity" || prop === "brightness" || prop === "contrast" || prop === "saturation" ? 100 : 0);
            $(id).value = String(val);
            $(`${id}Val`).textContent = `${val}${unit}`;
        });
        $("fxShadowColor").value = sel.shadowColor || "#8B5CF6";
    }

    function syncAllInspectors() {
        syncBgInspector();
        syncShapeInspector();
        syncTextInspector();
        syncFxInspector();
        renderLayersList();
        updateFloatingContextMenu();
    }

    /* ==================== TOOL SWITCHING & MOBILE DOCK ==================== */
    const TOOL_TITLES = {
        frames: "Card Frames & Templates",
        backgrounds: "Backgrounds & Foil Finish",
        assets: "Assets, VFX & Uploads",
        text: "Text & Pro Typography",
        icons: "80+ Vector Icons Library",
        photoshop: "Super Crop & Photoshop FX",
        layers: "Layers Stack"
    };

    function switchTool(toolName, openMobileSheet = false) {
        state.activeTool = toolName;
        $("drawerTitle").textContent = TOOL_TITLES[toolName] || "Inspector";
        document.querySelectorAll("[data-tool]").forEach((b) => b.classList.toggle("active", b.dataset.tool === toolName));
        document.querySelectorAll("[data-mobile-tool]").forEach((b) => b.classList.toggle("active", b.dataset.mobileTool === toolName));
        document.querySelectorAll(".tool-panel").forEach((p) => p.classList.toggle("active", p.dataset.panel === toolName));

        const drawer = $("studioDrawer");
        if (window.innerWidth >= 960) drawer.classList.remove("collapsed");
        else if (openMobileSheet) drawer.classList.add("sheet-open");
    }

    function setupMobileDraggableDock() {
        const wrapper = $("mobileDockWrapper");
        const handle = $("mobileDockHandle");
        if (!wrapper || !handle) return;

        let dragging = false, startY = 0, startBottom = 14;
        handle.addEventListener("pointerdown", (e) => {
            dragging = true; startY = e.clientY;
            startBottom = parseFloat(getComputedStyle(wrapper).bottom) || 14;
            handle.setPointerCapture(e.pointerId);
            wrapper.style.transition = "none";
        });
        handle.addEventListener("pointermove", (e) => {
            if (!dragging) return;
            wrapper.style.bottom = `${clamp(startBottom + (startY - e.clientY), 12, Math.max(120, window.innerHeight - 230))}px`;
        });
        const endDrag = () => {
            if (!dragging) return;
            dragging = false;
            wrapper.style.transition = "bottom 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)";
        };
        handle.addEventListener("pointerup", endDrag);
        handle.addEventListener("pointercancel", endDrag);

        const sheetBar = $("sheetDragBar");
        const drawer = $("studioDrawer");
        let sheetY = 0, sheetDrag = false;
        sheetBar.addEventListener("pointerdown", (e) => { sheetDrag = true; sheetY = e.clientY; sheetBar.setPointerCapture(e.pointerId); });
        sheetBar.addEventListener("pointerup", (e) => { if (sheetDrag && e.clientY - sheetY > 40) drawer.classList.remove("sheet-open"); sheetDrag = false; });
    }

    function setupDialogs() {
        document.querySelectorAll("dialog.af-modal").forEach((dialog) => {
            if (!("closedBy" in HTMLDialogElement.prototype)) {
                dialog.addEventListener("click", (event) => {
                    if (event.target !== dialog) return;
                    const rect = dialog.getBoundingClientRect();
                    const inside = rect.top <= event.clientY && event.clientY <= rect.top + rect.height && rect.left <= event.clientX && event.clientX <= rect.left + rect.width;
                    if (!inside) dialog.close();
                });
            }
            dialog.querySelectorAll("[data-close-modal]").forEach((btn) => btn.addEventListener("click", () => dialog.close()));
        });
    }

    /* ==================== EVENT WIRING ==================== */
    function bindEvents() {
        // Desktop Rail & Mobile Dock
        document.querySelectorAll("[data-tool]").forEach((b) => b.addEventListener("click", () => switchTool(b.dataset.tool)));
        $("btnToggleDrawer").addEventListener("click", () => $("studioDrawer").classList.toggle("collapsed"));
        document.querySelectorAll("[data-mobile-tool]").forEach((b) => b.addEventListener("click", () => switchTool(b.dataset.mobileTool, true)));
        $("btnCloseSheet").addEventListener("click", () => $("studioDrawer").classList.remove("sheet-open"));

        // Floating Preview Context Edit Menu
        $("cctxEdit").addEventListener("click", () => {
            const sel = getSelectedLayer();
            if (!sel) return;
            const targetTool = sel.type === "text" ? "text" : (sel.type === "icon" || sel.type === "shape") ? "icons" : "photoshop";
            switchTool(targetTool, true);
            if (sel.type === "shape") {
                document.querySelectorAll("[data-si-tab]").forEach((b) => b.classList.toggle("active", b.dataset.siTab === "shapes"));
                $("subpanel-shapes").hidden = false;
                $("subpanel-icons").hidden = true;
            }
        });
        $("cctxCrop").addEventListener("click", () => enterCropMode());
        $("cctxFlip").addEventListener("click", () => {
            const sel = getSelectedLayer();
            if (!sel) return;
            sel.flipH = !sel.flipH;
            pushHistory(); syncFxInspector(); renderCanvas();
        });
        $("cctxBehind").addEventListener("click", () => moveSelectedRelativeToFrame(true));
        $("cctxUp").addEventListener("click", () => moveLayerOrder(1));
        $("cctxDup").addEventListener("click", duplicateSelectedLayer);
        $("cctxLock").addEventListener("click", () => {
            const sel = getSelectedLayer();
            if (!sel) return;
            sel.locked = !sel.locked;
            pushHistory(); syncAllInspectors();
            showToast(sel.locked ? "Layer locked" : "Layer unlocked");
        });
        $("cctxDel").addEventListener("click", deleteSelectedLayer);

        // Mobile Contextual Mini-Icons
        $("mCtxUpload").addEventListener("click", () => $("deviceFileInput").click());
        $("mCtxLink").addEventListener("click", () => $("modalUrlImport").showModal());
        $("mCtxCrop").addEventListener("click", () => (state.cropMode ? exitCropMode() : enterCropMode()));
        $("mCtxBold").addEventListener("click", () => {
            const sel = getSelectedLayer();
            if (sel && sel.type === "text") { sel.bold = !sel.bold; measureTextLayerBox(sel); pushHistory(); syncTextInspector(); renderCanvas(); }
            else showToast("Select a text layer to toggle Bold.");
        });
        $("mCtxUp").addEventListener("click", () => moveLayerOrder(1));
        $("mCtxDup").addEventListener("click", duplicateSelectedLayer);
        $("mCtxDel").addEventListener("click", deleteSelectedLayer);

        // Header Actions
        $("btnUndo").addEventListener("click", undo);
        $("btnRedo").addEventListener("click", redo);
        $("btnHeaderUpload").addEventListener("click", () => $("deviceFileInput").click());
        $("btnPanelUpload").addEventListener("click", () => $("deviceFileInput").click());
        $("deviceFileInput").addEventListener("change", (e) => { handleDeviceFiles(e.target.files, false); e.target.value = ""; });

        $("btnUploadBg").addEventListener("click", () => $("bgFileInput").click());
        $("bgFileInput").addEventListener("change", (e) => { handleDeviceFiles(e.target.files, true); e.target.value = ""; });

        const openUrlModal = (defaultTarget = "slot") => {
            state.urlTarget = defaultTarget;
            document.querySelectorAll("[data-url-target]").forEach((b) => b.classList.toggle("active", b.dataset.urlTarget === defaultTarget));
            $("modalUrlImport").showModal();
        };
        $("btnHeaderUrl").addEventListener("click", () => openUrlModal("slot"));
        $("btnPanelUrl").addEventListener("click", () => openUrlModal("slot"));
        $("btnUrlBg").addEventListener("click", () => openUrlModal("background"));

        $("btnSaveDeck").addEventListener("click", openSaveDeckModal);
        document.querySelectorAll("[data-save-mode]").forEach((b) => b.addEventListener("click", () => {
            state.saveMode = b.dataset.saveMode;
            document.querySelectorAll("[data-save-mode]").forEach((x) => x.classList.toggle("active", x === b));
        }));
        if ($("saveDeckForm")) {
            $("saveDeckForm").addEventListener("submit", async (e) => {
                e.preventDefault();
                const title = $("saveCardNameInput").value.trim();
                const rarity = $("saveCardRaritySelect").value;
                $("modalSaveDeck").close();
                await saveCurrentCardToDeck(title, rarity, state.saveMode);
            });
        }
        $("btnExportPng").addEventListener("click", exportCardPng);
        $("btnOpenSettings").addEventListener("click", () => $("modalSettings").showModal());

        // URL Import Modal
        document.querySelectorAll("[data-url-target]").forEach((b) => b.addEventListener("click", () => {
            state.urlTarget = b.dataset.urlTarget;
            document.querySelectorAll("[data-url-target]").forEach((x) => x.classList.toggle("active", x === b));
        }));

        $("urlImportForm").addEventListener("submit", async (e) => {
            e.preventDefault();
            const url = $("urlImageInput").value.trim();
            const name = $("urlAssetName").value.trim() || "Web Asset";
            if (!url) return;
            $("modalUrlImport").close();

            if (state.urlTarget === "frame") {
                const entry = window.registerCardAsset(name, "Frame", url);
                if (entry) await applyCardFrame(entry);
            } else if (state.urlTarget === "background") {
                const asset = { id: uid("bgurl"), name, category: "Background", src: url, custom: true, isBg: true };
                state.customAssets.unshift(asset);
                saveCustomAssets();
                await applyBackgroundImage(asset);
            } else {
                const asset = { id: uid("url"), name, category: "Custom", src: url, custom: true };
                state.customAssets.unshift(asset);
                saveCustomAssets();
                renderAssetsGrid();
                await addImageLayer(name, url, state.urlTarget);
            }
            $("urlImportForm").reset();
        });

        // Frames Panel
        $("frameSearchInput").addEventListener("input", (e) => { state.frameSearch = e.target.value; renderFramesGrid(); });
        $("btnRemoveFrame").addEventListener("click", () => {
            const idx = state.layers.findIndex((l) => l.type === "frame");
            if (idx >= 0) { state.layers.splice(idx, 1); pushHistory(); syncAllInspectors(); renderFramesGrid(); renderCanvas(); showToast("Cleared frame"); }
        });
        $("btnFitArtToSlot").addEventListener("click", snapSelectedArtToSlot);
        $("btnMatchFrameBg").addEventListener("click", () => {
            const frame = getActiveFrameLayer();
            if (!frame || !frame.matchedBgId) { showToast("Apply a mythic frame first to auto-match its background."); return; }
            const bg = (window.CARD_BACKGROUNDS || []).find((b) => b.id === frame.matchedBgId);
            if (bg) applyBackgroundImage(bg);
        });

        // Backgrounds & Foil Panel
        document.querySelectorAll("[data-bg-type]").forEach((btn) => btn.addEventListener("click", () => {
            state.bgConfig.fillType = btn.dataset.bgType;
            state.bgConfig.src = "";
            state.bgConfig.bgId = "";
            syncBgInspector(); pushHistory(); renderBackgroundsGrid(); renderCanvas();
        }));
        $("btnClearBgImage").addEventListener("click", () => {
            state.bgConfig.src = ""; state.bgConfig.bgId = "";
            pushHistory(); renderBackgroundsGrid(); renderCanvas();
            showToast("Switched to custom color/gradient background");
        });
        ["bgColor1", "bgColor2", "bgColor3"].forEach((id, idx) => {
            $(id).addEventListener("input", (e) => {
                state.bgConfig[`c${idx + 1}`] = e.target.value;
                state.bgConfig.src = "";
                state.bgConfig.bgId = "";
                renderCanvas();
            });
            $(id).addEventListener("change", () => pushHistory());
        });
        const bgSliders = [["bgAngleRange", "angle", "bgAngleVal", "°"], ["bgDimRange", "dim", "bgDimVal", "%"], ["bgBlurRange", "blur", "bgBlurVal", "px"], ["bgVignetteRange", "vignette", "bgVignetteVal", "%"]];
        bgSliders.forEach(([id, prop, valId, unit]) => {
            $(id).addEventListener("input", (e) => { state.bgConfig[prop] = Number(e.target.value); $(valId).textContent = `${e.target.value}${unit}`; renderCanvas(); });
            $(id).addEventListener("change", () => pushHistory());
        });
        $("cardFinishSelect").addEventListener("change", (e) => { state.cardFinish = e.target.value; pushHistory(); renderCanvas(); });
        $("cardFinishOpacity").addEventListener("input", (e) => { state.cardFinishOpacity = Number(e.target.value); $("cardFinishOpacityVal").textContent = `${e.target.value}%`; renderCanvas(); });
        $("cardFinishOpacity").addEventListener("change", () => pushHistory());
        $("bgSearchInput").addEventListener("input", (e) => { state.bgSearch = e.target.value; renderBackgroundsGrid(); });

        // Assets Panel
        document.querySelectorAll("[data-place-mode]").forEach((b) => b.addEventListener("click", () => {
            state.placeMode = b.dataset.placeMode;
            document.querySelectorAll("[data-place-mode]").forEach((x) => x.classList.toggle("active", x === b));
        }));
        $("assetSearchInput").addEventListener("input", (e) => { state.assetSearch = e.target.value; renderAssetsGrid(); });

        // Text Panel
        $("btnAddTextLayer").addEventListener("click", () => addTextLayer("custom"));
        document.querySelectorAll("[data-text-preset]").forEach((b) => b.addEventListener("click", () => addTextLayer(b.dataset.textPreset)));
        const updTxt = (fn, commit = false) => {
            const sel = getSelectedLayer();
            if (!sel || sel.type !== "text") return;
            fn(sel);
            if (sel.fitMode === "wrap" || !sel.fitMode) measureTextLayerBox(sel, true);
            syncTextInspector(); renderCanvas();
            if (commit) pushHistory();
        };
        document.querySelectorAll("[data-text-fit]").forEach((b) => b.addEventListener("click", () => updTxt((l) => { l.fitMode = b.dataset.textFit; }, true)));
        document.querySelectorAll("[data-valign]").forEach((b) => b.addEventListener("click", () => updTxt((l) => { l.valign = b.dataset.valign; }, true)));

        const WORDART_PRESETS = {
            gold: { fill: "#FEF08A", gradColor: "#D97706", useGradient: true, strokeColor: "#271404", strokeWidth: 5, shadowBlur: 16, shadowColor: "#F59E0B" },
            neon: { fill: "#22D3EE", gradColor: "#8B5CF6", useGradient: true, strokeColor: "#040812", strokeWidth: 5, shadowBlur: 22, shadowColor: "#06B6D4" },
            ember: { fill: "#FDE047", gradColor: "#DC2626", useGradient: true, strokeColor: "#1F0505", strokeWidth: 5, shadowBlur: 20, shadowColor: "#F97316" },
            frost: { fill: "#F0F9FF", gradColor: "#38BDF8", useGradient: true, strokeColor: "#082F49", strokeWidth: 5, shadowBlur: 18, shadowColor: "#38BDF8" },
            holo: { fill: "#F472B6", gradColor: "#22D3EE", useGradient: true, strokeColor: "#1E1B4B", strokeWidth: 5, shadowBlur: 22, shadowColor: "#8B5CF6" }
        };
        document.querySelectorAll("[data-wordart]").forEach((b) => b.addEventListener("click", () => {
            updTxt((l) => Object.assign(l, WORDART_PRESETS[b.dataset.wordart]), true);
            syncFxInspector();
            showToast(`Applied ${b.textContent} WordArt`);
        }));

        // Double-click any text layer directly on canvas for PowerPoint Inline Text Editing!
        const inlineEditor = $("inlineTextEditor");
        let inlineEditingLayerId = null;

        function closeInlineTextEditor() {
            if (!inlineEditor || inlineEditor.hidden) return;
            const layer = state.layers.find((l) => l.id === inlineEditingLayerId);
            if (layer && layer.type === "text") {
                layer.text = inlineEditor.value;
                if (layer.fitMode === "wrap" || !layer.fitMode) measureTextLayerBox(layer, true);
                pushHistory();
                syncTextInspector();
                renderCanvas();
            }
            inlineEditor.hidden = true;
            inlineEditingLayerId = null;
        }

        canvas.addEventListener("dblclick", (evt) => {
            if (state.cropMode) return;
            const pt = getCanvasPoint(evt);
            const hit = hitTestTopLayer(pt);
            if (!hit || hit.type !== "text" || !inlineEditor) return;

            state.selectedId = hit.id;
            inlineEditingLayerId = hit.id;
            const rect = canvas.getBoundingClientRect();
            const sx = rect.width / CANVAS_W;
            const sy = rect.height / CANVAS_H;

            inlineEditor.value = hit.text || "";
            inlineEditor.style.left = `${(hit.x - hit.w / 2) * sx}px`;
            inlineEditor.style.top = `${(hit.y - hit.h / 2) * sy}px`;
            inlineEditor.style.width = `${Math.max(80, hit.w * sx)}px`;
            inlineEditor.style.height = `${Math.max(40, hit.h * sy)}px`;
            inlineEditor.style.fontFamily = hit.fontFamily;
            inlineEditor.style.fontSize = `${Math.max(12, hit.fontSize * sx)}px`;
            inlineEditor.style.fontWeight = hit.bold ? "700" : "500";
            inlineEditor.style.fontStyle = hit.italic ? "italic" : "normal";
            inlineEditor.style.textAlign = hit.align || "center";
            inlineEditor.style.color = hit.fill || "#F8FAFC";
            inlineEditor.hidden = false;
            inlineEditor.focus();
            inlineEditor.select();
        });

        if (inlineEditor) {
            inlineEditor.addEventListener("input", () => {
                const layer = state.layers.find((l) => l.id === inlineEditingLayerId);
                if (!layer) return;
                layer.text = inlineEditor.value;
                syncTextInspector();
                renderCanvas();
            });
            inlineEditor.addEventListener("blur", closeInlineTextEditor);
            inlineEditor.addEventListener("keydown", (e) => {
                if (e.key === "Escape") { e.preventDefault(); closeInlineTextEditor(); }
            });
        }
        $("textContentInput").addEventListener("input", (e) => updTxt((l) => { l.text = e.target.value; }));
        $("textContentInput").addEventListener("change", () => pushHistory());
        $("fontFamilySelect").addEventListener("change", (e) => updTxt((l) => { l.fontFamily = e.target.value; }, true));
        $("fontSizeRange").addEventListener("input", (e) => updTxt((l) => { l.fontSize = Number(e.target.value); }));
        $("fontSizeRange").addEventListener("change", () => pushHistory());
        $("btnTextBold").addEventListener("click", () => updTxt((l) => { l.bold = !l.bold; }, true));
        $("btnTextItalic").addEventListener("click", () => updTxt((l) => { l.italic = !l.italic; }, true));
        $("btnTextUnderline").addEventListener("click", () => updTxt((l) => { l.underline = !l.underline; }, true));
        $("btnTextUpper").addEventListener("click", () => updTxt((l) => { l.uppercase = !l.uppercase; }, true));
        $("btnTextBgBox").addEventListener("click", () => updTxt((l) => { l.bgBox = !l.bgBox; }, true));
        document.querySelectorAll("[data-align]").forEach((b) => b.addEventListener("click", () => updTxt((l) => { l.align = b.dataset.align; }, true)));
        $("textFillColor").addEventListener("input", (e) => updTxt((l) => { l.fill = e.target.value; }));
        $("textGradColor").addEventListener("input", (e) => updTxt((l) => { l.gradColor = e.target.value; }));
        $("chkTextGradient").addEventListener("change", (e) => updTxt((l) => { l.useGradient = e.target.checked; }, true));
        $("textStrokeColor").addEventListener("input", (e) => updTxt((l) => { l.strokeColor = e.target.value; }));
        $("textBoxColor").addEventListener("input", (e) => updTxt((l) => { l.bgBoxColor = e.target.value; }));
        $("textStrokeWidth").addEventListener("input", (e) => updTxt((l) => { l.strokeWidth = Number(e.target.value); }));
        $("textLetterSpacing").addEventListener("input", (e) => updTxt((l) => { l.letterSpacing = Number(e.target.value); }));
        $("textLineHeight").addEventListener("input", (e) => updTxt((l) => { l.lineHeight = Number(e.target.value); }));

        // Shapes & Icons Sub-Tab Switcher + PowerPoint Shape Style Controls
        document.querySelectorAll("[data-si-tab]").forEach((btn) => btn.addEventListener("click", () => {
            const tab = btn.dataset.siTab;
            document.querySelectorAll("[data-si-tab]").forEach((b) => b.classList.toggle("active", b === btn));
            $("subpanel-shapes").hidden = tab !== "shapes";
            $("subpanel-icons").hidden = tab !== "icons";
        }));

        const updShape = (fn, commit = false) => {
            fn();
            const sel = getSelectedLayer();
            if (sel && sel.type === "shape") {
                sel.fill1 = state.shapeFill1;
                sel.fill2 = state.shapeFill2;
                sel.useGradient = state.shapeUseGradient;
                sel.noFill = state.shapeNoFill;
                sel.strokeColor = state.shapeStrokeColor;
                sel.strokeWidth = state.shapeStrokeWidth;
                sel.strokeStyle = state.shapeStrokeStyle;
                sel.cornerRadius = state.shapeRadius;
                renderCanvas();
                if (commit) { pushHistory(); renderLayersList(); }
            }
            renderShapesGrid();
        };

        $("shapeFill1").addEventListener("input", (e) => updShape(() => { state.shapeFill1 = e.target.value; }));
        $("shapeFill1").addEventListener("change", () => pushHistory());
        $("shapeFill2").addEventListener("input", (e) => updShape(() => { state.shapeFill2 = e.target.value; }));
        $("shapeFill2").addEventListener("change", () => pushHistory());
        $("shapeUseGradient").addEventListener("change", (e) => updShape(() => { state.shapeUseGradient = e.target.checked; }, true));
        $("shapeNoFill").addEventListener("change", (e) => updShape(() => { state.shapeNoFill = e.target.checked; }, true));
        $("shapeStrokeColor").addEventListener("input", (e) => updShape(() => { state.shapeStrokeColor = e.target.value; }));
        $("shapeStrokeColor").addEventListener("change", () => pushHistory());
        $("shapeStrokeStyle").addEventListener("change", (e) => updShape(() => { state.shapeStrokeStyle = e.target.value; }, true));
        $("shapeStrokeWidth").addEventListener("input", (e) => updShape(() => {
            state.shapeStrokeWidth = Number(e.target.value);
            $("shapeStrokeWidthVal").textContent = `${state.shapeStrokeWidth}px`;
        }));
        $("shapeStrokeWidth").addEventListener("change", () => pushHistory());
        $("shapeRadiusRange").addEventListener("input", (e) => updShape(() => {
            state.shapeRadius = Number(e.target.value);
            $("shapeRadiusVal").textContent = `${state.shapeRadius}px`;
        }));
        $("shapeRadiusRange").addEventListener("change", () => pushHistory());

        // Icons Panel
        const syncIcons = (fill, glow, blur) => {
            state.iconFill = fill; state.iconGlow = glow; state.iconGlowBlur = blur;
            $("iconFillPicker").value = fill; $("modalIconFill").value = fill;
            $("iconGlowPicker").value = glow; $("modalIconGlow").value = glow;
            $("iconGlowVal").textContent = `${blur}px`;
            const sel = getSelectedLayer();
            if (sel && sel.type === "icon") { sel.fill = fill; sel.shadowColor = glow; sel.shadowBlur = blur; syncFxInspector(); renderCanvas(); }
            renderIconsList("studioIconsGrid", "iconCategoryChips", state.iconSearch, "iconCategory", false);
            renderIconsList("modalIconsGrid", "modalIconCategories", state.modalIconSearch, "modalIconCategory", true);
        };
        $("iconSearchInput").addEventListener("input", (e) => { state.iconSearch = e.target.value; renderIconsList("studioIconsGrid", "iconCategoryChips", state.iconSearch, "iconCategory", false); });
        $("modalIconSearch").addEventListener("input", (e) => { state.modalIconSearch = e.target.value; renderIconsList("modalIconsGrid", "modalIconCategories", state.modalIconSearch, "modalIconCategory", true); });
        $("iconFillPicker").addEventListener("input", (e) => syncIcons(e.target.value, state.iconGlow, state.iconGlowBlur));
        $("modalIconFill").addEventListener("input", (e) => syncIcons(e.target.value, state.iconGlow, state.iconGlowBlur));
        $("iconGlowPicker").addEventListener("input", (e) => syncIcons(state.iconFill, e.target.value, state.iconGlowBlur));
        $("modalIconGlow").addEventListener("input", (e) => syncIcons(state.iconFill, e.target.value, state.iconGlowBlur));
        $("iconGlowRange").addEventListener("input", (e) => syncIcons(state.iconFill, state.iconGlow, Number(e.target.value)));
        $("btnExpandIconsModal").addEventListener("click", () => {
            renderIconsList("modalIconsGrid", "modalIconCategories", state.modalIconSearch, "modalIconCategory", true);
            $("modalIconBrowser").showModal();
        });

        // Super Crop Studio
        $("btnToggleCropMode").addEventListener("click", () => (state.cropMode ? exitCropMode() : enterCropMode()));
        $("btnApplyCrop").addEventListener("click", applyCrop);
        $("btnHudApplyCrop").addEventListener("click", applyCrop);
        $("btnCancelCrop").addEventListener("click", () => exitCropMode());
        $("btnHudCancelCrop").addEventListener("click", () => exitCropMode());
        document.querySelectorAll("[data-crop-ratio]").forEach((b) => b.addEventListener("click", () => applyCropAspectRatio(b.dataset.cropRatio)));
        document.querySelectorAll("[data-crop-shape]").forEach((b) => b.addEventListener("click", () => {
            state.cropShape = b.dataset.cropShape;
            document.querySelectorAll("[data-crop-shape]").forEach((x) => x.classList.toggle("active", x === b));
            if ($("freeformCropBar")) $("freeformCropBar").hidden = state.cropShape !== "freeform";
            if (state.cropShape === "freeform") state.freeformPoints = [];
            renderCanvas();
        }));
        if ($("btnFreeformUndo")) $("btnFreeformUndo").addEventListener("click", () => { state.freeformPoints.pop(); renderCanvas(); });
        if ($("btnFreeformClear")) $("btnFreeformClear").addEventListener("click", () => { state.freeformPoints = []; renderCanvas(); });
        $("cropCornerRadius").addEventListener("input", (e) => {
            state.cropRadius = Number(e.target.value);
            $("cropRadiusVal").textContent = `${state.cropRadius}px`;
            if (state.cropShape !== "rounded") {
                state.cropShape = "rounded";
                document.querySelectorAll("[data-crop-shape]").forEach((x) => x.classList.toggle("active", x.dataset.cropShape === "rounded"));
            }
            renderCanvas();
        });
        $("cropGridSelect").addEventListener("change", (e) => { state.cropGrid = e.target.value; renderCanvas(); });
        $("btnCropRotate90").addEventListener("click", () => {
            const sel = getSelectedLayer();
            if (!sel) return;
            sel.rotation = (sel.rotation || 0) + Math.PI / 2;
            renderCanvas();
        });
        $("btnCropCenter").addEventListener("click", () => {
            if (!state.cropRect) return;
            state.cropRect.x = (CANVAS_W - state.cropRect.w) / 2;
            state.cropRect.y = (CANVAS_H - state.cropRect.h) / 2;
            renderCanvas();
        });
        $("btnRestoreOriginalImg").addEventListener("click", async () => {
            const sel = getSelectedLayer();
            if (!sel || !sel.origSrc) { showToast("No original image backup for this layer."); return; }
            await loadImage(sel.origSrc).catch(() => { });
            sel.src = sel.origSrc;
            pushHistory(); renderCanvas();
            showToast("Restored original uncropped image!");
        });

        // Pro Filter Presets
        const FX_PRESETS = {
            normal: { brightness: 100, contrast: 100, saturation: 100, hue: 0, sepia: 0, grayscale: 0, invert: 0, shadowBlur: 0 },
            mythic: { brightness: 108, contrast: 118, saturation: 132, hue: -8, sepia: 0, grayscale: 0, invert: 0, shadowBlur: 22, shadowColor: "#8B5CF6" },
            cyber: { brightness: 110, contrast: 128, saturation: 155, hue: 14, sepia: 0, grayscale: 0, invert: 0, shadowBlur: 24, shadowColor: "#06B6D4" },
            gold: { brightness: 108, contrast: 115, saturation: 120, hue: -12, sepia: 48, grayscale: 0, invert: 0, shadowBlur: 18, shadowColor: "#FACC15" },
            frost: { brightness: 112, contrast: 114, saturation: 125, hue: 165, sepia: 0, grayscale: 0, invert: 0, shadowBlur: 20, shadowColor: "#38BDF8" },
            crimson: { brightness: 96, contrast: 135, saturation: 145, hue: -24, sepia: 15, grayscale: 0, invert: 0, shadowBlur: 24, shadowColor: "#EF4444" },
            noir: { brightness: 102, contrast: 140, saturation: 0, hue: 0, sepia: 0, grayscale: 100, invert: 0, shadowBlur: 12, shadowColor: "#000000" },
            ethereal: { brightness: 122, contrast: 95, saturation: 115, hue: 25, sepia: 0, grayscale: 0, invert: 0, shadowBlur: 30, shadowColor: "#E9D5FF" }
        };
        document.querySelectorAll("[data-fx-preset]").forEach((btn) => btn.addEventListener("click", () => {
            const sel = getSelectedLayer();
            if (!sel) { showToast("Select a layer first."); return; }
            Object.assign(sel, FX_PRESETS[btn.dataset.fxPreset]);
            pushHistory(); syncFxInspector(); renderCanvas();
            showToast(`Applied ${btn.textContent} filter`);
        }));

        // FX Controls
        const updFx = (fn, commit = false) => {
            const sel = getSelectedLayer();
            if (!sel) return;
            fn(sel); syncFxInspector(); renderCanvas();
            if (commit) pushHistory();
        };
        $("btnCircleMask").addEventListener("click", () => updFx((l) => { l.circleMask = !l.circleMask; }, true));
        $("btnFlipH").addEventListener("click", () => updFx((l) => { l.flipH = !l.flipH; }, true));
        $("btnFlipV").addEventListener("click", () => updFx((l) => { l.flipV = !l.flipV; }, true));
        $("blendModeSelect").addEventListener("change", (e) => updFx((l) => { l.blendMode = e.target.value; }, true));
        [["fxOpacity", "opacity"], ["fxBrightness", "brightness"], ["fxContrast", "contrast"], ["fxSaturation", "saturation"], ["fxHue", "hue"], ["fxSepia", "sepia"], ["fxGrayscale", "grayscale"], ["fxInvert", "invert"], ["fxBlur", "blur"], ["fxShadowBlur", "shadowBlur"]].forEach(([id, prop]) => {
            $(id).addEventListener("input", (e) => updFx((l) => { l[prop] = Number(e.target.value); }));
            $(id).addEventListener("change", () => pushHistory());
        });
        $("fxShadowColor").addEventListener("input", (e) => updFx((l) => { l.shadowColor = e.target.value; }));
        $("btnResetFx").addEventListener("click", () => {
            updFx((l) => Object.assign(l, FX_PRESETS.normal, { opacity: 100, blur: 0, blendMode: "source-over", circleMask: false, flipH: false, flipV: false }), true);
            showToast("Reset layer FX");
        });

        // Layers Panel + Precision Transform Editor
        $("btnLayerUp").addEventListener("click", () => moveLayerOrder(1));
        $("btnLayerDown").addEventListener("click", () => moveLayerOrder(-1));
        $("btnLayerDuplicate").addEventListener("click", duplicateSelectedLayer);
        $("btnLayerDelete").addEventListener("click", deleteSelectedLayer);
        $("btnSendBehindFrame").addEventListener("click", () => moveSelectedRelativeToFrame(true));
        $("btnBringFrontFrame").addEventListener("click", () => moveSelectedRelativeToFrame(false));

        $("btnLayerOpenEditor").addEventListener("click", () => {
            const sel = getSelectedLayer();
            if (!sel) return;
            switchTool(sel.type === "text" ? "text" : sel.type === "icon" ? "icons" : "photoshop", true);
        });
        $("layerRenameInput").addEventListener("input", (e) => {
            const sel = getSelectedLayer();
            if (!sel) return;
            sel.name = e.target.value;
            const itemName = document.querySelector(`.layer-item[data-layer-id="${sel.id}"] .layer-name`);
            if (itemName) itemName.textContent = sel.name;
        });
        $("layerRenameInput").addEventListener("change", () => pushHistory());
        [["layerPosX", "x"], ["layerPosY", "y"], ["layerSizeW", "w"], ["layerSizeH", "h"]].forEach(([id, prop]) => {
            $(id).addEventListener("input", (e) => {
                const sel = getSelectedLayer();
                if (!sel) return;
                const val = Number(e.target.value);
                if (!Number.isFinite(val)) return;
                sel[prop] = (prop === "w" || prop === "h") ? Math.max(20, val) : val;
                renderCanvas();
            });
            $(id).addEventListener("change", () => { pushHistory(); renderLayersList(); });
        });
        $("layerRotRange").addEventListener("input", (e) => {
            const sel = getSelectedLayer();
            if (!sel) return;
            const deg = Number(e.target.value);
            sel.rotation = (deg * Math.PI) / 180;
            $("layerRotVal").textContent = `${deg}°`;
            renderCanvas();
        });
        $("layerRotRange").addEventListener("change", () => pushHistory());
        $("layerOpacityQuick").addEventListener("input", (e) => {
            const sel = getSelectedLayer();
            if (!sel) return;
            sel.opacity = Number(e.target.value);
            $("layerOpacityQuickVal").textContent = `${sel.opacity}%`;
            syncFxInspector();
            renderCanvas();
        });
        $("layerOpacityQuick").addEventListener("change", () => { pushHistory(); renderLayersList(); });
        $("btnLayerCenterH").addEventListener("click", () => {
            const sel = getSelectedLayer();
            if (!sel) return;
            sel.x = CANVAS_W / 2; pushHistory(); syncLayerPrecisionCard(); renderCanvas();
        });
        $("btnLayerCenterV").addEventListener("click", () => {
            const sel = getSelectedLayer();
            if (!sel) return;
            sel.y = CANVAS_H / 2; pushHistory(); syncLayerPrecisionCard(); renderCanvas();
        });
        $("btnLayerResetRot").addEventListener("click", () => {
            const sel = getSelectedLayer();
            if (!sel) return;
            sel.rotation = 0; pushHistory(); syncLayerPrecisionCard(); renderCanvas();
        });

        // Stage Topbar & Zoom
        $("cardTitleMeta").addEventListener("input", (e) => { state.cardTitle = e.target.value; scheduleAutoSave(); });
        $("zoomRange").addEventListener("input", (e) => setZoom(Number(e.target.value)));
        $("btnZoomOut").addEventListener("click", () => setZoom(state.zoom * 100 - 10));
        $("btnZoomIn").addEventListener("click", () => setZoom(state.zoom * 100 + 10));
        $("btnZoomFit").addEventListener("click", () => setZoom(100));
        $("btnSnapToggle").addEventListener("click", () => {
            state.snapEnabled = !state.snapEnabled;
            $("btnSnapToggle").classList.toggle("active", state.snapEnabled);
            $("settingSnapGuides").checked = state.snapEnabled;
        });

        // Settings Modal
        document.querySelectorAll("[data-theme-choice]").forEach((b) => b.addEventListener("click", () => applyTheme(b.dataset.themeChoice, true)));
        $("settingSnapGuides").addEventListener("change", (e) => { state.snapEnabled = e.target.checked; $("btnSnapToggle").classList.toggle("active", state.snapEnabled); });
        $("settingSlotGuide").addEventListener("change", (e) => { state.showSlotGuide = e.target.checked; renderCanvas(); });
        $("settingExportScale").addEventListener("change", (e) => { state.exportScale = Number(e.target.value) || 2; });
        $("btnResetCanvas").addEventListener("click", () => {
            state.layers = []; state.selectedId = null; state.bgConfig.src = ""; state.bgConfig.bgId = "";
            pushHistory(); syncAllInspectors(); renderCanvas(); $("modalSettings").close();
            showToast("Canvas reset");
        });
        $("btnClearUploads").addEventListener("click", () => { state.customAssets = []; saveCustomAssets(); renderAssetsGrid(); renderBackgroundsGrid(); showToast("Cleared custom uploads"); });
        $("btnClearDeck").addEventListener("click", async () => {
            state.deck = [];
            if (window.AetherDeckDB) await window.AetherDeckDB.clear();
            else saveDeckStorage();
            updateBadges();
            showToast("Cleared My Deck");
        });

        // Keyboard Shortcuts
        window.addEventListener("keydown", (e) => {
            const tag = document.activeElement?.tagName;
            const isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && !isTyping) { e.preventDefault(); e.shiftKey ? redo() : undo(); }
            else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y" && !isTyping) { e.preventDefault(); redo(); }
            else if ((e.key === "Delete" || e.key === "Backspace") && !isTyping && state.selectedId) { e.preventDefault(); deleteSelectedLayer(); }
            else if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key) && !isTyping) {
                const sel = getSelectedLayer();
                if (!sel || sel.locked) return;
                e.preventDefault();
                const step = e.shiftKey ? 10 : 1;
                if (e.key === "ArrowUp") sel.y -= step;
                if (e.key === "ArrowDown") sel.y += step;
                if (e.key === "ArrowLeft") sel.x -= step;
                if (e.key === "ArrowRight") sel.x += step;
                renderCanvas();
            }
        });

        window.addEventListener("aetherforge:assets-updated", () => {
            updateBadges(); renderFramesGrid(); renderBackgroundsGrid(); renderAssetsGrid();
        });
        window.addEventListener("resize", () => { applyZoomToCanvasDisplay(); updateFloatingContextMenu(); });
    }

    /* ==================== CROSS-PAGE HANDOFF FROM library-asset.html & my-deck.html ==================== */
    async function consumeCrossPageHandoff() {
        let raw = null;
        try {
            raw = localStorage.getItem(STORAGE_KEYS.handoff);
            if (raw) localStorage.removeItem(STORAGE_KEYS.handoff);
        } catch (_) { }
        if (!raw) return false;

        try {
            const msg = JSON.parse(raw);
            if (msg.action === "new-blank") {
                state.layers = [];
                state.activeDeckCardId = null;
                state.cardTitle = "Untitled Mythic Card";
                $("cardTitleMeta").value = state.cardTitle;
                state.history = [snapshotState()];
                state.historyIndex = 0;
                scheduleAutoSave();
                syncAllInspectors(); renderCanvas();
                return true;
            }
            if (msg.action === "load-deck-card" && msg.cardId) {
                const card = state.deck.find((c) => c.id === msg.cardId);
                if (card) {
                    state.activeDeckCardId = card.id;
                    state.cardTitle = card.title || "Loaded Card";
                    state.cardRarity = card.rarity || "Mythic";
                    $("cardTitleMeta").value = state.cardTitle;
                    if (card.bgConfig) state.bgConfig = { ...state.bgConfig, ...card.bgConfig };
                    if (card.cardFinish) state.cardFinish = card.cardFinish;
                    if (card.cardFinishOpacity !== undefined) state.cardFinishOpacity = card.cardFinishOpacity;
                    state.layers = JSON.parse(JSON.stringify(card.layers || []));
                    if (state.bgConfig.src) await loadImage(state.bgConfig.src).catch(() => { });
                    for (const l of state.layers) { if (l.src) await loadImage(l.src).catch(() => { }); }
                    state.history = [snapshotState()];
                    state.historyIndex = 0;
                    scheduleAutoSave();
                    syncAllInspectors(); renderFramesGrid(); renderBackgroundsGrid(); renderCanvas();
                    showToast(`Loaded "${card.title}" from My Deck`);
                    return true;
                }
            }
            // Load starter card first, then apply the chosen asset from library-asset.html!
            await loadStarterCard(false);
            if (msg.action === "use-frame" && msg.item) await applyCardFrame(msg.item, true);
            else if (msg.action === "use-bg" && msg.item) await applyBackgroundImage(msg.item);
            else if (msg.action === "use-art-slot" && msg.item) await addImageLayer(msg.item.name, msg.item.src, "slot");
            else if (msg.action === "use-art-layer" && msg.item) await addImageLayer(msg.item.name, msg.item.src, "layer");
            return true;
        } catch (_) {
            return false;
        }
    }

    async function loadStarterCard(resetHistory = true) {
        const firstTpl = (window.CARD_TEMPLATES || [])[0];
        if (firstTpl) {
            await applyCardTemplate(firstTpl);
        }
        if (resetHistory) {
            state.history = [snapshotState()];
            state.historyIndex = 0;
            updateHistoryButtons();
        }
    }

    /* ==================== BOOTSTRAP ==================== */
    async function init() {
        if (!canvas) return;
        applyTheme(getStoredThemeMode(), false);
        await loadPersistedData();
        setupHighDpiCanvas();
        setupDialogs();
        setupMobileDraggableDock();
        bindEvents();

        updateBadges();
        renderTemplates();
        renderBgSwatches();
        renderFramesGrid();
        renderBackgroundsGrid();
        renderAssetsGrid();
        renderShapesGrid();
        renderIconsList("studioIconsGrid", "iconCategoryChips", "", "iconCategory", false);

        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => {
                state.layers.forEach((l) => { if (l.type === "text") measureTextLayerBox(l); });
                renderCanvas();
            });
        }

        const handled = await consumeCrossPageHandoff();
        if (!handled) {
            const restored = await restoreAutoSavedSession();
            if (!restored) await loadStarterCard(true);
        }
    }

    init();
})();
