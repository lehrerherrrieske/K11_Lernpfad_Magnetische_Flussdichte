// js/tasks.js

const courseConfig = {
    finalSuccessIcon: "🏆",
    finalSuccessTitle: "Herzlichen Glückwunsch!",
    finalSuccessText: "Du hast alle Stationen zum Thema <strong>Lorentzkraft</strong> erfolgreich gemeistert und die Berechnungen wie ein echter Profi durchgeführt.",
    resetButtonText: "Lernpfad neu starten"
};

const tasksConfig = {
    1: {
        title: 'Station 1: Der "Festival-Bass"',
        image: '../images/step01_pic01.jpg', // Passe den Pfad ggf. an dein Bild an
        description: 'Ein moderner Hochleistungs-Subwoofer für ein Open-Air-Festival muss enorme Luftmassen bewegen, um einen spürbaren Bass zu erzeugen. Das Herzstück ist der Linearantrieb: Eine Schwingspule, die in einem starken permanenten Magnetfeld sitzt.',
        list: [
            'Magnetische Flussdichte: $\\vec{B}=1,2~T$',
            'Durchmesser der Schwingspule: $d=10$ cm',
            'Windungen eines Kupferdrahtes: $N=100$',
            'Stromstärke beim Bassschlag: $I=15$ A'
        ],
        hints: [
            { text: '<strong>Tipp 1:</strong> Wandle den Durchmesser in Meter um ($0,1~m$). Die effektive Länge berechnet sich aus $s = N \\cdot Umfang$. Der Umfang ist $\\pi \\cdot d$.', delay: 0 },
            { text: '<strong>Tipp 2:</strong> Nutze die Formel für die Lorentzkraft: $F = B \\cdot I \\cdot s$.', delay: 180 },
            { text: '<strong>Tipp 3:</strong> Um die Kraft mit einer Gewichtskraft zu vergleichen, nutze $F_G = m \\cdot g$ (mit Ortsfaktor $g \\approx 9,81~m/s^2$).', delay: 180 }
        ],
        questions: [
            { 
                id: 'q1', label: 'a) Berechne die "effektive Leiterlänge" s, die sich im Magnetfeld befindet:', 
                type: 'number', step: '0.1', unit: 'm', 
                validation: { type: 'range', min: 31.0, max: 32.0 } 
            },
            { 
                id: 'q2', label: 'b) Bestimme die Kraft $\\vec{F}$ in Newton, die auf die Membran wirkt:', 
                type: 'number', step: '1', unit: 'N', 
                validation: { type: 'range', min: 560, max: 570 } 
            },
            { 
                id: 'q3', label: 'c) Vergleiche diese Kraft mit der Gewichtskraft eines Haushaltsgegenstandes. Welcher Masse entspricht dieser Antrieb ca.?', 
                type: 'number', step: '1', unit: 'kg', 
                validation: { type: 'range', min: 56, max: 59 } 
            }
        ],
        successMessage: 'Hervorragend! Die Spule erzeugt eine Kraft von ca. 565 N, was der Gewichtskraft von fast 60 kg entspricht. Der nächste Schritt wird geladen...',
        errorMessage: 'Da stimmt etwas noch nicht ganz. Überprüfe deine Rechnungen und Einheiten (z.B. cm in m umgewandelt?).'
    },
    2: {
        title: 'Station 2: Der NASA-Railgun-Launcher',
        image: '../images/step02_pic01.jpg',
        description: 'Um kleine Satelliten (CubeSats) extrem kostengünstig ins All zu befördern, forschen Wissenschaftler an elektromagnetischen Katapulten. Dabei wird ein Schlitten auf Schienen durch Magnetkraft beschleunigt. Ein Test-Schlitten liegt quer auf zwei parallelen Schienen, unter denen ein homogenes Magnetfeld senkrecht nach oben gerichtet ist.',
        list: [
            'Abstand der Schienen: $l=0,5$ m',
            'Benötigte Kraft zur Beschleunigung: $\\vec{F}=5.000$ N',
            'Stromstärke durch den Schlitten: $I=2.000$ A'
        ],
        hints: [
            { text: '<strong>Tipp 1:</strong> Stelle die Lorentzkraft-Formel $F = B \\cdot I \\cdot l$ nach der magnetischen Flussdichte $B$ um.', delay: 0 },
            { text: '<strong>Tipp 2:</strong> Setze die Werte ein: $B = \\frac{F}{I \\cdot l}$.', delay: 180 },
            { text: '<strong>Tipp 3:</strong> Vergleiche dein berechnetes $B$ mit den $3~T$ des MRTs.', delay: 180 }
        ],
        questions: [
            { 
                id: 'q1', label: 'a) Berechne die benötigte magnetische Flussdichte $\\vec{B}$:', 
                type: 'number', step: '0.1', unit: 'T', 
                validation: { type: 'exact', value: 5 } 
            },
            { 
                id: 'q2', label: 'b) Wäre das Magnetfeld eines MRTs ($\\vec{B}=3~T$) theoretisch stark genug für diesen Start?', 
                type: 'single-choice', 
                options: ['Ja', 'Nein'], 
                validation: { type: 'exact', value: 'Nein' } 
            }
        ],
        successMessage: 'Exzellent! Man benötigt mindestens 5 Tesla. Ein MRT mit 3 Tesla würde hier nicht ausreichen. Der nächste Schritt wird geladen...',
        errorMessage: 'Überprüfe deine Umstellung der Formel.'
    },
    3: {
        title: 'Station 3: "Kann das Stromnetz fliegen?"',
        image: '../images/step03_pic01.jpg',
        description: 'Hochspannungsleitungen transportieren enorme Ströme quer durch das Land. Da sie sich im Erdmagnetfeld befinden, wirkt auf sie ständig eine Lorentzkraft.',
        list: [
            'Horizontale Komponente des Erdmagnetfelds in Sachsen: $\\vec{B}_{Erde}\\approx20\\mu T$',
            'Leitungsverlauf und Stromrichtung: West nach Ost',
            'Stromstärke: $I=2.000$ A',
            'Betrachteter Kabelabschnitt: $500$ m',
            'Gewicht dieses Abschnitts (Aluminium-Stahl-Kabel): ca. $1.000$ kg'
        ],
        hints: [
            { text: '<strong>Tipp 1:</strong> Wandle $\\mu T$ (Mikrotesla) in Tesla um: $20\\mu T = 20 \\cdot 10^{-6} T$. Rechne dann $F = B \\cdot I \\cdot l$.', delay: 0 },
            { text: '<strong>Tipp 2:</strong> Nutze die Drei-Finger-Regel der rechten Hand: Daumen in Stromrichtung (Ost), Zeigefinger in Magnetfeldrichtung (Nord). Wohin zeigt der Mittelfinger?', delay: 180 },
            { text: '<strong>Tipp 3:</strong> Um die Kraft einschätzen zu können, berechne die Gewichtskraft des Kabels: $F_G = 1.000~kg \\cdot 9,81~m/s^2 = 9.810~N$.', delay: 180 }
        ],
        questions: [
            { 
                id: 'q1', label: 'a) Berechne die Lorentzkraft $\\vec{F}_{Lor}$, die auf den 500m langen Abschnitt wirkt:', 
                type: 'number', step: '1', unit: 'N', 
                validation: { type: 'exact', value: 20 } 
            },
            { 
                id: 'q2', label: 'b) Bestimme die Richtung der Kraft (Strom fließt von West nach Ost):', 
                type: 'single-choice', 
                options: ['Nach oben (vom Boden weg)', 'Nach unten (zum Boden hin)'], 
                validation: { type: 'exact', value: 'Nach oben (vom Boden weg)' } 
            },
            { 
                id: 'q3', label: 'c) Muss das Erdmagnetfeld beim Bau von Strommasten als statische Last berücksichtigt werden? (Vergleiche mit 1.000kg Gewicht)', 
                type: 'single-choice', 
                options: ['Ja, die Kraft ist enorm.', 'Nein, die Kraft ist vernachlässigbar.'], 
                validation: { type: 'exact', value: 'Nein, die Kraft ist vernachlässigbar.' } 
            }
        ],
        successMessage: 'Perfekt gelöst! Eine Hubkraft von 20 N ist im Vergleich zur Gewichtskraft des Kabels (fast 10.000 N) verschwindend gering. Du hast den Lernpfad erfolgreich abgeschlossen!',
        errorMessage: 'Fast! Hast du die Mikrotesla ($10^{-6}$) richtig im Taschenrechner eingegeben?'
    }
};
