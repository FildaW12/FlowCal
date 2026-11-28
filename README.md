# FlowCal

**FlowCal** is a lightweight, clutter-free calendar and schedule web app designed for fast daily planning across school, work, and personal time. Built with a focus on clean UI, dark mode by default, and offline readiness via a Service Worker.

## Key Features

- **Calendar Modes (`All`, `School`, `Work`, `Free`)**: Filter your schedule by context or view everything together on one timeline.
- **Month & Week Views**: Switch between month and week layouts, navigate periods easily, and jump straight back to today.
- **Holidays & Namedays**: Built-in holiday calendars across multiple countries (`CZ`, `SK`, `GB`, `US`, `DE`, `ES`, `FR`) along with Czech and English namedays displayed on their own sub-row without shifting header controls.
- **Event Creation & Smart Time Shifting**: Add single-day, multi-day, or repeating events with custom colors, locations, and advance reminders.
- **`.ics` & JSON Backup**: Import `.ics` schedules or calendars into a chosen mode, export events to `flowcal.ics`, and save or restore JSON backups.
- **Appearance & Layout Options**: Toggle between dark and light themes, adjust UI scale, reverse icon order, and open settings as a compact top drawer.
- **Offline Support**: Caches core app assets with a Service Worker (`sw.js`) for reliable access.

## Tech Stack

- **HTML5** (`index.html`)
- **CSS3** (`style.css`) with CSS variables, light/dark themes, and responsive mobile-first shell layout
- **Vanilla JavaScript** (`app.js`) with `localStorage` persistence and `.ics` parsing/generation
- **Web App Manifest & Service Worker** (`manifest.json`, `sw.js`)

## Getting Started

1. Clone or download the repository:
   ```bash
   git clone [https://github.com/your-username/flowcal.git](https://github.com/your-username/flowcal.git)
   cd flowcal
