/**
 * Event Timetable Configuration & Schedule Data
 * ============================================================================
 * Konfiguriert für: SCHRANZ TILL I DIE SPECIAL – GOTEC CLUB KARLSRUHE (4. DEZEMBER 2026)
 */

export const EVENT_CONFIG = {
  // Eindeutige Event-ID (wird als Präfix für localStorage/sessionStorage verwendet)
  id: "gotec-schranz-till-i-die-2026-12-04",

  // 1. Branding & Meta-Tags
  branding: {
    title: "SCHRANZ TILL I DIE",
    typeLabel: "GOTEC",
    subtitle: "04. DEZ · GOTEC KARLSRUHE",
    shortName: "Gotec Timetable",
    pageTitle: "Timetable – Schranz Till I Die · Gotec",
    description: "Timetable für Schranz Till I Die Special (O.B.I. all night long) im Gotec Club Karlsruhe (Boiler) – 4. Dezember 2026. 100 % offline nutzbar mit Live-Uhrzeit."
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
    { id: "boiler", name: "Boiler", color: "#F59E0B" }
  ],

  // Standardmäßig ausgewählter Tag
  defaultDayId: "friday",

  // 4. Event-Tage (Da nur 1 durchgehendes Nacht-Event von 22:00 bis 07:00 Uhr existiert,
  // blendet die App die Tages-Tab-Leiste automatisch aus)
  days: [
    {
      id: "friday",
      badge: "FR",
      title: "Schranz Till I Die",
      subtitle: "04. DEZ",
      isoDate: "2026-12-04",
      startHour: 22,
      endHour: 7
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
 * Zeitplan-Daten für SCHRANZ TILL I DIE SPECIAL · GOTEC CLUB (22:00 – 07:00 Uhr)
 */
export const SCHEDULE_DATA = {
  friday: {
    // ========================================================================
    // BOILER (22:00 – 07:00) · O.B.I. ALL NIGHT LONG
    // ========================================================================
    boiler: [
      { artist: "ATMOSPHERE SET", start: "22:00", end: "23:00" },
      { artist: "O.B.I. B2B OBSCURE SHAPE", start: "23:00", end: "01:00" },
      { artist: "O.B.I.", start: "01:00", end: "03:00" },
      { artist: "O.B.I. B2B GOLPE", start: "03:00", end: "05:00" },
      { artist: "O.B.I. B2B PRAKAS", start: "05:00", end: "07:00" }
    ]
  }
};
