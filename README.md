
# E-Learning Lernpfad Template (Headless Architecture)

Dieses Projekt ist ein modulares, skalierbares und interaktives E-Learning-Template. Es nutzt einen "Headless"-Ansatz: Das Design (HTML/CSS) und die Logik sind vollständig vom eigentlichen Inhalt (Texte, Fragen, Bilder) getrennt. 

**Das Wichtigste zuerst:** Um einen neuen Kurs zu erstellen oder Aufgaben in beliebiger Anzahl hinzuzufügen, musst du **keinen einzigen Zeile HTML- oder CSS-Code anfassen**. Alles wird zentral über eine einzige Konfigurationsdatei gesteuert.

## Ordnerstruktur des Gems

Wenn du das Projekt als Gem/Template verpackst, sieht die Struktur so aus:

```text
lernpfad-projekt/
│
├── index.html               # Die Master-Seite (Menü, Fortschritt, Theme-Switch)
├── css/
│   └── main.css             # Zentrales Styling (Hell/Dunkel-Modus)
├── js/
│   ├── pathLogic.js         # Steuert iFrame-Wechsel, Menü-Generierung & LocalStorage
│   └── tasks.js             # ⚠️ DIE EINZIGE DATEI, DIE DU BEARBEITEN MUSST (Inhalte)
├── images/                  # Hier legst du alle Bilder für die Aufgaben ab
│   ├── step01_pic01.jpg
│   └── ...
└── steps/
    ├── task-template.html   # Das "dumme" Template, das sich die Daten aus tasks.js zieht
    └── success.html         # Der finale Abschlussbildschirm (mit Konfetti)
```

---

## Wie funktioniert das System? (Das Kernkonzept)

1. **Die Master-Seite (`index.html`):** Sie baut das Grundgerüst auf. Beim Laden schaut sie in die Datei `tasks.js` und generiert automatisch für jede gefundene Aufgabe einen Knotenpunkt (gepunktete Linie) in der linken Sidebar.
2. **Der iFrame (Das Sichtfenster):** Rechts lädt die Master-Seite die Datei `task-template.html` in einen iFrame und hängt die aktuelle Aufgabennummer als Parameter an (z. B. `?step=1`).
3. **Der Template-Zauber (`task-template.html`):** Diese Datei ist komplett leer, wenn man sie ansieht. Sie liest per JavaScript den Parameter aus der URL, sucht sich den passenden Datenblock aus der `tasks.js` und baut die komplette Aufgabenseite inklusive Bilder, Formeln (LaTeX), Tipps und Eingabefeldern in Millisekunden auf.
4. **State-Management:** Wenn eine Aufgabe richtig gelöst wird, sendet das Template ein Signal an die Master-Seite. Diese schaltet die nächste Aufgabe frei, speichert den Fortschritt im Cache des Browsers (`localStorage`) und lädt den nächsten Schritt.

---

## Anleitung: Wie man unendlich viele Aufgaben hinzufügt

Um einen neuen Kurs zu bauen oder eine Aufgabe hinzuzufügen, gehst du wie folgt vor:

### Schritt 1: Bilder ablegen
Speichere alle benötigten Bilder im Ordner `images/`.

### Schritt 2: Die Datei `js/tasks.js` bearbeiten
Öffne die `tasks.js`. Sie besteht aus zwei Teilen:

1. **`courseConfig`**: Hier stellst du globale Dinge ein (Titel des Abschlussbildschirms, Konfetti-Texte).
2. **`tasksConfig`**: Ein Objekt, in dem jede Zahl (`1: {...}`, `2: {...}`) für eine Station im Lernpfad steht.

Um eine **neue (4.) Aufgabe** hinzuzufügen, kopierst du einfach einen Block und hängst ihn unten an:

```javascript
const tasksConfig = {
    // ... bisherige Aufgaben 1 bis 3 ...

    4: {
        title: 'Station 4: Dein neuer Titel',
        image: '../images/dein_bild.jpg', // Optional
        description: 'Eine kurze Beschreibungstext für die Aufgabe.',
        list: [
            'Wichtiger Fakt 1',
            'Wichtiger Fakt 2 mit Formel: $E = m \\cdot c^2$' // Formeln in $...$
        ],
        // Tipps mit Zeitsteuerung (delay in Sekunden, 0 = sofort)
        hints: [
            { text: 'Erster Tipp sofort.', delay: 0 },
            { text: 'Zweiter Tipp nach 2 Minuten.', delay: 120 }
        ],
        questions: [
            // Hier definierst du die Fragen (siehe Fragetypen unten)
        ],
        successMessage: 'Super gemacht! Weiter gehts.',
        errorMessage: 'Das ist leider falsch, versuche es nochmal.'
    }
};
```
*Sobald du diesen Block gespeichert hast, erscheint "Station 4" automatisch im Menü der Webseite und die Erfolgseite kommt erst, wenn Station 4 gelöst wurde!*

---

## Unterstützte Fragetypen

Du kannst in der `tasks.js` (im Array `questions`) beliebig viele Fragen pro Aufgabe definieren. Das System unterstützt derzeit 4 Typen:

**1. Zahlen-Eingabe (mit Toleranzbereich oder exakt)**
```javascript
{ 
    id: 'q1', 
    label: 'Wie lang ist das Kabel?', 
    type: 'number', step: '0.1', unit: 'm', // unit generiert ein Kürzel hinter dem Feld
    validation: { type: 'range', min: 31.0, max: 32.0 } // oder { type: 'exact', value: 5 }
}
```

**2. Text-Eingabe (Case-insensitive)**
```javascript
{ 
    id: 'q2', 
    label: 'Wie heißt die Kraft?', 
    type: 'text', 
    validation: { type: 'text', value: 'Lorentzkraft' } // Akzeptiert auch "lorentzkraft" oder " LORENTZKRAFT "
}
```

**3. Single-Choice (Radio-Buttons)**
```javascript
{ 
    id: 'q3', 
    label: 'Reicht das Magnetfeld aus?', 
    type: 'single-choice', 
    options: ['Ja', 'Nein', 'Vielleicht'], 
    validation: { type: 'exact', value: 'Nein' } 
}
```

**4. Multiple-Choice (Checkboxen)**
```javascript
{ 
    id: 'q4', 
    label: 'Welche Faktoren beeinflussen die Kraft? (Mehrere möglich)', 
    type: 'multiple-choice', 
    options: ['Strom (I)', 'Farbe des Kabels', 'Länge (l)'], 
    validation: { type: 'array', value: ['Strom (I)', 'Länge (l)'] } // Alle in der Liste müssen exakt angekreuzt sein
}
```

---

## Zusammenfassung der Premium-Features

Dieses "Gem" bringt Out-of-the-Box folgende Funktionen mit, ohne dass du dafür programmieren musst:

*   **Vollautomatisches Routing:** Die Sidebar, das State-Management und der Fortschrittsbalken aktualisieren sich selbstständig anhand der Anzahl der Einträge in der `tasks.js`.
*   **Fortschrittsspeicherung:** Dank `localStorage` können Schüler den Browser schließen und am nächsten Tag exakt bei der Aufgabe weitermachen, bei der sie aufgehört haben.
*   **Scaffolding-Timer (Verzögerte Hilfen):** Tipps können eine `delay`-Zeit bekommen. Sie werden wie eine Warteschlange abgebaut. Der Schüler sieht einen Live-Countdown (z. B. "Tipp 2 wird in 03:00 freigeschaltet").
*   **Wissenschaftliche Formeln:** Volle Integration von MathJax. Du schreibst einfach LaTeX-Code in deine `tasks.js` (in `$` Zeichen eingefasst), und das System rendert daraus perfekte mathematische Formeln. *(Achtung: Backslashes in JS-Strings verdoppeln, z.B. `\\pi` statt `\pi`).*
*   **Dark Mode Synchronisation:** Ein zentraler Schalter auf der Master-Seite schaltet über CSS-Variablen das gesamte System (inklusive des Inhalts im iFrame) nahtlos in einen augenschonenden Dunkelmodus um.
*   **Gamification:** Ein dynamischer Konfetti-Regen beim Erreichen der dynamisch generierten `success.html`.