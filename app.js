const STORAGE_KEY = "flowcal_events_v5";
const THEME_KEY = "flowcal_theme_v5";
const COUNTRY_KEY = "flowcal_country_v5";
const FONT_SIZE_KEY = "flowcal_font_size_v5";
const LAYOUT_KEY = "flowcal_icon_layout_v5";

const ICONS = {
  sun: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  gear: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  sync: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>`,
  all: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
  school: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5"/></svg>`,
  work: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`,
  free: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`,
  repeat: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`,
  bell: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>`,
  gift: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`
};

const I18N = {
  cs: {
    today: "Dnes",
    month: "Měsíc",
    week: "Týden",
    modeAll: "Vše",
    modeSchool: "Škola",
    modeWork: "Práce",
    modeFree: "Volno",
    bannerAll: "Zobrazeno: Všechny kalendáře",
    bannerSchool: "Režim: Školní rozvrh",
    bannerWork: "Režim: Pracovní kalendář",
    bannerFree: "Režim: Volný čas & koníčky",
    emptyDay: "Pro vybraný den tu zatím nic není. Klepni na + vpravo dole a přidej událost nebo nahraj rozvrh.",
    modalCreate: "Nová událost / plán",
    modalEdit: "Upravit událost",
    fieldTitle: "Název události / plánu",
    fieldCategory: "Kalendář (režim)",
    fieldRepeat: "Opakování",
    fieldStartDate: "Od dne",
    fieldEndDate: "Do dne",
    fieldStartTime: "Začátek",
    fieldEndTime: "Konec",
    fieldReminder: "Upozornění dopředu",
    fieldLocation: "Místo / poznámka",
    fieldColor: "Barva štítku nebo vlastní barva",
    customColor: "Vlastní",
    delete: "Smazat",
    saveAndNext: "+ Další",
    save: "Uložit",
    saveChanges: "Uložit změny",
    liveBadge: "Probíhá",
    dayCounter: (cur, tot) => `Den ${cur}/${tot}`,
    holidayPrefix: "Státní svátek",
    namedayPrefix: "Svátek má",
    repNone: "Žádné",
    repDaily: "Každý den",
    repWeekly: "Každý týden",
    repMonthly: "Každý měsíc",
    repYearly: "Každý rok",
    remNone: "Bez upozornění",
    rem5: "5 minut předem",
    rem15: "15 minut předem",
    rem30: "30 minut předem",
    rem60: "1 hodinu předem",
    rem1440: "1 den předem",
    remTag5: "5 min předem",
    remTag15: "15 min předem",
    remTag30: "30 min předem",
    remTag60: "1 hod předem",
    remTag1440: "1 den předem",
    reminderAlert: "Připomínka",
    settingsTitle: "Nastavení",
    regionBoxTitle: "Země, svátky a jazyk aplikace",
    regionBoxDesc: "Vyber stát pro celoroční svátky. CZ/SK přepne rozhraní do češtiny, ostatní země do angličtiny.",
    countryLabel: "Země / kalendář svátků",
    uiBoxTitle: "Vzhled, velikost a rozložení ikon",
    fontSizeLabel: "Velikost písma a prvků",
    sizeCompact: "Menší",
    sizeNormal: "Střední",
    sizeLarge: "Větší",
    layoutLabel: "Rozložení ikon",
    layoutStandard: "Standardní",
    layoutSwapped: "Otočené pořadí",
    confirmAndContinue: "Potvrdit nastavení",
    syncTitle: ".ics rozvrh a záloha",
    icsImportTitle: "Importovat rozvrh nebo kalendář (.ics)",
    icsImportDesc: "Nahraj .ics soubor z Apple/Google Kalendáře nebo rozvrhu a přiřaď ho ke režimu.",
    targetMode: "Cílový režim",
    pickIcs: ".ics soubor",
    icsEmpty: "V souboru nebyly nalezeny žádné události.",
    icsError: "Soubor se nepodařilo přečíst.",
    icsImported: (n, cat, dup) => dup > 0
      ? `Načteno ${n} událostí do režimu ${cat} (${dup} duplicit přeskočeno).`
      : `Načteno ${n} událostí do režimu ${cat}.`,
    icsExportTitle: "Export do Apple / Google Kalendáře",
    downloadIcs: "Stáhnout flowcal.ics",
    backupTitle: "Záloha a obnova dat (JSON)",
    exportJson: "Exportovat zálohu",
    importJson: "Obnovit zálohu",
    jsonRestored: (n) => `Obnoveno ${n} událostí ze zálohy.`,
    jsonInvalid: "Neplatný formát JSON zálohy.",
    weekdays: ["Po", "Út", "St", "Čt", "Pá", "So", "Ne"],
    months: ["Leden", "Únor", "Březen", "Duben", "Květen", "Červen", "Červenec", "Srpen", "Září", "Říjen", "Listopad", "Prosinec"]
  },
  en: {
    today: "Today",
    month: "Month",
    week: "Week",
    modeAll: "All",
    modeSchool: "School",
    modeWork: "Work",
    modeFree: "Free",
    bannerAll: "Showing: All calendars",
    bannerSchool: "Mode: School schedule",
    bannerWork: "Mode: Work calendar",
    bannerFree: "Mode: Free time & personal",
    emptyDay: "Nothing scheduled for this day yet. Tap + at the bottom right to add an event or import a schedule.",
    modalCreate: "New event / plan",
    modalEdit: "Edit event",
    fieldTitle: "Event / plan title",
    fieldCategory: "Calendar (mode)",
    fieldRepeat: "Repeat",
    fieldStartDate: "From date",
    fieldEndDate: "To date",
    fieldStartTime: "Start",
    fieldEndTime: "End",
    fieldReminder: "Reminder before",
    fieldLocation: "Location / note",
    fieldColor: "Tag color or custom color",
    customColor: "Custom",
    delete: "Delete",
    saveAndNext: "+ Next",
    save: "Save",
    saveChanges: "Save changes",
    liveBadge: "Live",
    dayCounter: (cur, tot) => `Day ${cur}/${tot}`,
    holidayPrefix: "Holiday",
    namedayPrefix: "Nameday",
    repNone: "None",
    repDaily: "Every day",
    repWeekly: "Every week",
    repMonthly: "Every month",
    repYearly: "Every year",
    remNone: "No reminder",
    rem5: "5 minutes before",
    rem15: "15 minutes before",
    rem30: "30 minutes before",
    rem60: "1 hour before",
    rem1440: "1 day before",
    remTag5: "5m before",
    remTag15: "15m before",
    remTag30: "30m before",
    remTag60: "1h before",
    remTag1440: "1d before",
    reminderAlert: "Reminder",
    settingsTitle: "Settings",
    regionBoxTitle: "Country, holidays & app language",
    regionBoxDesc: "Choose a country for year-round holidays. CZ/SK uses Czech, other countries switch the UI to English.",
    countryLabel: "Country / holiday calendar",
    uiBoxTitle: "Appearance, scale & icon layout",
    fontSizeLabel: "Text & element scale",
    sizeCompact: "Compact",
    sizeNormal: "Default",
    sizeLarge: "Large",
    layoutLabel: "Icon layout",
    layoutStandard: "Standard",
    layoutSwapped: "Reversed order",
    confirmAndContinue: "Save settings",
    syncTitle: ".ics schedule & backup",
    icsImportTitle: "Import schedule or calendar (.ics)",
    icsImportDesc: "Upload an .ics file from Apple/Google Calendar or a timetable and assign it to a mode.",
    targetMode: "Target mode",
    pickIcs: ".ics file",
    icsEmpty: "No events found in this file.",
    icsError: "Could not read the file.",
    icsImported: (n, cat, dup) => dup > 0
      ? `Imported ${n} events into ${cat} (${dup} duplicates skipped).`
      : `Imported ${n} events into ${cat}.`,
    icsExportTitle: "Export to Apple / Google Calendar",
    downloadIcs: "Download flowcal.ics",
    backupTitle: "Backup & restore (JSON)",
    exportJson: "Export backup",
    importJson: "Restore backup",
    jsonRestored: (n) => `Restored ${n} events from backup.`,
    jsonInvalid: "Invalid JSON backup file.",
    weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
  }
};

const NAMEDAYS_CZ = {
  "01-01": "Nový rok", "01-02": "Karina", "01-03": "Radmila", "01-04": "Diana", "01-05": "Dalimil",
  "01-06": "Tři králové", "01-07": "Vilma", "01-08": "Čestmír", "01-09": "Vladan", "01-10": "Břetislav",
  "01-11": "Bohdana", "01-12": "Pravoslav", "01-13": "Edita", "01-14": "Radovan", "01-15": "Alice",
  "01-16": "Ctirad", "01-17": "Drahoslav", "01-18": "Vladislav", "01-19": "Doubravka", "01-20": "Ilona",
  "01-21": "Běla", "01-22": "Slavomír", "01-23": "Zdeněk", "01-24": "Milena", "01-25": "Miloš",
  "01-26": "Zora", "01-27": "Ingrid", "01-28": "Otýlie", "01-29": "Zdislava", "01-30": "Robin",
  "01-31": "Marika",
  "02-01": "Hynek", "02-02": "Nela", "02-03": "Blažej", "02-04": "Jarmila", "02-05": "Dobromila",
  "02-06": "Vanda", "02-07": "Veronika", "02-08": "Milada", "02-09": "Apolena", "02-10": "Mojmír",
  "02-11": "Božena", "02-12": "Slavěna", "02-13": "Věnceslav", "02-14": "Valentýn", "02-15": "Jiřina",
  "02-16": "Ljuba", "02-17": "Miloslava", "02-18": "Gizela", "02-19": "Patrik", "02-20": "Oldřich",
  "02-21": "Lenka", "02-22": "Petr", "02-23": "Svatopluk", "02-24": "Matěj", "02-25": "Liliana",
  "02-26": "Dorota", "02-27": "Alexandr", "02-28": "Lumír", "02-29": "Horymír",
  "03-01": "Bedřich", "03-02": "Anežka", "03-03": "Kamil", "03-04": "Stela", "03-05": "Kazimír",
  "03-06": "Miroslav", "03-07": "Tomáš", "03-08": "Gabriela", "03-09": "Františka", "03-10": "Viktorie",
  "03-11": "Anděla", "03-12": "Řehoř", "03-13": "Růžena", "03-14": "Rút / Matylda", "03-15": "Ida",
  "03-16": "Elena", "03-17": "Vlastimil", "03-18": "Eduard", "03-19": "Josef", "03-20": "Světlana",
  "03-21": "Radek", "03-22": "Leona", "03-23": "Ivona", "03-24": "Gabriel", "03-25": "Marián",
  "03-26": "Emanuel", "03-27": "Dita", "03-28": "Soňa", "03-29": "Taťána", "03-30": "Arnošt",
  "03-31": "Quido",
  "04-01": "Hugo", "04-02": "Erika", "04-03": "Richard", "04-04": "Ivana", "04-05": "Miloslava",
  "04-06": "Vincenc", "04-07": "Heřman", "04-08": "Ema", "04-09": "Dušan", "04-10": "Darja",
  "04-11": "Izabela", "04-12": "Julius", "04-13": "Aleš", "04-14": "Vincenc", "04-15": "Anastázie",
  "04-16": "Irena", "04-17": "Rudolf", "04-18": "Valérie", "04-19": "Rostislav", "04-20": "Marcela",
  "04-21": "Alexandra", "04-22": "Evženie", "04-23": "Vojtěch", "04-24": "Jiří", "04-25": "Marek",
  "04-26": "Oto", "04-27": "Jaroslav", "04-28": "Vlastislav", "04-29": "Robert", "04-30": "Blahoslav",
  "05-01": "Svátek práce", "05-02": "Zikmund", "05-03": "Alexej", "05-04": "Květoslav", "05-05": "Klaudie",
  "05-06": "Radoslav", "05-07": "Stanislav", "05-08": "Den vítězství", "05-09": "Ctibor", "05-10": "Blažena",
  "05-11": "Svatava", "05-12": "Pankrác", "05-13": "Servác", "05-14": "Bonifác", "05-15": "Žofie",
  "05-16": "Přemysl", "05-17": "Aneta", "05-18": "Nataša", "05-19": "Ivo", "05-20": "Zbyšek",
  "05-21": "Monika", "05-22": "Emil", "05-23": "Vladimír", "05-24": "Jana", "05-25": "Viola",
  "05-26": "Filip", "05-27": "Valdemar", "05-28": "Vilém", "05-29": "Maxmilián", "05-30": "Ferdinand",
  "05-31": "Kamila",
  "06-01": "Laura", "06-02": "Jarmil", "06-03": "Tamara", "06-04": "Dalibor", "06-05": "Dobroslav",
  "06-06": "Norbert", "06-07": "Iveta", "06-08": "Medard", "06-09": "Stanislava", "06-10": "Gita",
  "06-11": "Bruno", "06-12": "Antonie", "06-13": "Antonín", "06-14": "Roland", "06-15": "Vít",
  "06-16": "Zbyněk", "06-17": "Adolf", "06-18": "Milan", "06-19": "Leoš", "06-20": "Květa",
  "06-21": "Alois", "06-22": "Pavla", "06-23": "Zdeňka", "06-24": "Jan", "06-25": "Ivan",
  "06-26": "Adriana", "06-27": "Ladislav", "06-28": "Lubomír", "06-29": "Petr a Pavel", "06-30": "Šárka",
  "07-01": "Jaroslava", "07-02": "Patricie", "07-03": "Radomír", "07-04": "Prokop", "07-05": "Cyril a Metoděj",
  "07-06": "Mistr Jan Hus", "07-07": "Bohuslava", "07-08": "Nora", "07-09": "Drahoslava", "07-10": "Libuše / Amálie",
  "07-11": "Olga", "07-12": "Bořek", "07-13": "Markéta", "07-14": "Karolína", "07-15": "Jindřich",
  "07-16": "Luboš", "07-17": "Martina", "07-18": "Drahomíra", "07-19": "Čeněk", "07-20": "Ilja",
  "07-21": "Vítězslav", "07-22": "Magdaléna", "07-23": "Libor", "07-24": "Kristýna", "07-25": "Jakub",
  "07-26": "Anna", "07-27": "Věroslav", "07-28": "Viktor", "07-29": "Marta", "07-30": "Bořivoj",
  "07-31": "Ignác",
  "08-01": "Oskar", "08-02": "Gustav", "08-03": "Miluše", "08-04": "Dominik", "08-05": "Kristián",
  "08-06": "Oldřiška", "08-07": "Lada", "08-08": "Soběslav", "08-09": "Roman", "08-10": "Vavřinec",
  "08-11": "Zuzana", "08-12": "Klára", "08-13": "Alena", "08-14": "Alan", "08-15": "Hana",
  "08-16": "Jáchym", "08-17": "Petra", "08-18": "Helena", "08-19": "Ludvík", "08-20": "Bernard",
  "08-21": "Johana", "08-22": "Bohuslav", "08-23": "Sandra", "08-24": "Bartoloměj", "08-25": "Radim",
  "08-26": "Luděk", "08-27": "Otakar", "08-28": "Augustýn", "08-29": "Evelína", "08-30": "Vladěna",
  "08-31": "Pavlína",
  "09-01": "Linda / Samuel", "09-02": "Adéla", "09-03": "Bronislav", "09-04": "Jindřiška", "09-05": "Boris",
  "09-06": "Boleslav", "09-07": "Regína", "09-08": "Mariana", "09-09": "Daniela", "09-10": "Irma",
  "09-11": "Denisa", "09-12": "Marie", "09-13": "Lubor", "09-14": "Radka", "09-15": "Jolana",
  "09-16": "Ludmila", "09-17": "Naděžda", "09-18": "Kryštof", "09-19": "Zita", "09-20": "Oleg",
  "09-21": "Matouš", "09-22": "Darina", "09-23": "Berta", "09-24": "Jaromír", "09-25": "Zlata",
  "09-26": "Andrea", "09-27": "Jonáš", "09-28": "Václav", "09-29": "Michal", "09-30": "Jeroným",
  "10-01": "Igor", "10-02": "Olívie / Oliver", "10-03": "Bohumil", "10-04": "František", "10-05": "Eliška",
  "10-06": "Hanuš", "10-07": "Justýna", "10-08": "Věra", "10-09": "Štefan / Sára", "10-10": "Marina",
  "10-11": "Andrej", "10-12": "Marcel", "10-13": "Renáta", "10-14": "Agáta", "10-15": "Tereza",
  "10-16": "Havel", "10-17": "Hedvika", "10-18": "Lukáš", "10-19": "Michaela", "10-20": "Vendelín",
  "10-21": "Brigita", "10-22": "Sabina", "10-23": "Teodor", "10-24": "Nina", "10-25": "Beáta",
  "10-26": "Erik", "10-27": "Šarlota / Zoe", "10-28": "Den vzniku ČSR", "10-29": "Silvie", "10-30": "Tadeáš",
  "10-31": "Štěpánka",
  "11-01": "Felix", "11-02": "Památka zesnulých", "11-03": "Hubert", "11-04": "Karel", "11-05": "Miriam",
  "11-06": "Liběna", "11-07": "Saskie", "11-08": "Bohumír", "11-09": "Bohdan", "11-10": "Evžen",
  "11-11": "Martin", "11-12": "Benedikt", "11-13": "Tibor", "11-14": "Sáva", "11-15": "Leopold",
  "11-16": "Otmar", "11-17": "Mahuliena / Den boje za svobodu", "11-18": "Romana", "11-19": "Alžběta", "11-20": "Nikola",
  "11-21": "Albert", "11-22": "Cecílie", "11-23": "Klement", "11-24": "Emílie", "11-25": "Kateřina",
  "11-26": "Artur", "11-27": "Xenie", "11-28": "René", "11-29": "Zina", "11-30": "Ondřej",
  "12-01": "Iva", "12-02": "Blanka", "12-03": "Svatoslav", "12-04": "Barbora", "12-05": "Jitka",
  "12-06": "Mikuláš", "12-07": "Ambrož / Benjamín", "12-08": "Květoslava", "12-09": "Vratislav", "12-10": "Julie",
  "12-11": "Dana", "12-12": "Simona", "12-13": "Lucie", "12-14": "Lýdie", "12-15": "Radana",
  "12-16": "Albína", "12-17": "Daniel", "12-18": "Miloslav", "12-19": "Ester", "12-20": "Dagmar",
  "12-21": "Natálie", "12-22": "Šimon", "12-23": "Vlasta", "12-24": "Adam a Eva / Štědrý den",
  "12-25": "1. svátek vánoční", "12-26": "Štěpán", "12-27": "Žaneta", "12-28": "Bohumila", "12-29": "Judita",
  "12-30": "David", "12-31": "Silvestr"
};

const NAMEDAYS_EN = {
  "01-01": "Mary / Basil", "01-02": "Gregory / Abel", "01-03": "Genevieve", "01-04": "Angela / Titus", "01-05": "Edward / Simon",
  "01-06": "Epiphany / Melania", "01-07": "Raymond / Julian", "01-08": "Severin / Lucien", "01-09": "Adrian / Julian", "01-10": "William / Paul",
  "01-11": "Honor / Thomas", "01-12": "Ernest / Tatiana", "01-13": "Hilary / Veronica", "01-14": "Felix / Nina", "01-15": "Paul / Maurus",
  "01-16": "Marcellus / Priscilla", "01-17": "Anthony / Rosalind", "01-18": "Prisca / Margaret", "01-19": "Marius / Martha", "01-20": "Sebastian / Fabian",
  "01-21": "Agnes / Inez", "01-22": "Vincent / Grace", "01-23": "Emerentiana / Barnard", "01-24": "Francis / Timothy", "01-25": "Paul / Conversion",
  "01-26": "Timothy / Titus", "01-27": "Angela / Julian", "01-28": "Thomas / Charles", "01-29": "Valerius / Gildas", "01-30": "Martina / Bathilde",
  "01-31": "John / Marcelle",
  "02-01": "Brigid / Ignatius", "02-02": "Candice / Lawrence", "02-03": "Blaise / Oscar", "02-04": "Gilbert / Veronica", "02-05": "Agatha / Adelaide",
  "02-06": "Dorothy / Paul", "02-07": "Richard / Ronald", "02-08": "Jerome / Jacqueline", "02-09": "Apollonia / Cyril", "02-10": "Scholastica / William",
  "02-11": "Lourdes / Theodore", "02-12": "Damian / Julian", "02-13": "Jordan / Beatrice", "02-14": "Valentine / Cyril", "02-15": "Claude / Georgia",
  "02-16": "Juliana / Gilbert", "02-17": "Alexis / Finnian", "02-18": "Bernadette / Simon", "02-19": "Conrad / Gabinus", "02-20": "Eleutherius / Tyrone",
  "02-21": "Peter Damian / Sarah", "02-22": "Margaret / Isabella", "02-23": "Polycarp / Milburga", "02-24": "Matthias / Modesta", "02-25": "Tarasius / Ethelbert",
  "02-26": "Alexander / Victor", "02-27": "Leander / Gabriel", "02-28": "Roman / Oswald", "02-29": "Oswald / Hilary",
  "03-01": "David / Albin", "03-02": "Chad / Agnes", "03-03": "Camilla / Kunigunde", "03-04": "Casimir / Lucius", "03-05": "Adrian / Olivia",
  "03-06": "Colette / Fridolin", "03-07": "Perpetua / Felicity", "03-08": "John of God / Beulah", "03-09": "Frances / Dominic", "03-10": "Macarius / Simplicius",
  "03-11": "Constantine / Aengus", "03-12": "Gregory / Maximilian", "03-13": "Roderick / Letitia", "03-14": "Matilda / Pauline", "03-15": "Louise / Longinus",
  "03-16": "Abraham / Hilary", "03-17": "Patrick / Gertrude", "03-18": "Cyril / Edward", "03-19": "Joseph / Sibyl", "03-20": "Cuthbert / Claudia",
  "03-21": "Benedict / Nicholas", "03-22": "Lea / Octavian", "03-23": "Turibius / Rebecca", "03-24": "Catherine / William", "03-25": "Annunciation / Lucy",
  "03-26": "Ludger / Emanuel", "03-27": "Rupert / Augusta", "03-28": "Guntram / Hope", "03-29": "Gladys / Eustace", "03-30": "John Climacus / Peter",
  "03-31": "Benjamin / Guido",
  "04-01": "Hugh / Theodora", "04-02": "Francis of Paola / Mary", "04-03": "Richard / Sixtus", "04-04": "Isidore / Plato", "04-05": "Vincent / Irene",
  "04-06": "William / Prudentius", "04-07": "John Baptist / Herman", "04-08": "Walter / Julie", "04-09": "Demetrius / Mary", "04-10": "Ezekiel / Michael",
  "04-11": "Stanislaus / Gemma", "04-12": "Julius / Zeno", "04-13": "Martin / Ida", "04-14": "Tiburtius / Lambert", "04-15": "Paternus / Anastasia",
  "04-16": "Bernadette / Magnus", "04-17": "Rudolf / Stephen", "04-18": "Galdin / Apollonius", "04-19": "Emma / Leo", "04-20": "Agnes / Marcellinus",
  "04-21": "Anselm / Conrad", "04-22": "Theodore / Leonidas", "04-23": "George / Adalbert", "04-24": "Fidelis / Mellitus", "04-25": "Mark / Franca",
  "04-26": "Cletus / Marcellinus", "04-27": "Zita / Peter", "04-28": "Peter Chanel / Valerie", "04-29": "Catherine of Siena / Hugh", "04-30": "Pius / Sophia",
  "05-01": "Joseph / Jeremiah", "05-02": "Athanasius / Boris", "05-03": "Philip / James", "05-04": "Florian / Monica", "05-05": "Hilary / Gothard",
  "05-06": "Judith / Lucius", "05-07": "Rose / Domitian", "05-08": "Victor / Ida", "05-09": "Isaiah / Pachomius", "05-10": "Antoninus / Gordian",
  "05-11": "Ignatius / Gangulphus", "05-12": "Pancras / Nereus", "05-13": "Servatius / Fatima", "05-14": "Matthias / Boniface", "05-15": "Isidore / Sophia",
  "05-16": "John Nepomuk / Brendan", "05-17": "Pascal / Restituta", "05-18": "John I / Eric", "05-19": "Celestine / Ivo", "05-20": "Bernardine / Lydia",
  "05-21": "Christopher / Eugene", "05-22": "Rita / Julia", "05-23": "Desiderius / John", "05-24": "Donatian / Vincent", "05-25": "Bede / Gregory",
  "05-26": "Philip Neri / Augustine", "05-27": "Augustine of Canterbury / Julius", "05-28": "Germanus / Bernard", "05-29": "Maximin / Ursula", "05-30": "Joan of Arc / Ferdinand",
  "05-31": "Petronilla / Camilla",
  "06-01": "Justin / Ronan", "06-02": "Erasmus / Marcellinus", "06-03": "Charles / Kevin", "06-04": "Francis Caracciolo / Clotilde", "06-05": "Boniface / Walter",
  "06-06": "Norbert / Claude", "06-07": "Robert / Colman", "06-08": "Medard / William", "06-09": "Ephrem / Columba", "06-10": "Diana / Landry",
  "06-11": "Barnabas / Alice", "06-12": "Guy / John", "06-13": "Anthony / Felicity", "06-14": "Valerius / Methodius", "06-15": "Vitus / Germaine",
  "06-16": "John Francis / Aurelian", "06-17": "Gregory / Rainer", "06-18": "Elizabeth / Marina", "06-19": "Romuald / Gervase", "06-20": "Silverius / Florence",
  "06-21": "Aloysius / Rodney", "06-22": "Paul / John Fisher", "06-23": "Audrey / Joseph", "06-24": "John the Baptist / Dan", "06-25": "William / Prosper",
  "06-26": "John / Paul", "06-27": "Cyril of Alexandria / Ladislaus", "06-28": "Irenaeus / Paul", "06-29": "Peter / Paul", "06-30": "First Martyrs / Theobald",
  "07-01": "Oliver / Aaron", "07-02": "Bernardino / Otto", "07-03": "Thomas / Anatole", "07-04": "Elizabeth / Ulrich", "07-05": "Anthony Zaccaria / Charlotte",
  "07-06": "Maria Goretti / Romulus", "07-07": "Willibald / Ralph", "07-08": "Edgar / Priscilla", "07-09": "Augustine Zhao / Veronica", "07-10": "Rufina / Rufinus",
  "07-11": "Benedict / Olga", "07-12": "John Gualbert / Veronica", "07-13": "Henry / Mildred", "07-14": "Camillus / Francis", "07-15": "Bonaventure / Vladimir",
  "07-16": "Carmen / Eustathius", "07-17": "Alexius / Kenelm", "07-18": "Frederick / Arnulf", "07-19": "Arsenius / Macrina", "07-20": "Margaret / Elijah",
  "07-21": "Lawrence of Brindisi / Daniel", "07-22": "Mary Magdalene / Plato", "07-23": "Bridget / Apollinaris", "07-24": "Christina / Sharbel", "07-25": "James / Christopher",
  "07-26": "Anne / Joachim", "07-27": "Natalia / Pantaleon", "07-28": "Nazarius / Samson", "07-29": "Martha / Olaf", "07-30": "Peter Chrysologus / Leopold",
  "07-31": "Ignatius of Loyola / Helen",
  "08-01": "Alphonsus / Peter", "08-02": "Eusebius / Peter Julian", "08-03": "Lydia / Stephen", "08-04": "John Vianney / Rainer", "08-05": "Oswald / Abel",
  "08-06": "Sixtus / Hormisdas", "08-07": "Cayetano / Donatus", "08-08": "Dominic / Emiliano", "08-09": "Teresa Benedicta / Roman", "08-10": "Lawrence / Philomena",
  "08-11": "Clare / Susanna", "08-12": "Jane Frances / Hilary", "08-13": "Pontian / Hippolytus", "08-14": "Maximilian / Alfred", "08-15": "Stella / Tarcisius",
  "08-16": "Stephen of Hungary / Roch", "08-17": "Hyacinth / Clare", "08-18": "Helena / Leonard", "08-19": "John Eudes / Louis", "08-20": "Bernard / Samuel",
  "08-21": "Pius X / Maximilian", "08-22": "Queenship of Mary / Timothy", "08-23": "Rose of Lima / Philip", "08-24": "Bartholomew / Anita", "08-25": "Louis / Joseph Calasanz",
  "08-26": "Teresa / Zephyrinus", "08-27": "Monica / Caesarius", "08-28": "Augustine / Moses", "08-29": "Sabina / John", "08-30": "Margaret / Felix",
  "08-31": "Aidan / Raymond",
  "09-01": "Giles / Joshua", "09-02": "Ingrid / William", "09-03": "Gregory the Great / Phoebe", "09-04": "Rosalia / Rose", "09-05": "Teresa / Lawrence",
  "09-06": "Zachary / Magnus", "09-07": "Cloud / Regina", "09-08": "Adrian / Corbinian", "09-09": "Peter Claver / Ciaran", "09-10": "Nicholas of Tolentino / Aubrey",
  "09-11": "Protus / Hyacinth", "09-12": "Guy / Guido", "09-13": "John Chrysostom / Aime", "09-14": "Cornelius / Cyprian", "09-15": "Dolores / Nicomedes",
  "09-16": "Cornelius / Cyprian", "09-17": "Robert Bellarmine / Hildegard", "09-18": "Joseph of Cupertino / Richard", "09-19": "Januarius / Emilie", "09-20": "Andrew Kim / Eustachius",
  "09-21": "Matthew / Jonah", "09-22": "Maurice / Thomas", "09-23": "Padre Pio / Linus", "09-24": "Gerard / Pacificus", "09-25": "Cleophas / Finbarr",
  "09-26": "Cosmas / Damian", "09-27": "Vincent de Paul / Elzear", "09-28": "Wenceslas / Lawrence", "09-29": "Michael / Gabriel", "09-30": "Jerome / Sophia",
  "10-01": "Therese of Lisieux / Remigius", "10-02": "Guardian Angels / Leodegar", "10-03": "Gerard / Ewald", "10-04": "Francis of Assisi / Aurelia", "10-05": "Faustina / Placid",
  "10-06": "Bruno / Faith", "10-07": "Rosary / Mark", "10-08": "Simeon / Pelagia", "10-09": "Denis / John Leonardi", "10-10": "Francis Borgia / Paulinus",
  "10-11": "John XXIII / Kenneth", "10-12": "Wilfrid / Edwin", "10-13": "Edward / Colman", "10-14": "Callistus / Burkhard", "10-15": "Teresa of Avila / Aurelia",
  "10-16": "Hedwig / Margaret Mary", "10-17": "Ignatius of Antioch / Rudolf", "10-18": "Luke / Peter of Alcantara", "10-19": "John de Brebeuf / Isaac Jogues", "10-20": "Paul of the Cross / Irene",
  "10-21": "Ursula / Hilarion", "10-22": "John Paul II / Cordula", "10-23": "John of Capistrano / Severinus", "10-24": "Anthony Mary Claret / Raphael", "10-25": "Crispin / Chrysanthus",
  "10-26": "Evaristus / Alred", "10-27": "Frumentius / Sabina", "10-28": "Simon / Jude", "10-29": "Narcissus / Ermelinda", "10-30": "Alphonsus / Germanus",
  "10-31": "Wolfgang / Lucilla",
  "11-01": "All Saints / Harold", "11-02": "All Souls / Tobias", "11-03": "Martin de Porres / Hubert", "11-04": "Charles Borromeo / Vitalis", "11-05": "Zachary / Elizabeth",
  "11-06": "Leonard / Melaine", "11-07": "Willibrord / Ernest", "11-08": "Geoffrey / Godfrey", "11-09": "Theodore / Orestes", "11-10": "Leo the Great / Justus",
  "11-11": "Martin of Tours / Mennas", "11-12": "Josaphat / Christian", "11-13": "Frances Xavier Cabrini / Brice", "11-14": "Lawrence / Alberic", "11-15": "Albert the Great / Leopold",
  "11-16": "Margaret of Scotland / Gertrude", "11-17": "Elizabeth of Hungary / Hilda", "11-18": "Rose Philippine / Odo", "11-19": "Mechtild / Obadiah", "11-20": "Edmund / Octavius",
  "11-21": "Presentation of Mary / Rufus", "11-22": "Cecilia / Philemon", "11-23": "Clement / Columban", "11-24": "Andrew Dung-Lac / Flora", "11-25": "Catherine of Alexandria / Erasmus",
  "11-26": "Leonard / Conrad", "11-27": "Virgil / Barlaam", "11-28": "Catherine Laboure / Stephen", "11-29": "Saturninus / Brendan", "11-30": "Andrew / Maura",
  "12-01": "Edmund / Eligius", "12-02": "Bibiana / Chromatius", "12-03": "Francis Xavier / Cassian", "12-04": "Barbara / John of Damascus", "12-05": "Sabbas / Crispina",
  "12-06": "Nicholas / Emiliana", "12-07": "Ambrose / Agathon", "12-08": "Immaculate Conception / Romaric", "12-09": "Juan Diego / Leocadia", "12-10": "Loreto / Eulalia",
  "12-11": "Damasus / Daniel", "12-12": "Guadalupe / Finnian", "12-13": "Lucy / Odilia", "12-14": "John of the Cross / Pompeius", "12-15": "Valerian / Christiana",
  "12-16": "Adelaide / Albina", "12-17": "Olympias / Lazarus", "12-18": "Gatien / Winebald", "12-19": "Urban / Timothy", "12-20": "Dominic / Ammon",
  "12-21": "Peter Canisius / Thomas", "12-22": "Frances Xavier / Demetrius", "12-23": "John of Kanty / Victoria", "12-24": "Adam / Eve", "12-25": "Christmas / Anastasia",
  "12-26": "Stephen / Zeno", "12-27": "John / Fabiola", "12-28": "Holy Innocents / Antony", "12-29": "Thomas Becket / David", "12-30": "Egwin / Sabinus",
  "12-31": "Sylvester / Melania"
};

const COUNTRY_HOLIDAYS = {
  CZ: {
    "01-01": "Nový rok / Den obnovy sam. českého státu",
    "05-01": "Svátek práce",
    "05-08": "Den vítězství",
    "07-05": "Den slovanských věrozvěstů Cyrila a Metoděje",
    "07-06": "Den upálení mistra Jana Husa",
    "09-28": "Den české státnosti",
    "10-28": "Den vzniku samostatného československého státu",
    "11-17": "Den boje za svobodu a demokracii",
    "12-24": "Štědrý den",
    "12-25": "1. svátek vánoční",
    "12-26": "2. svátek vánoční"
  },
  SK: {
    "01-01": "Deň vzniku Slovenskej republiky",
    "01-06": "Zjavenie Pána (Traja králi)",
    "05-01": "Sviatok práce",
    "05-08": "Deň víťazstva nad fašizmom",
    "07-05": "Sviatok svätého Cyrila a Metoda",
    "08-29": "Výročie SNP",
    "09-01": "Deň Ústavy Slovenskej republiky",
    "09-15": "Sedembolestná Panna Mária",
    "11-01": "Sviatok všetkých svätých",
    "12-24": "Štedrý deň",
    "12-25": "Prvý sviatok vianočný",
    "12-26": "Druhý sviatok vianočný"
  },
  GB: {
    "01-01": "New Year's Day",
    "12-25": "Christmas Day",
    "12-26": "Boxing Day"
  },
  US: {
    "01-01": "New Year's Day",
    "06-19": "Juneteenth National Independence Day",
    "07-04": "Independence Day",
    "11-11": "Veterans Day",
    "12-25": "Christmas Day"
  },
  DE: {
    "01-01": "New Year's Day",
    "05-01": "Labor Day",
    "10-03": "German Unity Day",
    "12-25": "Christmas Day",
    "12-26": "Second Day of Christmas"
  },
  ES: {
    "01-01": "New Year's Day",
    "01-06": "Epiphany",
    "05-01": "Labor Day",
    "08-15": "Assumption of Mary",
    "10-12": "National Day of Spain",
    "11-01": "All Saints' Day",
    "12-06": "Constitution Day",
    "12-08": "Immaculate Conception",
    "12-25": "Christmas Day"
  },
  FR: {
    "01-01": "New Year's Day",
    "05-01": "Labor Day",
    "05-08": "Victory in Europe Day",
    "07-14": "Bastille Day",
    "08-15": "Assumption of Mary",
    "11-01": "All Saints' Day",
    "11-11": "Armistice Day",
    "12-25": "Christmas Day"
  }
};

function getEasterSunday(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

function getNthWeekdayOfMonth(year, monthIndex, weekday, nth) {
  if (nth > 0) {
    const first = new Date(year, monthIndex, 1);
    const offset = (weekday - first.getDay() + 7) % 7;
    return new Date(year, monthIndex, 1 + offset + (nth - 1) * 7);
  }
  const last = new Date(year, monthIndex + 1, 0);
  const offset = (last.getDay() - weekday + 7) % 7;
  return new Date(year, monthIndex, last.getDate() - offset);
}

function getHolidayForDate(dateObj, country) {
  const md = toMonthDay(dateObj);
  const staticMap = COUNTRY_HOLIDAYS[country] || COUNTRY_HOLIDAYS.CZ;
  if (staticMap[md]) return staticMap[md];

  const year = dateObj.getFullYear();
  const targetStr = toDateStr(dateObj);
  const easter = getEasterSunday(year);
  const addDays = (base, offset) => new Date(base.getFullYear(), base.getMonth(), base.getDate() + offset);
  const goodFridayStr = toDateStr(addDays(easter, -2));
  const easterMonStr = toDateStr(addDays(easter, 1));

  if (country === "CZ") {
    if (targetStr === goodFridayStr) return "Velký pátek";
    if (targetStr === easterMonStr) return "Velikonoční pondělí";
  } else if (country === "SK") {
    if (targetStr === goodFridayStr) return "Veľký piatok";
    if (targetStr === easterMonStr) return "Veľkonočný pondelok";
  } else if (country === "GB") {
    if (targetStr === goodFridayStr) return "Good Friday";
    if (targetStr === easterMonStr) return "Easter Monday";
    if (targetStr === toDateStr(getNthWeekdayOfMonth(year, 4, 1, -1))) return "Spring Bank Holiday";
    if (targetStr === toDateStr(getNthWeekdayOfMonth(year, 7, 1, -1))) return "Summer Bank Holiday";
  } else if (country === "US") {
    if (targetStr === toDateStr(getNthWeekdayOfMonth(year, 0, 1, 3))) return "Martin Luther King Jr. Day";
    if (targetStr === toDateStr(getNthWeekdayOfMonth(year, 1, 1, 3))) return "Presidents' Day";
    if (targetStr === toDateStr(getNthWeekdayOfMonth(year, 4, 1, -1))) return "Memorial Day";
    if (targetStr === toDateStr(getNthWeekdayOfMonth(year, 8, 1, 1))) return "Labor Day";
    if (targetStr === toDateStr(getNthWeekdayOfMonth(year, 10, 4, 4))) return "Thanksgiving Day";
  } else if (country === "DE") {
    if (targetStr === goodFridayStr) return "Good Friday";
    if (targetStr === easterMonStr) return "Easter Monday";
  } else if (country === "ES") {
    if (targetStr === goodFridayStr) return "Good Friday";
  } else if (country === "FR") {
    if (targetStr === easterMonStr) return "Easter Monday";
  }

  return null;
}

function getNamedayForDate(dateObj, country) {
  const md = toMonthDay(dateObj);
  if (country === "CZ") return NAMEDAYS_CZ[md] || null;
  if (country === "SK") return null;
  return NAMEDAYS_EN[md] || null;
}

const CATEGORY_ICONS = {
  school: ICONS.school,
  work: ICONS.work,
  free: ICONS.free
};

const CATEGORY_COLORS = {
  school: "#06b6d4",
  work: "#f59e0b",
  free: "#10b981"
};

const savedCountry = localStorage.getItem(COUNTRY_KEY);
const isFirstVisit = !savedCountry;
let currentCountry = savedCountry || "CZ";
let currentFontSize = localStorage.getItem(FONT_SIZE_KEY) || "1";
let currentIconLayout = localStorage.getItem(LAYOUT_KEY) || "standard";

let selectedDate = new Date();
let anchorDate = new Date();
let isMonthView = true;
let activeMode = "all";
let selectedColor = "#6366f1";
let lastAddedEndTime = null;
const notifiedKeys = new Set();

function getLang() {
  return currentCountry === "CZ" || currentCountry === "SK" ? "cs" : "en";
}

function t(key) {
  const lang = getLang();
  return I18N[lang][key] ?? I18N.cs[key] ?? key;
}

document.querySelectorAll(".mode-icon").forEach((el) => {
  const key = el.dataset.icon;
  if (ICONS[key]) el.innerHTML = ICONS[key];
});
document.getElementById("settingsBtn").innerHTML = ICONS.gear;
document.getElementById("syncBtn").innerHTML = ICONS.sync;

function syncThemeColorMeta() {
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  const meta = document.getElementById("themeColorMeta");
  if (meta) meta.setAttribute("content", isLight ? "#f5f7fb" : "#0f1115");
}

function applyUiPreferences() {
  document.documentElement.style.setProperty("--ui-scale", currentFontSize);
  document.querySelector(".app-shell")?.classList.toggle("swapped-layout", currentIconLayout === "swapped");
  syncThemeColorMeta();
}

function applyTranslations() {
  const lang = getLang();
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    const val = t(k);
    if (typeof val === "string") el.textContent = val;
  });

  const isEditing = Boolean(document.getElementById("evEditId").value);
  document.getElementById("modalTitle").textContent = isEditing ? t("modalEdit") : t("modalCreate");
  document.getElementById("submitEventBtn").textContent = isEditing ? t("saveChanges") : t("save");
}

function toDateStr(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function parseDateStr(str) {
  const [y, m, d] = str.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function toMonthDay(d) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${m}-${day}`;
}

function formatShortDate(dateStr) {
  const d = parseDateStr(dateStr);
  return `${d.getDate()}. ${d.getMonth() + 1}.`;
}

function getMultiDayInfo(ev, dateObj) {
  const startStr = ev.startDate || ev.dateStr;
  const endStr = ev.endDate || startStr;
  if (!startStr || !endStr || startStr === endStr) return null;

  const sObj = parseDateStr(startStr);
  const eObj = parseDateStr(endStr);
  const total = Math.max(1, Math.round((eObj - sObj) / (1000 * 60 * 60 * 24)) + 1);
  const current = Math.min(total, Math.max(1, Math.round((dateObj - sObj) / (1000 * 60 * 60 * 24)) + 1));

  return {
    rangeLabel: `${formatShortDate(startStr)} – ${formatShortDate(endStr)}`,
    dayLabel: t("dayCounter")(current, total)
  };
}

function hexToSoftBg(hex) {
  const clean = (hex || "#6366f1").replace("#", "");
  if (clean.length !== 6) return "rgba(99, 102, 241, 0.12)";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  const alpha = isLight ? 0.11 : 0.14;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function timeToMinutes(hhmm) {
  if (!hhmm || !hhmm.includes(":")) return 480;
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function minutesToTime(totalMins) {
  const wrapped = ((totalMins % 1440) + 1440) % 1440;
  const h = String(Math.floor(wrapped / 60)).padStart(2, "0");
  const m = String(wrapped % 60).padStart(2, "0");
  return `${h}:${m}`;
}

const initialTodayStr = toDateStr(new Date());

let events = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") || [
  {
    id: 1,
    title: "Matematika",
    category: "school",
    repeat: "weekly",
    startDate: initialTodayStr,
    endDate: initialTodayStr,
    start: "08:00",
    end: "09:30",
    reminderMinutes: 15,
    location: "A2",
    color: "#06b6d4"
  },
  {
    id: 2,
    title: "Sprint",
    category: "work",
    repeat: "none",
    startDate: initialTodayStr,
    endDate: initialTodayStr,
    start: "14:00",
    end: "15:30",
    reminderMinutes: 30,
    location: "Online",
    color: "#f59e0b"
  },
  {
    id: 3,
    title: "Gym",
    category: "free",
    repeat: "none",
    startDate: initialTodayStr,
    endDate: initialTodayStr,
    start: "17:30",
    end: "19:00",
    reminderMinutes: 15,
    location: "",
    color: "#10b981"
  }
];

function saveEvents() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
}

function getMondayOfWeek(baseDate) {
  const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(d.setDate(diff));
}

function buildCalendarDays() {
  if (!isMonthView) {
    const monday = getMondayOfWeek(anchorDate);
    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
      return { date, outsideMonth: false };
    });
  }

  const year = anchorDate.getFullYear();
  const month = anchorDate.getMonth();
  const firstOfMonth = new Date(year, month, 1);
  const leadingEmpty = (firstOfMonth.getDay() + 6) % 7;
  const startGrid = new Date(year, month, 1 - leadingEmpty);

  const cells = [];
  for (let i = 0; i < 42; i++) {
    const date = new Date(startGrid.getFullYear(), startGrid.getMonth(), startGrid.getDate() + i);
    cells.push({
      date,
      outsideMonth: date.getMonth() !== month
    });
  }

  const lastRowAllOutside = cells.slice(35).every((c) => c.outsideMonth);
  return lastRowAllOutside ? cells.slice(0, 35) : cells;
}

function occursOnDate(ev, dateObj) {
  const targetStr = toDateStr(dateObj);
  const startStr = ev.startDate || ev.dateStr;
  const endStr = ev.endDate || startStr;
  const startObj = parseDateStr(startStr);
  const endObj = parseDateStr(endStr);

  const spanDays = Math.max(
    0,
    Math.round((endObj - startObj) / (1000 * 60 * 60 * 24))
  );

  const repeat = ev.repeat || (ev.recurring ? "weekly" : "none");

  if (repeat === "none") {
    return targetStr >= startStr && targetStr <= endStr;
  }

  if (dateObj < startObj) return false;
  if (repeat === "daily") return true;

  if (repeat === "weekly") {
    const diffDays = Math.floor((dateObj - startObj) / (1000 * 60 * 60 * 24));
    const mod = ((diffDays % 7) + 7) % 7;
    return mod <= spanDays;
  }

  if (repeat === "monthly") {
    const baseOcc = new Date(dateObj.getFullYear(), dateObj.getMonth(), startObj.getDate());
    const diffDays = Math.round((dateObj - baseOcc) / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= spanDays;
  }

  if (repeat === "yearly") {
    const baseOcc = new Date(dateObj.getFullYear(), startObj.getMonth(), startObj.getDate());
    const diffDays = Math.round((dateObj - baseOcc) / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= spanDays;
  }

  return false;
}

function getEventsForDate(dateObj) {
  return events
    .filter((ev) => {
      const matchesMode = activeMode === "all" || ev.category === activeMode;
      return matchesMode && occursOnDate(ev, dateObj);
    })
    .sort((a, b) => a.start.localeCompare(b.start));
}

function getEventTimeStatus(ev, dateObj) {
  const now = new Date();
  const isToday = toDateStr(dateObj) === toDateStr(now);
  if (!isToday || !ev.start || !ev.end) return { isLive: false, isPast: false };

  const currentMins = now.getHours() * 60 + now.getMinutes();
  const startMins = timeToMinutes(ev.start);
  const endMins = timeToMinutes(ev.end);

  return {
    isLive: currentMins >= startMins && currentMins < endMins,
    isPast: currentMins >= endMins
  };
}

function getRepeatLabel(repeat) {
  const map = {
    daily: t("repDaily"),
    weekly: t("repWeekly"),
    monthly: t("repMonthly"),
    yearly: t("repYearly")
  };
  return map[repeat] || null;
}

function getReminderTagLabel(mins) {
  const map = {
    5: t("remTag5"),
    15: t("remTag15"),
    30: t("remTag30"),
    60: t("remTag60"),
    1440: t("remTag1440")
  };
  return map[Number(mins)] || null;
}

function getCategoryLabel(cat) {
  if (cat === "school") return t("modeSchool");
  if (cat === "work") return t("modeWork");
  if (cat === "free") return t("modeFree");
  return cat;
}

function renderHeader() {
  const headingDate = isMonthView ? anchorDate : selectedDate;
  const months = t("months");
  document.getElementById("monthTitle").textContent =
    `${months[headingDate.getMonth()]} ${headingDate.getFullYear()}`;

  const holiday = getHolidayForDate(selectedDate, currentCountry);
  const nameday = getNamedayForDate(selectedDate, currentCountry);

  const pill = document.getElementById("holidayInfo");
  pill.classList.toggle("is-holiday", Boolean(holiday));

  if (holiday) {
    const fullText = `${t("holidayPrefix")}: ${holiday}`;
    pill.title = fullText;
    pill.innerHTML = `${ICONS.gift} <span>${escapeHtml(fullText)}</span>`;
  } else if (nameday) {
    const fullText = `${t("namedayPrefix")}: ${nameday}`;
    pill.title = fullText;
    pill.innerHTML = `${ICONS.gift} <span>${escapeHtml(fullText)}</span>`;
  } else {
    const plainText = `${currentCountry} · ${selectedDate.getDate()}. ${selectedDate.getMonth() + 1}. ${selectedDate.getFullYear()}`;
    pill.title = plainText;
    pill.innerHTML = `<span>${escapeHtml(plainText)}</span>`;
  }

  const toggleBtn = document.getElementById("viewToggleBtn");
  const toggleLabel = document.getElementById("viewToggleLabel");
  if (isMonthView) {
    toggleLabel.textContent = t("month");
    toggleBtn.classList.remove("collapsed");
  } else {
    toggleLabel.textContent = t("week");
    toggleBtn.classList.add("collapsed");
  }
}

function renderCalendarGrid() {
  const section = document.getElementById("calendarGridSection");
  section.classList.toggle("week-mode", !isMonthView);

  const todayStr = toDateStr(new Date());
  const selectedStr = toDateStr(selectedDate);
  const cells = buildCalendarDays();
  const weekdays = t("weekdays");

  const headersHtml = weekdays.map((d, idx) => {
    const isWeekend = idx >= 5;
    return `<div class="weekday-label ${isWeekend ? "weekend" : ""}">${d}</div>`;
  }).join("");

  const cellsHtml = cells
    .map(({ date, outsideMonth }) => {
      const dStr = toDateStr(date);
      const dayEvents = getEventsForDate(date);
      const holidayName = getHolidayForDate(date, currentCountry);
      const namedayName = getNamedayForDate(date, currentCountry);
      const tooltipParts = [holidayName, namedayName ? `${t("namedayPrefix")}: ${namedayName}` : null].filter(Boolean);
      const squaresHtml = dayEvents
        .slice(0, 6)
        .map((ev) => `<span class="event-square" style="background:${ev.color}"></span>`)
        .join("");

      const dow = date.getDay();
      const classes = ["day-cell"];
      if (dow === 0 || dow === 6) classes.push("weekend");
      if (holidayName) classes.push("holiday");
      if (outsideMonth) classes.push("outside-month");
      if (dStr === todayStr) classes.push("today");
      if (dStr === selectedStr) classes.push("selected");

      return `
        <button type="button" class="${classes.join(" ")}" data-date="${dStr}" title="${tooltipParts.length ? escapeHtml(tooltipParts.join(" · ")) : ""}">
          <span class="day-num">${date.getDate()}</span>
          <span class="day-indicators">
            ${holidayName ? `<span class="holiday-dot"></span>` : ""}
            <span class="day-squares">${squaresHtml}</span>
          </span>
        </button>
      `;
    })
    .join("");

  section.innerHTML = `
    <div class="weekdays-row">${headersHtml}</div>
    <div class="days-grid">${cellsHtml}</div>
  `;

  section.querySelectorAll(".day-cell").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedDate = parseDateStr(btn.dataset.date);
      anchorDate = parseDateStr(btn.dataset.date);
      renderAll();
    });
  });
}

function renderTimeline() {
  const timeline = document.getElementById("timeline");
  const list = getEventsForDate(selectedDate);

  if (list.length === 0) {
    timeline.innerHTML = `<div class="empty-state">${escapeHtml(t("emptyDay"))}</div>`;
    return;
  }

  timeline.innerHTML = list
    .map((ev) => {
      const catLabel = getCategoryLabel(ev.category);
      const catIcon = CATEGORY_ICONS[ev.category] || "";
      const repeatText = getRepeatLabel(ev.repeat || (ev.recurring ? "weekly" : "none"));
      const reminderText = getReminderTagLabel(ev.reminderMinutes || 0);
      const multiDay = getMultiDayInfo(ev, selectedDate);
      const status = getEventTimeStatus(ev, selectedDate);
      const softBg = hexToSoftBg(ev.color);

      const cardClasses = ["event-card"];
      if (status.isPast) cardClasses.push("past-event");
      if (status.isLive) cardClasses.push("live-event");

      return `
        <div
          class="${cardClasses.join(" ")}"
          data-edit-id="${ev.id}"
          style="border-left-color: ${ev.color}; background: linear-gradient(0deg, ${softBg}, ${softBg}), var(--surface);"
        >
          <div>
            <div class="event-time">
              <span>${ev.start} – ${ev.end}</span>
              ${status.isLive ? `<span class="live-pill">${escapeHtml(t("liveBadge"))}</span>` : ""}
              ${multiDay ? `<span class="badge">${multiDay.rangeLabel} · ${escapeHtml(multiDay.dayLabel)}</span>` : ""}
            </div>
            <div class="event-title">${escapeHtml(ev.title)}</div>
            <div class="event-meta">
              <span class="badge">${catIcon}<span>${escapeHtml(catLabel)}</span></span>
              ${repeatText ? `<span class="meta-tag">${ICONS.repeat}<span>${escapeHtml(repeatText)}</span></span>` : ""}
              ${reminderText ? `<span class="meta-tag">${ICONS.bell}<span>${escapeHtml(reminderText)}</span></span>` : ""}
              ${ev.location ? `<span class="meta-tag">${ICONS.pin}<span>${escapeHtml(ev.location)}</span></span>` : ""}
            </div>
          </div>
          <button class="delete-ev" data-id="${ev.id}" aria-label="${escapeHtml(t("delete"))}">${ICONS.trash}</button>
        </div>
      `;
    })
    .join("");

  timeline.querySelectorAll(".event-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".delete-ev")) return;
      const id = Number(card.dataset.editId);
      const ev = events.find((item) => item.id === id);
      if (ev) openModalForEdit(ev);
    });
  });

  timeline.querySelectorAll(".delete-ev").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = Number(btn.dataset.id);
      events = events.filter((item) => item.id !== id);
      saveEvents();
      renderAll();
    });
  });
}

function renderModeBanner() {
  const bannerMap = {
    all: { text: t("bannerAll"), color: "#6366f1" },
    school: { text: t("bannerSchool"), color: "#06b6d4" },
    work: { text: t("bannerWork"), color: "#f59e0b" },
    free: { text: t("bannerFree"), color: "#10b981" }
  };
  const info = bannerMap[activeMode] || bannerMap.all;
  document.getElementById("modeLabel").textContent = info.text;
  document.getElementById("modeDot").style.background = info.color;
}

function renderAll() {
  applyUiPreferences();
  applyTranslations();
  renderHeader();
  renderCalendarGrid();
  renderModeBanner();
  renderTimeline();
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}

// iCal (.ics) Parser & Generator
function unescapeIcsText(text) {
  return (text || "")
    .replace(/\\n/gi, " ")
    .replace(/\\,/g, ",")
    .replace(/\\;/g, ";")
    .replace(/\\\\/g, "\\")
    .trim();
}

function escapeIcsText(text) {
  return (text || "")
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

function parseIcsDateTime(raw) {
  if (!raw) return null;
  const cleaned = raw.trim().replace(/^.*:/, "");
  const match = cleaned.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})?)?/);
  if (!match) return null;
  const [, y, m, d, hh = "08", mm = "00"] = match;
  return {
    dateStr: `${y}-${m}-${d}`,
    timeStr: `${hh}:${mm}`
  };
}

function parseIcsContent(icsText, category) {
  const unfolded = icsText.replace(/\r?\n[ \t]/g, "");
  const blocks = unfolded.split(/BEGIN:VEVENT/i).slice(1);
  const imported = [];
  const defaultColor = CATEGORY_COLORS[category] || "#06b6d4";

  blocks.forEach((block, idx) => {
    const endIdx = block.search(/END:VEVENT/i);
    const body = endIdx >= 0 ? block.slice(0, endIdx) : block;
    const lines = body.split(/\r?\n/);

    let summary = "";
    let location = "";
    let dtStart = null;
    let dtEnd = null;
    let repeat = "none";

    lines.forEach((line) => {
      const colonIdx = line.indexOf(":");
      if (colonIdx === -1) return;
      const propPart = line.slice(0, colonIdx).toUpperCase();
      const valPart = line.slice(colonIdx + 1);

      if (propPart.startsWith("SUMMARY")) {
        summary = unescapeIcsText(valPart);
      } else if (propPart.startsWith("LOCATION")) {
        location = unescapeIcsText(valPart);
      } else if (propPart.startsWith("DTSTART")) {
        dtStart = parseIcsDateTime(valPart);
      } else if (propPart.startsWith("DTEND")) {
        dtEnd = parseIcsDateTime(valPart);
      } else if (propPart.startsWith("RRULE")) {
        const rule = valPart.toUpperCase();
        if (rule.includes("FREQ=DAILY")) repeat = "daily";
        else if (rule.includes("FREQ=WEEKLY")) repeat = "weekly";
        else if (rule.includes("FREQ=MONTHLY")) repeat = "monthly";
        else if (rule.includes("FREQ=YEARLY")) repeat = "yearly";
      }
    });

    if (!summary || !dtStart) return;

    imported.push({
      id: Date.now() + idx + Math.floor(Math.random() * 1000),
      title: summary,
      category,
      repeat,
      startDate: dtStart.dateStr,
      endDate: (dtEnd && dtEnd.dateStr >= dtStart.dateStr) ? dtEnd.dateStr : dtStart.dateStr,
      start: dtStart.timeStr,
      end: (dtEnd && dtEnd.timeStr) ? dtEnd.timeStr : "09:30",
      reminderMinutes: 15,
      location,
      color: defaultColor
    });
  });

  return imported;
}

function generateIcsFromEvents(list) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//FlowCal//Schedule//EN",
    "CALSCALE:GREGORIAN"
  ];

  list.forEach((ev) => {
    const sDate = (ev.startDate || ev.dateStr || initialTodayStr).replace(/-/g, "");
    const eDate = (ev.endDate || ev.startDate || initialTodayStr).replace(/-/g, "");
    const sTime = (ev.start || "08:00").replace(":", "") + "00";
    const eTime = (ev.end || "09:30").replace(":", "") + "00";

    lines.push("BEGIN:VEVENT");
    lines.push(`UID:flowcal-${ev.id}@flowcal.app`);
    lines.push(`DTSTART:${sDate}T${sTime}`);
    lines.push(`DTEND:${eDate}T${eTime}`);
    lines.push(`SUMMARY:${escapeIcsText(ev.title)}`);
    if (ev.location) lines.push(`LOCATION:${escapeIcsText(ev.location)}`);
    if (ev.repeat === "daily") lines.push("RRULE:FREQ=DAILY");
    if (ev.repeat === "weekly") lines.push("RRULE:FREQ=WEEKLY");
    if (ev.repeat === "monthly") lines.push("RRULE:FREQ=MONTHLY");
    if (ev.repeat === "yearly") lines.push("RRULE:FREQ=YEARLY");
    lines.push("END:VEVENT");
  });

  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

function triggerDownload(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// Swipe gesta na kalendářní mřížce
const gridSection = document.getElementById("calendarGridSection");
let touchStartX = 0;
let touchStartY = 0;

gridSection.addEventListener("touchstart", (e) => {
  if (!e.touches.length) return;
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });

gridSection.addEventListener("touchend", (e) => {
  if (!e.changedTouches.length) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  const absX = Math.abs(dx);
  const absY = Math.abs(dy);

  if (absX > 50 && absX > absY * 1.4) {
    shiftPeriod(dx < 0 ? 1 : -1);
  } else if (absY > 45 && absY > absX * 1.4) {
    if (dy < 0 && isMonthView) {
      isMonthView = false;
      anchorDate = new Date(selectedDate);
      renderAll();
    } else if (dy > 0 && !isMonthView) {
      isMonthView = true;
      anchorDate = new Date(selectedDate);
      renderAll();
    }
  }
}, { passive: true });

function shiftPeriod(dir) {
  if (isMonthView) {
    anchorDate = new Date(anchorDate.getFullYear(), anchorDate.getMonth() + dir, 1);
  } else {
    anchorDate = new Date(anchorDate.getFullYear(), anchorDate.getMonth(), anchorDate.getDate() + dir * 7);
    selectedDate = new Date(anchorDate);
  }
  renderAll();
}

// Připomínky dopředu
function showInAppReminder(message) {
  const toast = document.getElementById("reminderToast");
  document.getElementById("reminderToastText").textContent = message;
  toast.classList.remove("hidden");
}

document.getElementById("dismissToast").addEventListener("click", () => {
  document.getElementById("reminderToast").classList.add("hidden");
});

function checkReminders() {
  const now = new Date();
  const todayEvents = getEventsForDate(now);

  todayEvents.forEach((ev) => {
    const minsBefore = Number(ev.reminderMinutes || 0);
    if (!minsBefore || !ev.start) return;

    const [hh, mm] = ev.start.split(":").map(Number);
    const eventTime = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hh, mm, 0);
    const notifyTime = new Date(eventTime.getTime() - minsBefore * 60 * 1000);
    const diffMs = now - notifyTime;

    if (diffMs >= 0 && diffMs < 60000) {
      const key = `${ev.id}-${toDateStr(now)}-${ev.start}`;
      if (notifiedKeys.has(key)) return;
      notifiedKeys.add(key);

      const tag = getReminderTagLabel(minsBefore) || "";
      const text = `${t("reminderAlert")}: ${ev.title} (${ev.start}${tag ? " · " + tag : ""})`;
      showInAppReminder(text);

      if ("Notification" in window && Notification.permission === "granted") {
        new Notification("FlowCal", { body: text });
      }
    }
  });
}

setInterval(checkReminders, 30000);

// Navigace a režimy
document.getElementById("viewToggleBtn").addEventListener("click", () => {
  isMonthView = !isMonthView;
  anchorDate = new Date(selectedDate);
  renderAll();
});

document.getElementById("prevPeriod").addEventListener("click", () => shiftPeriod(-1));
document.getElementById("nextPeriod").addEventListener("click", () => shiftPeriod(1));

document.querySelectorAll(".mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeMode = btn.dataset.mode;
    renderAll();
  });
});

document.getElementById("todayBtn").addEventListener("click", () => {
  selectedDate = new Date();
  anchorDate = new Date();
  renderAll();
});

// Tmavý / světlý režim
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
document.documentElement.setAttribute("data-theme", savedTheme);
themeToggle.innerHTML = savedTheme === "dark" ? ICONS.sun : ICONS.moon;
syncThemeColorMeta();

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(THEME_KEY, next);
  themeToggle.innerHTML = next === "dark" ? ICONS.sun : ICONS.moon;
  syncThemeColorMeta();
  renderTimeline();
});

// Výběr barvy (předvolby + vlastní color picker)
const customColorInput = document.getElementById("evCustomColor");
const customColorChip = customColorInput.closest(".custom-color-chip");

function setColorSwatch(color) {
  const normalized = (color || "#6366f1").toLowerCase();
  selectedColor = normalized;

  let matchedPreset = false;
  document.querySelectorAll(".color-swatch").forEach((s) => {
    const isMatch = s.dataset.color.toLowerCase() === normalized;
    s.classList.toggle("selected", isMatch);
    if (isMatch) matchedPreset = true;
  });

  customColorInput.value = normalized;
  customColorChip.classList.toggle("selected", !matchedPreset);
}

document.querySelectorAll(".color-swatch").forEach((swatch) => {
  swatch.addEventListener("click", () => {
    setColorSwatch(swatch.dataset.color);
  });
});

customColorInput.addEventListener("input", (e) => {
  setColorSwatch(e.target.value);
});

// Modální okno události + chytré posouvání času
const modal = document.getElementById("eventModal");
const editIdInput = document.getElementById("evEditId");
const deleteFromModalBtn = document.getElementById("deleteFromModalBtn");
const saveAndAddAnotherBtn = document.getElementById("saveAndAddAnotherBtn");
const startDateInput = document.getElementById("evStartDate");
const endDateInput = document.getElementById("evEndDate");
const startTimeInput = document.getElementById("evStart");
const endTimeInput = document.getElementById("evEnd");

let previousDurationMins = 90;

startTimeInput.addEventListener("change", () => {
  const startMins = timeToMinutes(startTimeInput.value);
  const endMins = timeToMinutes(endTimeInput.value);
  const currentSpan = endMins > startMins ? endMins - startMins : previousDurationMins;
  endTimeInput.value = minutesToTime(startMins + currentSpan);
});

endTimeInput.addEventListener("change", () => {
  const startMins = timeToMinutes(startTimeInput.value);
  const endMins = timeToMinutes(endTimeInput.value);
  if (endMins > startMins) {
    previousDurationMins = endMins - startMins;
  }
});

function closeEventModal() {
  modal.classList.add("hidden");
  document.getElementById("eventForm").reset();
  editIdInput.value = "";
}

function resetCreateFields(keepCategoryAndColor = false, chainFromLastTime = false) {
  const prevCat = document.getElementById("evCategory").value;
  const prevColor = selectedColor;
  const selStr = toDateStr(selectedDate);

  document.getElementById("evTitle").value = "";
  document.getElementById("evLocation").value = "";
  startDateInput.value = selStr;
  endDateInput.value = selStr;
  document.getElementById("evRepeat").value = "none";
  document.getElementById("evReminder").value = "15";

  const nextStart = chainFromLastTime && lastAddedEndTime ? lastAddedEndTime : "08:00";
  const nextStartMins = timeToMinutes(nextStart);
  startTimeInput.value = nextStart;
  endTimeInput.value = minutesToTime(nextStartMins + previousDurationMins);

  if (keepCategoryAndColor) {
    document.getElementById("evCategory").value = prevCat;
    setColorSwatch(prevColor);
  } else {
    const cat = activeMode !== "all" ? activeMode : "school";
    document.getElementById("evCategory").value = cat;
    setColorSwatch(CATEGORY_COLORS[cat] || "#6366f1");
  }
}

function openModalForCreate() {
  editIdInput.value = "";
  deleteFromModalBtn.classList.add("hidden");
  saveAndAddAnotherBtn.classList.remove("hidden");
  resetCreateFields(false, false);
  applyTranslations();
  modal.classList.remove("hidden");
}

function openModalForEdit(ev) {
  editIdInput.value = String(ev.id);
  deleteFromModalBtn.classList.remove("hidden");
  saveAndAddAnotherBtn.classList.add("hidden");

  document.getElementById("evTitle").value = ev.title;
  document.getElementById("evCategory").value = ev.category || "school";
  document.getElementById("evRepeat").value = ev.repeat || (ev.recurring ? "weekly" : "none");
  const sDate = ev.startDate || ev.dateStr || toDateStr(selectedDate);
  const eDate = ev.endDate || sDate;
  startDateInput.value = sDate;
  endDateInput.value = eDate;
  startTimeInput.value = ev.start || "08:00";
  endTimeInput.value = ev.end || "09:30";
  previousDurationMins = Math.max(15, timeToMinutes(endTimeInput.value) - timeToMinutes(startTimeInput.value) || 90);
  document.getElementById("evReminder").value = String(ev.reminderMinutes ?? 0);
  document.getElementById("evLocation").value = ev.location || "";
  setColorSwatch(ev.color || "#6366f1");

  applyTranslations();
  modal.classList.remove("hidden");
}

async function saveEventFromForm(keepOpenForNext = false) {
  const titleInput = document.getElementById("evTitle");
  if (!titleInput.value.trim()) {
    titleInput.reportValidity();
    return;
  }

  const reminderMinutes = Number(document.getElementById("evReminder").value || 0);
  if (reminderMinutes > 0 && "Notification" in window && Notification.permission === "default") {
    try {
      await Notification.requestPermission();
    } catch (_) {
      // Ignorovat zamítnutí
    }
  }

  const startVal = startDateInput.value;
  const endVal = endDateInput.value < startVal ? startVal : endDateInput.value;
  const startTimeVal = startTimeInput.value;
  const endTimeVal = endTimeInput.value;
  const existingId = Number(editIdInput.value);

  const span = timeToMinutes(endTimeVal) - timeToMinutes(startTimeVal);
  if (span > 0) previousDurationMins = span;
  lastAddedEndTime = endTimeVal;

  const payload = {
    id: existingId || Date.now(),
    title: titleInput.value.trim(),
    category: document.getElementById("evCategory").value,
    repeat: document.getElementById("evRepeat").value,
    startDate: startVal,
    endDate: endVal,
    start: startTimeVal,
    end: endTimeVal,
    reminderMinutes,
    location: document.getElementById("evLocation").value.trim(),
    color: selectedColor
  };

  if (existingId) {
    events = events.map((item) => (item.id === existingId ? payload : item));
  } else {
    events.push(payload);
  }

  saveEvents();
  renderAll();

  if (keepOpenForNext) {
    resetCreateFields(true, true);
    titleInput.focus();
  } else {
    closeEventModal();
  }
}

document.getElementById("addEventBtn").addEventListener("click", openModalForCreate);
document.getElementById("closeModal").addEventListener("click", closeEventModal);
saveAndAddAnotherBtn.addEventListener("click", () => saveEventFromForm(true));

document.getElementById("eventForm").addEventListener("submit", (e) => {
  e.preventDefault();
  saveEventFromForm(false);
});

deleteFromModalBtn.addEventListener("click", () => {
  const id = Number(editIdInput.value);
  if (!id) return;
  events = events.filter((item) => item.id !== id);
  saveEvents();
  closeEventModal();
  renderAll();
});

startDateInput.addEventListener("change", () => {
  if (endDateInput.value < startDateInput.value) {
    endDateInput.value = startDateInput.value;
  }
});

// Rozbalovací menu nastavení (země, jazyk, velikost, rozložení)
const settingsModal = document.getElementById("settingsModal");
const countrySelect = document.getElementById("countrySelect");
const fontSizeSelect = document.getElementById("fontSizeSelect");
const iconLayoutSelect = document.getElementById("iconLayoutSelect");

function syncSettingsFormFromState() {
  countrySelect.value = currentCountry;
  fontSizeSelect.value = currentFontSize;
  iconLayoutSelect.value = currentIconLayout;
}

function openSettingsModal() {
  const isAlreadyOpen = !settingsModal.classList.contains("hidden");
  if (isAlreadyOpen) {
    localStorage.setItem(COUNTRY_KEY, currentCountry);
    settingsModal.classList.add("hidden");
    return;
  }
  syncSettingsFormFromState();
  applyTranslations();
  settingsModal.classList.remove("hidden");
}

document.getElementById("settingsBtn").addEventListener("click", openSettingsModal);
document.getElementById("closeSettingsModal").addEventListener("click", () => {
  localStorage.setItem(COUNTRY_KEY, currentCountry);
  settingsModal.classList.add("hidden");
});

countrySelect.addEventListener("change", (e) => {
  currentCountry = e.target.value;
  localStorage.setItem(COUNTRY_KEY, currentCountry);
  renderAll();
});

fontSizeSelect.addEventListener("change", (e) => {
  currentFontSize = e.target.value;
  localStorage.setItem(FONT_SIZE_KEY, currentFontSize);
  applyUiPreferences();
});

iconLayoutSelect.addEventListener("change", (e) => {
  currentIconLayout = e.target.value;
  localStorage.setItem(LAYOUT_KEY, currentIconLayout);
  applyUiPreferences();
});

document.getElementById("saveSettingsBtn").addEventListener("click", () => {
  currentCountry = countrySelect.value;
  currentFontSize = fontSizeSelect.value;
  currentIconLayout = iconLayoutSelect.value;
  localStorage.setItem(COUNTRY_KEY, currentCountry);
  localStorage.setItem(FONT_SIZE_KEY, currentFontSize);
  localStorage.setItem(LAYOUT_KEY, currentIconLayout);
  settingsModal.classList.add("hidden");
  renderAll();
});

// Modální okno synchronizace (.ics) a zálohy
const syncModal = document.getElementById("syncModal");
const icsStatus = document.getElementById("icsStatus");

document.getElementById("syncBtn").addEventListener("click", () => {
  icsStatus.textContent = "";
  applyTranslations();
  syncModal.classList.remove("hidden");
});

document.getElementById("closeSyncModal").addEventListener("click", () => {
  syncModal.classList.add("hidden");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeEventModal();
});

syncModal.addEventListener("click", (e) => {
  if (e.target === syncModal) syncModal.classList.add("hidden");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!modal.classList.contains("hidden")) closeEventModal();
    if (!settingsModal.classList.contains("hidden")) {
      localStorage.setItem(COUNTRY_KEY, currentCountry);
      settingsModal.classList.add("hidden");
    }
    if (!syncModal.classList.contains("hidden")) syncModal.classList.add("hidden");
  }
});

document.getElementById("icsFileInput").addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const targetCat = document.getElementById("icsTargetCategory").value;

  try {
    const text = await file.text();
    const parsed = parseIcsContent(text, targetCat);
    if (!parsed.length) {
      icsStatus.textContent = t("icsEmpty");
      return;
    }

    const existingSignatures = new Set(
      events.map((item) => `${item.title.toLowerCase()}|${item.startDate}|${item.start}|${item.category}`)
    );
    const uniqueNew = [];
    let skippedDupes = 0;

    parsed.forEach((item) => {
      const sig = `${item.title.toLowerCase()}|${item.startDate}|${item.start}|${item.category}`;
      if (existingSignatures.has(sig)) {
        skippedDupes += 1;
      } else {
        existingSignatures.add(sig);
        uniqueNew.push(item);
      }
    });

    events = [...events, ...uniqueNew];
    saveEvents();
    renderAll();
    icsStatus.textContent = t("icsImported")(uniqueNew.length, getCategoryLabel(targetCat), skippedDupes);
  } catch (_) {
    icsStatus.textContent = t("icsError");
  } finally {
    e.target.value = "";
  }
});

document.getElementById("exportIcsBtn").addEventListener("click", () => {
  const icsContent = generateIcsFromEvents(events);
  triggerDownload(icsContent, "flowcal.ics", "text/calendar;charset=utf-8");
});

document.getElementById("exportJsonBtn").addEventListener("click", () => {
  triggerDownload(JSON.stringify(events, null, 2), "flowcal-backup.json", "application/json");
});

document.getElementById("importJsonInput").addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (Array.isArray(data)) {
      events = data;
      saveEvents();
      renderAll();
      icsStatus.textContent = t("jsonRestored")(data.length);
    } else {
      icsStatus.textContent = t("jsonInvalid");
    }
  } catch (_) {
    icsStatus.textContent = t("jsonInvalid");
  } finally {
    e.target.value = "";
  }
});

// Registrace Service Workeru
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

renderAll();
if (isFirstVisit) {
  openSettingsModal();
}