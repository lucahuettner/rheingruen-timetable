/**
 * Event Timetable Configuration & Schedule Data
 * ============================================================================
 * Konfiguriert für: GOTEC NYE – GOTEC CLUB KARLSRUHE (31. DEZEMBER 2026)
 * "Last dance. New year. Same madness. 🖤"
 */

export const EVENT_CONFIG = {
  // Eindeutige Event-ID (wird als Präfix für localStorage/sessionStorage verwendet)
  id: "gotec-nye-2026-12-31",

  // 1. Branding & Meta-Tags
  branding: {
    title: "GOTEC",
    typeLabel: "NYE",
    subtitle: "31. DEZ · GOTEC KARLSRUHE",
    shortName: "Gotec Timetable",
    pageTitle: "Timetable – Gotec NYE · 31. Dez 2026",
    description: "Timetable für Gotec NYE im Gotec Club Karlsruhe (Mainfloor / Schranz, Boiler / Bounce & Cube / Speedhouse) – 31. Dezember 2026. 100 % offline nutzbar mit Live-Uhrzeit."
  },

  // 2. Farbschema & Zeitraster (Electric Cyan, Amber & Pink Techno Theme)
  theme: {
    accentColor: "#38BDF8",        // Electric Cyan Accent
    accentContrast: "#000000",     // Kontrast-Textfarbe auf Haupt-Akzentfarbe
    secondaryColor: "#E2E8F0",     // Chrome / Silver
    favoriteColor: "#F43F5E",      // Farbe für Favoriten-Herzen
    bgBlack: "#060608",            // App-Außenhintergrund (Deep Obsidian)
    bgDark: "#0A0B0E",             // Haupt-Hintergrund (Industrial Carbon)
    bgSurface: "#111318",          // Header & Listen-Karten
    bgSurfaceElevated: "#181B22",  // Hervorgehobene Elemente / Modals
    bgSurfaceCard: "#13161C",      // Grid-Karten Hintergrund
    pxPerMinute: 2                 // Vertikale Skalierung (2px/Min = 120px pro Stunde)
  },

  // 3. Bühnen / Floors (Reihenfolge von links nach rechts im Grid)
  stages: [
    { id: "mainfloor", name: "Mainfloor / Schranz", color: "#38BDF8" },
    { id: "boiler", name: "Boiler / Bounce", color: "#F59E0B" },
    { id: "cube", name: "Cube / Speedhouse", color: "#EC4899" }
  ],

  // Standardmäßig ausgewählter Tag
  defaultDayId: "thursday",

  // 4. Event-Tage (Da nur 1 durchgehendes Nacht-Event von 23:59 bis 10:00 Uhr existiert,
  // blendet die App die Tages-Tab-Leiste automatisch aus)
  days: [
    {
      id: "thursday",
      badge: "DO",
      title: "Gotec NYE",
      subtitle: "31. DEZ",
      isoDate: "2026-12-31",
      startHour: 23.5,
      endHour: 10
    }
  ],

  // 5. Optionaler Erstbesucher-Disclaimer (deaktiviert)
  disclaimer: {
    enabled: false
  },

  // 5b. Teilen-Button (QR-Code) im Footer
  share: {
    enabled: true,
    url: "https://hive.huettner.dev/"
  },

  // 6. Footer-Credits & Datenschutzerklärung
  legal: {
    creditsLabel: "Gebaut von @da_lucaaa ↗",
    creditsUrl: "https://www.instagram.com/da_lucaaa",
    privacy: {
      enabled: true,
      contactName: "Luca Hüttner",
      contactEmail: "timetable@huettner.dev",
      hostingProvider: "GitHub Pages (GitHub Inc., San Francisco, USA – Microsoft-Gruppe)",
      supervisoryAuthorityName: "LfDI Baden-Württemberg",
      supervisoryAuthorityUrl: "https://www.baden-wuerttemberg.datenschutz.de/",
      supervisoryAuthorityLabel: "lfdi.baden-wuerttemberg.de",
      updatedAt: "Dezember 2026"
    }
  }
};

/**
 * Zeitplan-Daten für GOTEC NYE (23:59 – 10:00 Uhr)
 */
export const SCHEDULE_DATA = {
  thursday: {
    // ========================================================================
    // MAINFLOOR / SCHRANZ (23:59 – 10:00)
    // ========================================================================
    mainfloor: [
      { artist: "IN FURCHT", start: "23:59", end: "02:00" },
      { artist: "OBSCURE SHAPE", start: "02:00", end: "04:00" },
      { artist: "SVETEC B2B GOLPE", start: "04:00", end: "06:00" },
      { artist: "NOISE NOT WAR", start: "06:00", end: "08:00" },
      { artist: "SECRET ARTIST", start: "08:00", end: "10:00" }
    ],

    // ========================================================================
    // BOILER / BOUNCE (01:00 – 07:00)
    // ========================================================================
    boiler: [
      { artist: "NYRA", start: "01:00", end: "03:00" },
      { artist: "TRANCY", start: "03:00", end: "05:00" },
      { artist: "GUSTAV ORGANO", start: "05:00", end: "07:00" }
    ],

    // ========================================================================
    // CUBE / SPEEDHOUSE (01:00 – 08:00)
    // ========================================================================
    cube: [
      { artist: "FABIENRAU", start: "01:00", end: "02:00" },
      { artist: "DJ SPORTSCHUH (ANL)", start: "02:00", end: "08:00" }
    ]
  }
};
