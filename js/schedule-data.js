/**
 * Event Timetable Configuration & Schedule Data
 * ============================================================================
 * Konfiguriert für: HYPER DREAMS – GOTEC CLUB KARLSRUHE (28. NOVEMBER 2026)
 */

export const EVENT_CONFIG = {
  // Eindeutige Event-ID (wird als Präfix für localStorage/sessionStorage verwendet)
  id: "gotec-hyper-dreams-2026-11-28",

  // 1. Branding & Meta-Tags
  branding: {
    title: "HYPER DREAMS",
    typeLabel: "GOTEC",
    subtitle: "28. NOV · GOTEC KARLSRUHE",
    shortName: "Gotec Timetable",
    pageTitle: "Timetable – Hyper Dreams · Gotec",
    description: "Timetable für Hyper Dreams im Gotec Club Karlsruhe (Mainfloor, Boiler & Køde) – 28. November 2026. 100 % offline nutzbar mit Live-Uhrzeit."
  },

  // 2. Farbschema & Zeitraster (Electric Cyan, Rose & Amber Techno Theme)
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
    { id: "mainfloor", name: "Mainfloor", color: "#38BDF8" },
    { id: "boiler", name: "Boiler", color: "#F59E0B" },
    { id: "kode", name: "Køde", color: "#EC4899" }
  ],

  // Standardmäßig ausgewählter Tag
  defaultDayId: "saturday",

  // 4. Event-Tage (Da nur 1 durchgehendes Nacht-Event von 22:00 bis 07:30 Uhr existiert,
  // blendet die App die Tages-Tab-Leiste automatisch aus)
  days: [
    {
      id: "saturday",
      badge: "SA",
      title: "Hyper Dreams",
      subtitle: "28. NOV",
      isoDate: "2026-11-28",
      startHour: 22,
      endHour: 7.5
    }
  ],

  // 5. Optionaler Erstbesucher-Disclaimer (deaktiviert)
  disclaimer: {
    enabled: false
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
      updatedAt: "November 2026"
    }
  }
};

/**
 * Zeitplan-Daten für HYPER DREAMS · GOTEC CLUB (22:00 – 07:30 Uhr)
 */
export const SCHEDULE_DATA = {
  saturday: {
    // ========================================================================
    // MAINFLOOR (22:00 – 07:30)
    // ========================================================================
    mainfloor: [
      { artist: "TELETIMMY", start: "22:00", end: "00:00" },
      { artist: "PØNTI", start: "00:00", end: "02:00" },
      { artist: "DJ SEXSTASY", start: "02:00", end: "04:00" },
      { artist: "KALTE LIEBE (SOLO DJ SET)", start: "04:00", end: "05:30" },
      { artist: "FLOX/EV", start: "05:30", end: "07:30" }
    ],

    // ========================================================================
    // BOILER (00:00 – 06:00)
    // ========================================================================
    boiler: [
      { artist: "ANTIGEN", start: "00:00", end: "02:00" },
      { artist: "DJ GUESTLIST", start: "02:00", end: "04:00" },
      { artist: "SHOKI287", start: "04:00", end: "06:00" }
    ],

    // ========================================================================
    // KØDE (23:00 – 05:00)
    // ========================================================================
    kode: [
      { artist: "DJ SPORTSCHUH B2B BNZN", start: "23:00", end: "05:00" }
    ]
  }
};
