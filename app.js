const STORAGE_KEY = "flowcal_events_v2";
const THEME_KEY = "flowcal_theme";

const ICONS = {
  sun: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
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

// Celoroční české jmeniny (MM-DD)
const NAMEDAYS = {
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

const STATE_HOLIDAYS = {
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
};

const MODE_INFO = {
  all: { label: "Zobrazeno: Všechny kalendáře", color: "#6366f1" },
  school: { label: "Režim: Školní rozvrh", color: "#06b6d4" },
  work: { label: "Režim: Pracovní kalendář", color: "#f59e0b" },
  free: { label: "Režim: Volný čas & koníčky", color: "#10b981" }
};

const CATEGORY_META = {
  school: { label: "Škola", icon: ICONS.school, defaultColor: "#06b6d4" },
  work: { label: "Práce", icon: ICONS.work, defaultColor: "#f59e0b" },
  free: { label: "Volno", icon: ICONS.free, defaultColor: "#10b981" }
};

const REPEAT_LABELS = {
  none: null,
  daily: "Každý den",
  weekly: "Každý týden",
  monthly: "Každý měsíc",
  yearly: "Každý rok"
};

const REMINDER_LABELS = {
  0: null,
  5: "5 min předem",
  15: "15 min předem",
  30: "30 min předem",
  60: "1 hod předem",
  1440: "1 den předem"
};

const WEEKDAY_LABELS = ["Po", "Út", "St", "Čt", "Pá", "So", "Ne"];
const MONTH_NAMES = [
  "Leden", "Únor", "Březen", "Duben", "Květen", "Červen",
  "Červenec", "Srpen", "Září", "Říjen", "Listopad", "Prosinec"
];

let selectedDate = new Date();
let anchorDate = new Date();
let isMonthView = true;
let activeMode = "all";
let selectedColor = "#6366f1";
const notifiedKeys = new Set();

document.querySelectorAll(".mode-icon").forEach((el) => {
  const key = el.dataset.icon;
  if (ICONS[key]) el.innerHTML = ICONS[key];
});
document.getElementById("syncBtn").innerHTML = ICONS.sync;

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

const initialTodayStr = toDateStr(new Date());

let events = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") || [
  {
    id: 1,
    title: "Matematika — přednáška",
    category: "school",
    repeat: "weekly",
    startDate: initialTodayStr,
    endDate: initialTodayStr,
    start: "08:00",
    end: "09:30",
    reminderMinutes: 15,
    location: "Učebna A2",
    color: "#06b6d4"
  },
  {
    id: 2,
    title: "Týmový sprint",
    category: "work",
    repeat: "none",
    startDate: initialTodayStr,
    endDate: initialTodayStr,
    start: "14:00",
    end: "15:30",
    reminderMinutes: 30,
    location: "Online / Hovor",
    color: "#f59e0b"
  },
  {
    id: 3,
    title: "Posilovna",
    category: "free",
    repeat: "none",
    startDate: initialTodayStr,
    endDate: initialTodayStr,
    start: "17:30",
    end: "19:00",
    reminderMinutes: 15,
    location: "Form Factory",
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
  const [sh, sm] = ev.start.split(":").map(Number);
  const [eh, em] = ev.end.split(":").map(Number);
  const startMins = sh * 60 + sm;
  const endMins = eh * 60 + em;

  return {
    isLive: currentMins >= startMins && currentMins < endMins,
    isPast: currentMins >= endMins
  };
}

function renderHeader() {
  const headingDate = isMonthView ? anchorDate : selectedDate;
  document.getElementById("monthTitle").textContent =
    `${MONTH_NAMES[headingDate.getMonth()]} ${headingDate.getFullYear()}`;

  const md = toMonthDay(selectedDate);
  const stateHoliday = STATE_HOLIDAYS[md];
  const nameday = NAMEDAYS[md];

  const pill = document.getElementById("holidayInfo");
  if (stateHoliday) {
    pill.innerHTML = `${ICONS.gift} <span>Státní svátek: ${stateHoliday}</span>`;
  } else if (nameday) {
    pill.innerHTML = `${ICONS.gift} <span>Svátek má: ${nameday}</span>`;
  } else {
    pill.innerHTML = `<span>${selectedDate.getDate()}. ${selectedDate.getMonth() + 1}. ${selectedDate.getFullYear()}</span>`;
  }

  const toggleBtn = document.getElementById("viewToggleBtn");
  const toggleLabel = document.getElementById("viewToggleLabel");
  if (isMonthView) {
    toggleLabel.textContent = "Měsíc";
    toggleBtn.classList.remove("collapsed");
  } else {
    toggleLabel.textContent = "Týden";
    toggleBtn.classList.add("collapsed");
  }
}

function renderCalendarGrid() {
  const section = document.getElementById("calendarGridSection");
  section.classList.toggle("week-mode", !isMonthView);

  const todayStr = toDateStr(new Date());
  const selectedStr = toDateStr(selectedDate);
  const cells = buildCalendarDays();

  const headersHtml = WEEKDAY_LABELS.map((d, idx) => {
    const isWeekend = idx >= 5;
    return `<div class="weekday-label ${isWeekend ? "weekend" : ""}">${d}</div>`;
  }).join("");

  const cellsHtml = cells
    .map(({ date, outsideMonth }) => {
      const dStr = toDateStr(date);
      const dayEvents = getEventsForDate(date);
      const squaresHtml = dayEvents
        .slice(0, 6)
        .map((ev) => `<span class="event-square" style="background:${ev.color}"></span>`)
        .join("");

      const dow = date.getDay();
      const classes = ["day-cell"];
      if (dow === 0 || dow === 6) classes.push("weekend");
      if (outsideMonth) classes.push("outside-month");
      if (dStr === todayStr) classes.push("today");
      if (dStr === selectedStr) classes.push("selected");

      return `
        <button type="button" class="${classes.join(" ")}" data-date="${dStr}">
          <span class="day-num">${date.getDate()}</span>
          <span class="day-squares">${squaresHtml}</span>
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
    timeline.innerHTML = `
      <div class="empty-state">
        Pro vybraný den tu zatím nic není.<br/>
        Klepni na <strong>+</strong> vpravo dole a přidej událost nebo nahraj rozvrh.
      </div>
    `;
    return;
  }

  timeline.innerHTML = list
    .map((ev) => {
      const cat = CATEGORY_META[ev.category] || { label: ev.category, icon: "" };
      const repeatText = REPEAT_LABELS[ev.repeat || "none"];
      const reminderText = REMINDER_LABELS[Number(ev.reminderMinutes || 0)];
      const startStr = ev.startDate || ev.dateStr;
      const endStr = ev.endDate || startStr;
      const isMultiDay = startStr !== endStr;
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
              ${status.isLive ? `<span class="live-pill">Probíhá</span>` : ""}
              ${isMultiDay ? `<span class="badge">${formatShortDate(startStr)} – ${formatShortDate(endStr)}</span>` : ""}
            </div>
            <div class="event-title">${escapeHtml(ev.title)}</div>
            <div class="event-meta">
              <span class="badge">${cat.icon}<span>${cat.label}</span></span>
              ${repeatText ? `<span class="meta-tag">${ICONS.repeat}<span>${repeatText}</span></span>` : ""}
              ${reminderText ? `<span class="meta-tag">${ICONS.bell}<span>${reminderText}</span></span>` : ""}
              ${ev.location ? `<span class="meta-tag">${ICONS.pin}<span>${escapeHtml(ev.location)}</span></span>` : ""}
            </div>
          </div>
          <button class="delete-ev" data-id="${ev.id}" title="Smazat" aria-label="Smazat">${ICONS.trash}</button>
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
  const info = MODE_INFO[activeMode];
  document.getElementById("modeLabel").textContent = info.label;
  document.getElementById("modeDot").style.background = info.color;
}

function renderAll() {
  renderHeader();
  renderCalendarGrid();
  renderModeBanner();
  renderTimeline();
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({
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
  const defaultColor = CATEGORY_META[category]?.defaultColor || "#06b6d4";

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
    "PRODID:-//FlowCal//Schedule//CS",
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

      const text = `Připomínka: ${ev.title} v ${ev.start} (${REMINDER_LABELS[minsBefore]})`;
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

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(THEME_KEY, next);
  themeToggle.innerHTML = next === "dark" ? ICONS.sun : ICONS.moon;
  renderTimeline();
});

// Modální okno události
const modal = document.getElementById("eventModal");
const modalTitle = document.getElementById("modalTitle");
const editIdInput = document.getElementById("evEditId");
const deleteFromModalBtn = document.getElementById("deleteFromModalBtn");
const saveAndAddAnotherBtn = document.getElementById("saveAndAddAnotherBtn");
const submitEventBtn = document.getElementById("submitEventBtn");
const startDateInput = document.getElementById("evStartDate");
const endDateInput = document.getElementById("evEndDate");

function setColorSwatch(color) {
  selectedColor = color || "#6366f1";
  document.querySelectorAll(".color-swatch").forEach((s) => {
    s.classList.toggle("selected", s.dataset.color === selectedColor);
  });
}

function closeEventModal() {
  modal.classList.add("hidden");
  document.getElementById("eventForm").reset();
  editIdInput.value = "";
}

function resetCreateFields(keepCategoryAndColor = false) {
  const prevCat = document.getElementById("evCategory").value;
  const prevColor = selectedColor;
  const selStr = toDateStr(selectedDate);

  document.getElementById("evTitle").value = "";
  document.getElementById("evLocation").value = "";
  startDateInput.value = selStr;
  endDateInput.value = selStr;
  document.getElementById("evRepeat").value = "none";
  document.getElementById("evReminder").value = "15";

  if (keepCategoryAndColor) {
    document.getElementById("evCategory").value = prevCat;
    setColorSwatch(prevColor);
  } else {
    const cat = activeMode !== "all" ? activeMode : "school";
    document.getElementById("evCategory").value = cat;
    setColorSwatch(CATEGORY_META[cat]?.defaultColor || "#6366f1");
  }
}

function openModalForCreate() {
  editIdInput.value = "";
  modalTitle.textContent = "Nová událost / plán";
  submitEventBtn.textContent = "Uložit";
  deleteFromModalBtn.classList.add("hidden");
  saveAndAddAnotherBtn.classList.remove("hidden");
  document.getElementById("evStart").value = "08:00";
  document.getElementById("evEnd").value = "09:30";
  resetCreateFields(false);
  modal.classList.remove("hidden");
}

function openModalForEdit(ev) {
  editIdInput.value = String(ev.id);
  modalTitle.textContent = "Upravit událost";
  submitEventBtn.textContent = "Uložit změny";
  deleteFromModalBtn.classList.remove("hidden");
  saveAndAddAnotherBtn.classList.add("hidden");

  document.getElementById("evTitle").value = ev.title;
  document.getElementById("evCategory").value = ev.category || "school";
  document.getElementById("evRepeat").value = ev.repeat || (ev.recurring ? "weekly" : "none");
  const sDate = ev.startDate || ev.dateStr || toDateStr(selectedDate);
  const eDate = ev.endDate || sDate;
  startDateInput.value = sDate;
  endDateInput.value = eDate;
  document.getElementById("evStart").value = ev.start || "08:00";
  document.getElementById("evEnd").value = ev.end || "09:30";
  document.getElementById("evReminder").value = String(ev.reminderMinutes ?? 0);
  document.getElementById("evLocation").value = ev.location || "";
  setColorSwatch(ev.color || "#6366f1");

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
  const existingId = Number(editIdInput.value);

  const payload = {
    id: existingId || Date.now(),
    title: titleInput.value.trim(),
    category: document.getElementById("evCategory").value,
    repeat: document.getElementById("evRepeat").value,
    startDate: startVal,
    endDate: endVal,
    start: document.getElementById("evStart").value,
    end: document.getElementById("evEnd").value,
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
    resetCreateFields(true);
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

document.querySelectorAll(".color-swatch").forEach((swatch) => {
  swatch.addEventListener("click", () => {
    setColorSwatch(swatch.dataset.color);
  });
});

// Modální okno synchronizace (.ics) a zálohy
const syncModal = document.getElementById("syncModal");
const icsStatus = document.getElementById("icsStatus");

document.getElementById("syncBtn").addEventListener("click", () => {
  icsStatus.textContent = "";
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
      icsStatus.textContent = "V souboru nebyly nalezeny žádné události.";
      return;
    }
    events = [...events, ...parsed];
    saveEvents();
    renderAll();
    icsStatus.textContent = `Načteno ${parsed.length} událostí do režimu ${CATEGORY_META[targetCat].label}.`;
  } catch (_) {
    icsStatus.textContent = "Soubor se nepodařilo přečíst.";
  } finally {
    e.target.value = "";
  }
});

document.getElementById("exportIcsBtn").addEventListener("click", () => {
  const icsContent = generateIcsFromEvents(events);
  triggerDownload(icsContent, "flowcal.ics", "text/calendar;charset=utf-8");
});

document.getElementById("exportJsonBtn").addEventListener("click", () => {
  triggerDownload(JSON.stringify(events, null, 2), "flowcal-zaloha.json", "application/json");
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
      icsStatus.textContent = `Obnoveno ${data.length} událostí ze zálohy.`;
    }
  } catch (_) {
    icsStatus.textContent = "Neplatný formát JSON zálohy.";
  } finally {
    e.target.value = "";
  }
});

// Registrace Service Workeru pro offline běh PWA
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

renderAll();