/**
 * Event Timetable Configuration & Schedule Data
 * ============================================================================
 * Konfiguriert für: UNREAL x STUTYARD – MESSE STUTTGART (18. DEZEMBER 2026)
 */

export const EVENT_CONFIG = {
  // Eindeutige Event-ID (wird als Präfix für localStorage/sessionStorage verwendet)
  id: "unreal-stutyard-2026-12-18",

  // 1. Branding & Meta-Tags
  branding: {
    title: "UNREAL",
    typeLabel: "× STUTYARD",
    subtitle: "18. DEZ · MESSE STUTTGART",
    shortName: "UNREAL Timetable",
    pageTitle: "Timetable – UNREAL x STUTYARD · Messe Stuttgart",
    description: "Timetable für UNREAL x STUTYARD in der Messe Stuttgart – 18. Dezember 2026. 100 % offline nutzbar mit Live-Uhrzeit."
  },

  // 2. Farbschema & Zeitraster (Unreal Crimson & Obsidian Hard Techno Theme)
  theme: {
    accentColor: "#FF1E27",        // Unreal Crimson Accent
    accentContrast: "#FFFFFF",     // Kontrast-Textfarbe auf Haupt-Akzentfarbe
    secondaryColor: "#E2E8F0",     // Chrome / Silver
    favoriteColor: "#FF1E27",      // Farbe für Favoriten-Herzen
    bgBlack: "#060608",            // App-Außenhintergrund (Deep Obsidian)
    bgDark: "#0A0B0E",             // Haupt-Hintergrund (Industrial Carbon)
    bgSurface: "#111318",          // Header & Listen-Karten
    bgSurfaceElevated: "#181B22",  // Hervorgehobene Elemente / Modals
    bgSurfaceCard: "#13161C",      // Grid-Karten Hintergrund
    pxPerMinute: 2                 // Vertikale Skalierung (2px/Min = 120px pro Stunde)
  },

  // 3. Bühnen / Floors (Reihenfolge von links nach rechts im Grid)
  stages: [
    { id: "mainstage", name: "Mainstage", color: "#FF1E27" }
  ],

  // Standardmäßig ausgewählter Tag
  defaultDayId: "friday",

  // 4. Event-Tage (Da nur 1 durchgehendes Nacht-Event von 21:00 bis 08:00 Uhr existiert,
  // blendet die App die Tages-Tab-Leiste automatisch aus)
  days: [
    {
      id: "friday",
      badge: "FR",
      title: "UNREAL x STUTYARD",
      subtitle: "18. DEZ",
      isoDate: "2026-12-18",
      startHour: 21,
      endHour: 8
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
 * Zeitplan-Daten für UNREAL x STUTYARD · MESSE STUTTGART (21:00 – 08:00 Uhr)
 */
export const SCHEDULE_DATA = {
  friday: {
    // ========================================================================
    // MAINSTAGE (21:00 – 08:00)
    // ========================================================================
    mainstage: [
      { artist: "EMILIJA", start: "21:00", end: "23:00" },
      { artist: "JOHANNES SCHUSTER", start: "23:00", end: "00:30" },
      { artist: "NOVAH", start: "00:30", end: "02:00" },
      { artist: "NICO MORENO", start: "02:00", end: "03:00" },
      { artist: "KUKO (LIVE)", start: "03:00", end: "04:30" },
      { artist: "WINSON", start: "04:30", end: "06:00" },
      { artist: "A.N.I", start: "06:00", end: "08:00" }
    ]
  }
};
