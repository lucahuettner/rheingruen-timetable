/**
 * Event Timetable Configuration & Schedule Data
 * ============================================================================
 * Konfiguriert für: GOTEC CLUB KARLSRUHE – 21. NOVEMBER 2026
 * "TODAY – FACE 2 FACE. 🖤"
 */

export const EVENT_CONFIG = {
  // Eindeutige Event-ID (wird als Präfix für localStorage/sessionStorage verwendet)
  id: "gotec-f2f-2026-11-21",

  // 1. Branding & Meta-Tags
  branding: {
    title: "GOTEC",
    typeLabel: "CLUB",
    subtitle: "21. NOV · GOTEC KARLSRUHE",
    shortName: "Gotec Timetable",
    pageTitle: "Timetable – Gotec Club · 21. Nov 2026",
    description: "Timetable für Gotec Club Karlsruhe (Mainfloor, Boiler & Køde) – 21. November 2026. 100 % offline nutzbar mit Live-Uhrzeit."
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

  // 4. Event-Tage (Da nur 1 durchgehendes Nacht-Event von 22:00 bis 08:00 Uhr existiert,
  // blendet die App die Tages-Tab-Leiste automatisch aus)
  days: [
    {
      id: "saturday",
      badge: "SA",
      title: "Gotec Club",
      subtitle: "21. NOV",
      isoDate: "2026-11-21",
      startHour: 22,
      endHour: 8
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
 * Zeitplan-Daten für GOTEC CLUB (22:00 – 08:00 Uhr)
 */
export const SCHEDULE_DATA = {
  saturday: {
    // ========================================================================
    // MAINFLOOR (22:00 – 08:00)
    // ========================================================================
    mainfloor: [
      { artist: "TELE.TIMMY F2F STELLA MURIEL", start: "22:00", end: "00:00" },
      { artist: "SAIKA F2F YASMIN REGISFORD", start: "00:00", end: "02:00" },
      { artist: "KANDER F2F LOLA CERISE", start: "02:00", end: "04:00" },
      { artist: "DASSTUDACH F2F VINTASH", start: "04:00", end: "06:00" },
      { artist: "MAHMUT BACAKSIZ F2F RYX", start: "06:00", end: "08:00" }
    ],

    // ========================================================================
    // BOILER (23:00 – 07:00)
    // ========================================================================
    boiler: [
      { artist: "GUSTAV ORGANO F2F DICE", start: "23:00", end: "01:00" },
      { artist: "VAGABUND F2F LINUS VILLA", start: "01:00", end: "03:00" },
      { artist: "3LEEZA F2F KARISH", start: "03:00", end: "05:00" },
      { artist: "ANNIE F2F BRUNO BRERO", start: "05:00", end: "07:00" }
    ],

    // ========================================================================
    // KØDE (00:00 – 06:00)
    // ========================================================================
    kode: [
      { artist: "VIVI909 F2F NEUF", start: "00:00", end: "02:00" },
      { artist: "TONI BA F2F CANICHE", start: "02:00", end: "04:00" },
      { artist: "DANILO FILIPE F2F SONIC RAIN", start: "04:00", end: "06:00" }
    ]
  }
};
