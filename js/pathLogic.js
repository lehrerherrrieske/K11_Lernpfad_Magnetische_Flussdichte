document.addEventListener("DOMContentLoaded", () => {
    // --- NEU: Sidebar dynamisch generieren ---
    generateSidebar();

    let currentUnlockedStep = parseInt(localStorage.getItem('unlockedStep')) || 1;
    let currentlyViewedStep = currentUnlockedStep;

    updatePathUI(currentUnlockedStep, currentlyViewedStep);
    loadStep(currentlyViewedStep);

    // Klick-Events für die dynamisch erstellten Knotenpunkte
    attachNodeListeners();

    // --- Theme Management ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';

    if (currentTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeToggleBtn.innerText = '☀️ Light Mode';
    }

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        let newTheme = 'light';
        if (document.body.classList.contains('dark-theme')) {
            newTheme = 'dark';
            themeToggleBtn.innerText = '☀️ Light Mode';
        } else {
            themeToggleBtn.innerText = '🌙 Dark Mode';
        }
        localStorage.setItem('theme', newTheme);
        const iframe = document.getElementById('task-frame');
        if (iframe.contentWindow) iframe.contentWindow.postMessage({ action: "theme_changed", theme: newTheme }, "*");
    });

    const iframe = document.getElementById('task-frame');
    iframe.addEventListener('load', () => {
        const activeTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
        iframe.contentWindow.postMessage({ action: "theme_changed", theme: activeTheme }, "*");
    });

    // --- State Management ---
    window.addEventListener("message", (event) => {
        if (event.data && event.data.action === "task_completed") {
            const completedStep = parseInt(event.data.step);
            const nextStep = completedStep + 1;

            if (nextStep > currentUnlockedStep) {
                currentUnlockedStep = nextStep;
                localStorage.setItem('unlockedStep', currentUnlockedStep);
            }
            
            currentlyViewedStep = nextStep;
            updatePathUI(currentUnlockedStep, currentlyViewedStep);
            loadStep(currentlyViewedStep);
        }
    });

    // Helper: Aktualisiert den aktuell angesehenen Schritt nach Klick im Menü
    function updateViewedStep(step) {
        currentlyViewedStep = step;
    }

    // --- NEUE FUNKTIONEN FÜR DYNAMISCHE SIDEBAR ---

    function generateSidebar() {
        const container = document.getElementById('path-container');
        container.innerHTML = ''; // Leert den Container zur Sicherheit

        // Iteriert über alle Aufgaben, die in der js/tasks.js definiert sind
        for (let key in tasksConfig) {
            const stepNum = parseInt(key);
            const task = tasksConfig[key];
            
            // Baut das HTML-Element für die Sidebar
            const node = document.createElement('div');
            node.className = 'path-node locked';
            node.setAttribute('data-step', stepNum);
            
            // Setzt den Titel aus der Konfiguration
            node.innerText = `${stepNum}. ${task.title.replace(`Station ${stepNum}: `, '')}`; 
            
            container.appendChild(node);
        }
    }

    function attachNodeListeners() {
        const nodes = document.querySelectorAll('.path-node');
        nodes.forEach(node => {
            node.addEventListener('click', function() {
                const step = parseInt(this.getAttribute('data-step'));
                let unlocked = parseInt(localStorage.getItem('unlockedStep')) || 1;
                
                // Erlaubt Klick nur, wenn Aufgabe freigeschaltet
                if (step <= unlocked) {
                    currentlyViewedStep = step;
                    updatePathUI(unlocked, currentlyViewedStep);
                    loadStep(currentlyViewedStep);
                }
            });
        });
    }
});

function updatePathUI(unlockedStep, viewedStep) {
    const nodes = document.querySelectorAll('.path-node');
    
    nodes.forEach(node => {
        const step = parseInt(node.getAttribute('data-step'));
        node.classList.remove('active', 'completed', 'locked', 'clickable');

        if (step > unlockedStep) {
            node.classList.add('locked');
        } else {
            node.classList.add('clickable');
            if (step === viewedStep) {
                node.classList.add('active');
            } else {
                node.classList.add('completed');
            }
        }
    });
}

function loadStep(stepNumber) {
    const iframe = document.getElementById('task-frame');
    // Die Gesamtzahl der Aufgaben berechnet sich jetzt automatisch aus der config
    const totalSteps = Object.keys(tasksConfig).length;
    
    if(stepNumber <= totalSteps) {
        iframe.src = `steps/task-template.html?step=${stepNumber}`;
    } else {
        iframe.src = 'steps/success.html';
    }
}