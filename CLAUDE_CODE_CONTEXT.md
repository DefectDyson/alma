# Claude Code Context for Zuzi's Website v2

## 🎯 Zweck der Mangle-Datenbank

Die `zuzi_frontend_context.mangle` Datei enthält strukturierte Informationen über:
- **CSS-Klassen** mit ihren Zwecken und Eigenschaften
- **JavaScript-Module** und deren Funktionen
- **Animationen** und Design-Patterns
- **Projekt-Terminologie** und Farben
- **Komponenten-Beziehungen**

## 📖 Wie Claude Code die Datenbank nutzen kann

### 1. CSS-Klassen finden

**Wenn du sagst:** "Ändere die Cursor-Farbe"
**Claude sucht:** `css_class(cursor, _, Props)` 
**Findet:** Die cursor-Klasse in styles.css mit border: 2px solid #d4af37

### 2. JavaScript-Module verstehen

**Wenn du sagst:** "Wo ist die AI-Integration?"
**Claude sucht:** `js_module(ai_integration, _, Props)`
**Findet:** ai-integration.js mit der AlmaAI Klasse

### 3. Animationen identifizieren

**Wenn du sagst:** "Füge eine neue Soul-Animation hinzu"
**Claude sucht:** `animation_pattern(soul_float, Props)`
**Findet:** Soul-Float Animation mit 4s Duration und infinite iteration

### 4. Komponenten-Beziehungen

**Wenn du sagst:** "Was triggert das Word Selection?"
**Claude sucht:** `triggers(fill_gap, Function)`
**Findet:** fill_gap triggert initializeWordSelection

## 🏗️ Projekt-Struktur Übersicht

```
zuzi_website_v2/
├── css/
│   ├── styles.css           # Haupt-Styles
│   ├── ai-response.css      # AI-Response Modal
│   ├── word-selection.css   # Wort-Auswahl Interface
│   ├── soul-animation.css   # Soul-Text Animationen
│   └── option-*.css         # Verschiedene Scroll-Optionen
├── js/
│   ├── main.js              # Kern-Logik & Navigation
│   ├── ai-integration.js    # AlmaAI Klasse
│   ├── soul-animation.js    # Partikel-Animationen
│   ├── reveal-system.js     # Scroll-basierte Reveals
│   └── word-selection.js    # Interaktive Wort-Auswahl
├── images/                  # Bilder & Assets
├── index.html               # Hauptseite
└── api-proxy.js            # Express API Proxy

```

## 🎨 Design-System

### Farben
- **Primary Gold:** #d4af37 (Luxury Akzent)
- **Background:** #0a0a0a (Cinematic Black)
- **Text:** #f4e8dc (Warm White)
- **Accent Red:** #FF0000 (Alert/Logo)

### Typography
- **Headlines:** clamp(3rem, 8vw, 7rem)
- **Subheadlines:** clamp(1.5rem, 3vw, 2.5rem)
- **Body:** 1.1rem
- **Small:** 0.9rem

### Animationen
- **soul_float:** 4s ease-in-out infinite
- **swarm_movement:** JavaScript-basierte Partikel
- **fade_transition:** 0.5s cubic-bezier
- **glow_pulse:** 2s infinite für Buttons

## 🔧 Wichtige Komponenten

### 1. Custom Cursor
- **Klasse:** `.cursor`
- **Features:** Gold border, mix-blend-mode: difference
- **Hover:** Skaliert auf 1.5x mit Glow

### 2. Age Gate
- **Klasse:** `.age-gate`
- **Z-Index:** 10000 (höchste Ebene)
- **Buttons:** `.age-btn-yes`, `.age-btn-no`

### 3. Soul Animation System
- **Container:** `.soul-container`
- **Headline:** `.soul-headline`
- **Swarm:** `.soul-text-swarm`
- **Canvas-basiert mit Partikeln**

### 4. AI Response System
- **Trigger:** `.alma-response-btn`
- **Modal:** `.alma-response-popup`
- **API:** `/api/ai/generate`

### 5. Word Selection
- **Gaps:** `.fill-gap`
- **Overlay:** `.word-selection-overlay`
- **Interaktiv mit Wort-Optionen**

## 🚀 Häufige Aufgaben

### CSS ändern
1. Finde Klasse in Mangle: `css_class(KlassenName, _, Props)`
2. Lokalisiere Datei aus Props
3. Editiere entsprechende CSS-Datei

### JavaScript erweitern
1. Finde Modul: `js_module(ModulName, _, Props)`
2. Checke Abhängigkeiten: `depends_on(X, ModulName)`
3. Erweitere oder modifiziere JS-Datei

### Neue Animation
1. Checke existierende: `animation_pattern(Name, Props)`
2. Füge neue Pattern in entsprechende CSS hinzu
3. Triggere via JavaScript wenn nötig

## 📝 Beispiel-Anfragen und Lösungen

**"Mache den Cursor größer"**
→ styles.css → `.cursor` → width/height von 40px erhöhen

**"Ändere die Gold-Farbe überall"**
→ Suche #d4af37 in allen CSS-Dateien → Ersetze konsistent

**"Füge neue Soul-Animation hinzu"**
→ soul-animation.js → Erweitere SoulAnimation Klasse

**"Verstärke den Glow-Effekt"**
→ Suche `glow` in CSS → Erhöhe box-shadow Werte

**"Wo wird die Navigation initialisiert?"**
→ main.js → `initializeNavigation()` Funktion

## 🔍 Debugging-Hilfen

### Console Commands
```javascript
// Check if AI is loaded
console.log(almaAI);

// Test animation system
document.querySelector('.soul-container');

// Check word gaps
document.querySelectorAll('.fill-gap');
```

### Performance
- Animationen: Max 100 Partikel
- FPS Target: 60
- Lazy Loading für Bilder aktiv

## 🎯 Best Practices

1. **Immer in Mangle nachschauen** bevor Änderungen
2. **Konsistenz bewahren** bei Farben und Spacing
3. **Mobile-First** nicht vergessen
4. **Animationen respektieren** prefers-reduced-motion
5. **Z-Index Hierarchie** beachten (cursor: 10001, age-gate: 10000)

---

Diese Datei hilft Claude Code, schnell den richtigen Kontext zu finden und effizient Änderungen vorzunehmen!