/**
 * Event Timetable Configuration & Schedule Data
 * ============================================================================
 * Konfiguriert für: TELETECH – GOTEC CLUB KARLSRUHE (27. NOVEMBER 2026)
 */

export const EVENT_CONFIG = {
  // Eindeutige Event-ID (wird als Präfix für localStorage/sessionStorage verwendet)
  id: "gotec-teletech-2026-11-27",

  // 1. Branding & Meta-Tags
  branding: {
    title: "TELETECH",
    typeLabel: "GOTEC",
    subtitle: "27. NOV · GOTEC KARLSRUHE",
    shortName: "Gotec Timetable",
    pageTitle: "Timetable – Teletech · Gotec",
    description: "Timetable für Teletech im Gotec Club Karlsruhe (Mainfloor, Boiler & Køde) – 27. November 2026. 100 % offline nutzbar mit Live-Uhrzeit."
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
  defaultDayId: "friday",

  // 4. Event-Tage (Da nur 1 durchgehendes Nacht-Event von 22:00 bis 08:30 Uhr existiert,
  // blendet die App die Tages-Tab-Leiste automatisch aus)
  days: [
    {
      id: "friday",
      badge: "FR",
      title: "Teletech",
      subtitle: "27. NOV",
      isoDate: "2026-11-27",
      startHour: 22,
      endHour: 8.5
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
 * Zeitplan-Daten für TELETECH · GOTEC CLUB (22:00 – 08:30 Uhr)
 */
export const SCHEDULE_DATA = {
  friday: {
    // ========================================================================
    // MAINFLOOR (22:00 – 08:30)
    // ========================================================================
    mainfloor: [
      { artist: "XIORRO", start: "22:00", end: "00:00" },
      { artist: "THANDER (THAM B2B KANDER)", start: "00:00", end: "02:30" },
      { artist: "TRIPTYKH", start: "02:30", end: "04:30" },
      { artist: "MR. POLSKA (LIVE)", start: "04:30", end: "05:30" },
      { artist: "MAD DOG", start: "05:30", end: "07:00" },
      { artist: "KIRSTY", start: "07:00", end: "08:30" }
    ],

    // ========================================================================
    // BOILER (23:00 – 06:30)
    // ========================================================================
    boiler: [
      { artist: "PANA", start: "23:00", end: "00:30" },
      { artist: "HANÀ", start: "00:30", end: "02:00" },
      { artist: "TESTPRESS", start: "02:00", end: "03:30" },
      { artist: "DJ DRECKISH (LIVE)", start: "03:30", end: "05:00" },
      { artist: "THISO", start: "05:00", end: "06:30" }
    ],

    // ========================================================================
    // KØDE (00:00 – 06:00)
    // ========================================================================
    kode: [
      { artist: "LILLI & EVY", start: "00:00", end: "01:30" },
      { artist: "TWO GIRLS ONE MOM", start: "01:30", end: "03:00" },
      { artist: "RIANA HOLLEY", start: "03:00", end: "04:30" },
      { artist: "STINY STONE", start: "04:30", end: "06:00" }
    ]
  }
};
