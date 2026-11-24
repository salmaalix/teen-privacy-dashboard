"use strict";

/*TEST PROFILE AND PRIVACY SETTINGS*/

const privacyState = {
    privateAccount: true,
    storyAudience: "followers",
    closeFriends: ["Anna", "Emil", "Sofia"],
    activityStatus: true,
    likes: "visible", 
    tags: "following"
};


const audiences = {
    stranger: {
        name: "Alex",
        relationship: "Følger dig ikke"
    },
    follower: {
        name: "Emil",
        relationship: "Godkendt følger"
    },
    "close-friend": {
        name: "Sofia",
        relationship: "Godkendt følger og nær ven"
    }
};


/*  ICONS*/



const iconPaths = {
    shield: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/> `,
    lock: `<rect x="5" y="10" width="14" height="11" rx="2"/> <path d="M8 10V7a4 4 0 0 1 8 0v3"/> `,
    eye: `<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/> <circle cx="12" cy="12" r="3"/> `,
    heart: `<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>`,
    settings: `<circle cx="12" cy="12" r="3"/> <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.8 2.8-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 1.56V21h-4v-.04A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.8-2.8.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1H3v-4h.04A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.88L4.2 7.06l2.8-2.8.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.56V3h4v.04A1.7 1.7 0 0 0 15 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.8 2.8-.06.06A1.7 1.7 0 0 0 19.4 9a1.7 1.7 0 0 0 1.56 1H21v4h-.04A1.7 1.7 0 0 0 19.4 15z"/>`,
    search: `<circle cx="11" cy="11" r="7"/> <path d="m20 20-4-4"/>`,
    "arrow-left": `<path d="m15 18-6-6 6-6"/> <path d="M9 12h12"/>`,
    lightbulb: `<path d="M9 18h6M10 22h4"/> <path d="M9 15c-2-1.5-3-3-3-5a6 6 0 0 1 12 0c0 2-1 3.5-3 5l-.5 3h-5z"/>`,
    users: `<circle cx="9" cy="8" r="3"/> <path d="M3 20v-2a6 6 0 0 1 12 0v2"/> <path d="M17 5a3 3 0 0 1 0 6"/> <path d="M19 20v-2a5 5 0 0 0-3-4.6"/>`,
    clock: `<circle cx="12" cy="12" r="9"/> <path d="M12 7v5l3 2"/>`,
    tag: `<path d="M3 3h9l9 9-9 9-9-9z"/> <circle cx="8" cy="8" r="1"/>`,
    check: `<path d="m5 12 4 4L19 6"/>`
};

function icon(name, size = 20) {
    const paths = iconPaths[name] || iconPaths.shield;
    return `
        <svg
            width="${size}"
            height="${size}"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true">
            ${paths}
        </svg>
    `;
}

function renderIcons() {
    document.querySelectorAll("[data-icon]").forEach(element => {
        const name = element.dataset.icon;
        element.innerHTML = icon(name);
    });
}


/* SCREEN NAVIGATION*/

const screenTitles = {
    "home-screen": "Privatliv",
    "visibility-screen": "Hvem kan se mig?",
    "activity-screen": "Min aktivitet",
    "settings-screen": "Privatlivsindstillinger",
    "help-screen": "Hjælp"
};

let currentScreen = "home-screen";

function showScreen(screenId) {
    const target = document.getElementById(screenId);

    if (!target || !target.classList.contains("screen")) {
        return;
    }

    document.querySelectorAll(".screen").forEach(screen => {
        const isActive = screen.id === screenId;

        screen.classList.toggle("active", isActive);
        screen.hidden = !isActive;
    });

    currentScreen = screenId;

    document.getElementById("page-title").textContent =
        screenTitles[screenId];

    document.getElementById("back-button").hidden =
        screenId === "home-screen";

    window.scrollTo(0, 0);
}

function setupNavigation() {
    document.querySelectorAll("[data-screen]").forEach(button => {
        button.addEventListener("click", () => {
            showScreen(button.dataset.screen);
        });
    });

    document.getElementById("back-button")
        .addEventListener("click", () => {
            showScreen("home-screen");
        });
}


/* PRIVACY SETTINGS DATA */


const settingsData = [
    {
        id: "privateAccount",
        title: "Privat profil",
        description: "Bestem hvem der kan se dine opslag.",
        explanation:
            "Når din profil er privat, skal du godkende nye følgere. " +
            "Godkendte følgere kan se dine opslag. " +
            "Nogle profiloplysninger er stadig offentlige.",
        icon: "lock",
        options: [
            { value: "false", label: "Offentlig" },
            { value: "true", label: "Privat" }
        ],
        category: "visibility"
    },

    {
        id: "storyAudience",
        title: "Stories og nære venner",
        description: "Bestem hvem du deler dine stories med.",
        explanation:
            "Du kan dele stories med dine almindelige " + "story-modtagere eller kun med Nære venner. " + "Du kan også skjule din story for bestemte personer.",
        icon: "users",
        options: [
            { value: "followers", label: "Almindelig story" },
            { value: "close", label: "Nære venner" }
        ],
        category: "visibility"
    },

    {
        id: "activityStatus",
        title: "Aktivitetsstatus",
        description: "Bestem om andre kan se, når du er aktiv.",
        explanation:"Hvis aktivitetsstatus er slået til, kan relevante " +"kontakter se, hvornår du er aktiv eller sidst var aktiv. " +"Hvis du slår den fra, kan du heller ikke se andres status.",
        icon: "clock",
        options: [
            { value: "true", label: "Synlig" },
            { value: "false", label: "Skjult" }
        ],
        category: "activity"
    },

    /* Likes setting, so the like-scenario and search have a setting to open */
    {
        id: "likes",
        title: "Likes og aktivitet",
        description: "Få overblik over hvem der kan se dine likes og din aktivitet.",
        explanation:
            "Noget af din aktivitet kan være synlig for andre, " +
            "f.eks. hvem du følger, hvad du liker og hvilke kommentarer du skriver. " +
            "Der findes ikke én samlet indstilling, der skjuler alle dine likes.",
        icon: "heart",
        options: [
            { value: "visible", label: "Synlig for andre" },
            { value: "limited", label: "Begrænset synlighed" }
        ],
        category: "activity"
    },

    {
        id: "tags",
        title: "Tags og omtaler",
        description: "Bestem hvem der må omtale dig.",
        explanation:
            "Du kan begrænse, hvem der må omtale dig. " +"Instagram har også separate indstillinger for tagging.",
        icon: "tag",
        options: [
            { value: "everyone", label: "Alle" },
            { value: "following", label: "Personer jeg følger" },
            { value: "none", label: "Ingen" }
        ],
        category: "visibility"
    }
];


/*  RENDER SETTINGS*/

let expandedSetting = null;

function getSettingLabel(setting) {
    const currentValue = String(privacyState[setting.id]);

    const option = setting.options.find(
        option => option.value === currentValue
    );

    return option ? option.label : currentValue;
}

function createSettingHTML(setting) {
    const expanded = expandedSetting === setting.id;

    return `
        <div class="setting-item">

            <button
                type="button"
                class="setting-button"
                data-expand="${setting.id}"
                aria-expanded="${expanded}">

                <span class="setting-info">
                    <strong class="setting-title">
                        ${setting.title}
                    </strong>

                    <span class="setting-description">
                        ${setting.description}
                    </span>
                </span>

                <span class="setting-value">
                    ${getSettingLabel(setting)}
                    <span aria-hidden="true">
                        ${expanded ? "⌃" : "›"}
                    </span>
                </span>
            </button>

            ${expanded ? `
                <div class="setting-details">

                    <p class="setting-explanation">
                        ${setting.explanation}
                    </p>

                    <fieldset class="setting-options">
                        <legend class="sr-only">
                            ${setting.title}
                        </legend>

                        ${setting.options.map(option => `
                            <label class="setting-option">
                                <input
                                    type="radio"
                                    name="${setting.id}"
                                    value="${option.value}"
                                    ${String(privacyState[setting.id]) === option.value
                                        ? "checked" : ""}>

                                <span>${option.label}</span>
                            </label>
                        `).join("")}

                    </fieldset>
                </div>
            ` : ""}

        </div>
    `;
}

function renderSettings() {
    const allContainer = document.getElementById("settings");
    const visibilityContainer =
        document.getElementById("visibility-settings");
    const activityContainer =
        document.getElementById("activity-settings");

    allContainer.innerHTML =
        settingsData.map(createSettingHTML).join("");

    visibilityContainer.innerHTML =
        settingsData
            .filter(setting => setting.category === "visibility")
            .map(createSettingHTML)
            .join("");

    activityContainer.innerHTML =
        settingsData
            .filter(setting => setting.category === "activity")
            .map(createSettingHTML)
            .join("");
}

function setupSettings() {
    document.addEventListener("click", event => {
        const button = event.target.closest("[data-expand]");

        if (!button) return;

        const id = button.dataset.expand;

        expandedSetting = expandedSetting === id ? null : id;

        renderSettings();
    });

    document.addEventListener("change", event => {
        const input = event.target;

        if (!input.matches(".setting-option input")) {
            return;
        }

        const id = input.name;

        if (!(id in privacyState)) return;

        if (input.value === "true") {
            privacyState[id] = true;
        } else if (input.value === "false") {
            privacyState[id] = false;
        } else {
            privacyState[id] = input.value;
        }

        renderSettings();
        updateSummary();
        renderProfilePreview();
        renderScenario(); 
    });
}


/* GO DIRECTLY TO A SETTING
   Used by the overview chips, the scenarios and the search results.
   Finds the screen the setting lives on, opens that screen,
   expands the setting and scrolls to it. */

const settingScreens = {
    visibility: "visibility-screen",
    activity: "activity-screen"
};

function openSetting(id) {
    const setting = settingsData.find(s => s.id === id);

    if (!setting) return;

    const screenId = settingScreens[setting.category] || "settings-screen";

    expandedSetting = id;
    renderSettings();
    showScreen(screenId);

    const target = document.querySelector(
        `#${screenId} [data-expand="${id}"]`
    );

    if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        target.focus({ preventScroll: true });
    }
}

function setupSettingLinks() {
    document.addEventListener("click", event => {
        const link = event.target.closest("[data-open-setting]");

        if (!link) return;

        activeScenario = null;
        renderScenario();
        openSetting(link.dataset.openSetting);
    });
}


/* PRIVACY OVERVIEW*/

function updateSummary() {
    const status = document.getElementById("profile-status");

    status.textContent = privacyState.privateAccount
        ? "Privat profil"
        : "Offentlig profil";

    const summary = document.getElementById("summary-text");

    summary.textContent =
        "Her er dine valgte privatlivsindstillinger på Instagram. " +
        "Tryk på en indstilling for at ændre den.";

    /* Each chip says WHICH setting it describes (e.g. "Profil: Godkendte følgere")
       and links to that setting */
    const chips = [
        {
            id: "privateAccount",
            icon: "lock",
            label: privacyState.privateAccount
                ? "Profil: Godkendte følgere"
                : "Profil: Alle (offentlig)"
        },
        {
            id: "storyAudience",
            icon: "users",
            label: privacyState.storyAudience === "close"
                ? "Story: Nære venner"
                : "Story: Alle følgere"
        },
        {
            id: "activityStatus",
            icon: "clock",
            label: privacyState.activityStatus
                ? "Aktivitet: Synlig"
                : "Aktivitet: Skjult"
        },
        {
            id: "likes",
            icon: "heart",
            label: privacyState.likes === "limited"
                ? "Likes: Begrænset"
                : "Likes: Synlige for andre"
        },
        {
            id: "tags",
            icon: "tag",
            label: "Tags: " + getSettingLabel(
                settingsData.find(s => s.id === "tags")
            )
        }
    ];

    document.getElementById("summary-chips").innerHTML =
        chips.map(chip => `
            <button type="button"
                    class="chip"
                    data-open-setting="${chip.id}">
                ${icon(chip.icon, 15)}
                ${chip.label}
            </button>
        `).join("");
}


/* SIMULATED PROFILE PREVIEW*/

function renderProfilePreview() {
    const selector = document.getElementById("audience-select");
    const audience = selector.value;

    const person = audiences[audience];

    const isFollower =
        audience === "follower" ||
        audience === "close-friend";

    const isCloseFriend = audience === "close-friend";

    const canSeePosts =
        !privacyState.privateAccount || isFollower;

    const canSeeStory =
        privacyState.storyAudience === "close"
            ? isCloseFriend
            : (!privacyState.privateAccount || isFollower);

    const preview = document.getElementById("profile-preview");

    preview.innerHTML = `
        <div class="preview-person">
            <strong>${person.name}</strong>
            <small>${person.relationship}</small>
        </div>

        <div class="preview-result">
            <span>${icon("eye", 17)} Opslag</span>
            <strong>
                ${canSeePosts ? "Kan se" : "Kan ikke se"}
            </strong>
        </div>

        <div class="preview-result">
            <span>${icon("users", 17)} Stories</span>
            <strong>
                ${canSeeStory ? "Kan se" : "Kan ikke se"}
            </strong>
        </div>

        <div class="preview-result">
            <span>${icon("lock", 17)} Profiloplysninger</span>
            <strong>Delvist synlige</strong>
        </div>

        <p class="preview-note">
            Dette er en forenklet simulation.
            Synligheden afhænger også af andre
            Instagram-indstillinger.
        </p>
    `;
}

function setupProfilePreview() {
    document.getElementById("audience-select")
        .addEventListener("change", renderProfilePreview);
}


/* PRIVACY GUIDANCE */

function renderTip() {
    document.getElementById("tip").innerHTML = `
        <p>
            <strong>Vidste du det?</strong>
        </p>

        <p style="margin-top: 8px;">
            Selv hvis din Instagram-profil er privat, kan nogle oplysninger stadig være synlige, eksempelvis dit profilbillede, brugernavn og din biografi.
        </p>
    `;
}


/* CONTEXTUAL PRIVACY SCENARIOS ("Prøv en situation")
   Simulates the message a user could get the first time they
   do something on the platform: who can see it with the current
   setting, and a button that takes them to that setting. */

let activeScenario = null;

const scenarios = {
    like: {
        button: "❤️ Like et opslag",
        action: "❤️ Du har liket et opslag",
        title: "Vidste du, at andre kan se dit like?",
        text:
            "Når du liker et opslag på Instagram, kan andre se, at du har liket det. " +
            "På Reels kan dine likes også blive fremhævet for venner. " +
            "Du kan ændre, hvem der kan se dine likes, i dine privatlivsindstillinger.",
        setting: "likes",
        settingButton: "Ændr indstilling"
    },
    story: {
        button: "📷 Del en story",
        action: "📷 Du er ved at dele en story",
        title: "Ved du, hvem der kan se din story?",
        text:
            "Når du deler en story på Instagram, afhænger det af dine privatlivsindstillinger, " +
            "hvem der kan se den. Du kan vælge at dele den med nære venner " +
            "eller skjule den for bestemte personer.",
        setting: "storyAudience",
        settingButton: "Vælg hvem der kan se den"
    }
};

function renderScenario() {
    const container = document.getElementById("scenario");
    const scenario = scenarios[activeScenario];

    if (!scenario) {
        container.innerHTML = `
            <p>
                Prøv en situation for at se, hvordan privatlivsinformation
                kan vises, når den bliver relevant.
            </p>
            <div class="scenario-actions">
                ${Object.entries(scenarios).map(([id, s]) => `
                    <button type="button"
                            class="scenario-button"
                            data-scenario="${id}">
                        ${s.button}
                    </button>
                `).join("")}
            </div>
        `;
        return;
    }

    const setting = settingsData.find(s => s.id === scenario.setting);

    container.innerHTML = `
        <p class="scenario-action">${scenario.action}</p>

        <div class="scenario-guidance">
            <strong>${scenario.title}</strong>
            <p>${scenario.text}</p>
            <p class="scenario-current">
                Din nuværende indstilling:
                <strong>${getSettingLabel(setting)}</strong>
            </p>
        </div>

        <div class="scenario-actions">
            <button type="button"
                    class="scenario-button primary"
                    data-open-setting="${scenario.setting}">
                ${scenario.settingButton}
            </button>
            <button type="button"
                    class="scenario-button secondary"
                    data-dismiss-scenario>
                Forstået
            </button>
        </div>
    `;
}

function setupScenarios() {
    document.getElementById("scenario")
        .addEventListener("click", event => {
            const scenarioButton = event.target.closest("[data-scenario]");

            if (scenarioButton) {
                activeScenario = scenarioButton.dataset.scenario;
                renderScenario();
                return;
            }

            if (event.target.closest("[data-dismiss-scenario]")) {
                activeScenario = null;
                renderScenario();
            }
            
        });
}


/* SEARCH AND HELP */

/* "Setting" links each help topic to the setting it opens */
const helpTopics = [
    {
        keywords: ["privat", "offentlig", "profil", "konto", "følgere", "opslag"],
        title: "Privat eller offentlig profil",
        text:
            "En privat profil kræver, at du godkender " +
            "nye følgere. Nogle profiloplysninger " +
            "er stadig synlige.",
        setting: "privateAccount"
    },
    {
        keywords: ["story", "stories", "historie", "nære", "venner", "dele"],
        title: "Hvem kan se mine stories?",
        text:
            "Du kan dele stories med forskellige " +
            "målgrupper, blandt andet Nære venner.",
        setting: "storyAudience"
    },
    {
        keywords: ["aktiv", "online", "aktivitet", "status", "sidst"],
        title: "Aktivitetsstatus",
        text:
            "Du kan vælge, om andre skal kunne se " +
            "din aktivitetsstatus.",
        setting: "activityStatus"
    },
    {
        keywords: ["tag", "tags", "tagge", "omtale", "nævne", "billeder"],
        title: "Tags og omtaler",
        text:
            "Du kan begrænse, hvem der må tagge " +
            "eller omtale dig.",
        setting: "tags"
    },
    {
        keywords: ["like", "likes", "reels", "synes godt", "hjerte", "kommentar"],
        title: "Likes og aktivitet",
        text:
            "Likes og andre interaktioner kan være " +
            "synlige afhængigt af, hvor de foretages. " +
            "Der findes ikke én samlet indstilling, " +
            "der skjuler alle dine likes.",
        setting: "likes"
    },
    {
        keywords: ["lokation", "placering", "sted", "gps", "kort"],
        title: "Lokation",
        text:
            "Instagram kan bruge lokationsoplysninger " +
            "afhængigt af funktioner og tilladelser. " +
            "Du kan gennemgå appens adgang til " +
            "lokation i telefonens indstillinger."
        
    }
];


/* FORGIVING SEARCH
   - ignores capital letters, accents and punctuation
   - ignores filler words like "hvem", "kan", "se", "min"
   - accepts small spelling mistakes ("lokaton", "privt")
   - sorts the best matches first */

const stopWords = new Set([
    "hvem", "hvad", "hvor", "hvordan", "hvorfor", "kan", "se", "ser",
    "min", "mit", "mine", "mig", "jeg", "du", "dig", "din", "dit", "dine",
    "er", "der", "det", "den", "de", "en", "et", "og", "i", "pa", "til",
    "af", "at", "om", "andre", "har", "man", "med", "for", "ikke", "sa",
    "skal", "vil", "gerne", "nar", "nogen", "alle"
]);

function normalizeSearchText(text) {
    return text
        .toLocaleLowerCase("da-DK")
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/[^a-z0-9æø\s]/g, " ");
}

function getSearchWords(text) {
    return normalizeSearchText(text).split(/\s+/).filter(Boolean);
}

function editDistance(a, b) {
    const row = Array.from({ length: b.length + 1 }, (_, i) => i);

    for (let i = 1; i <= a.length; i++) {
        let previous = row[0];
        row[0] = i;

        for (let j = 1; j <= b.length; j++) {
            const oldValue = row[j];
            row[j] = Math.min(
                row[j] + 1,
                row[j - 1] + 1,
                previous + (a[i - 1] === b[j - 1] ? 0 : 1)
            );
            previous = oldValue;
        }
    }

    return row[b.length];
}

function wordsMatch(queryWord, word) {
    if (queryWord === word) return true;

    // "lok" finds "lokation"
    if (queryWord.length >= 3 && word.includes(queryWord)) return true;

    // "lokationsdeling" finds "lokation"
    if (word.length >= 4 && queryWord.includes(word)) return true;

    // spelling mistakes: 1 wrong letter, or 2 in long words
    if (queryWord.length >= 4) {
        const allowed = queryWord.length > 6 ? 2 : 1;
        return Math.abs(queryWord.length - word.length) <= allowed &&
            editDistance(queryWord, word) <= allowed;
    }

    return false;
}

function scoreTopic(topic, queryWords) {
    const setting = settingsData.find(s => s.id === topic.setting);

    const strongWords = getSearchWords([
        ...topic.keywords,
        topic.title,
        setting ? setting.title : ""
    ].join(" "));

    const weakWords = getSearchWords([
        topic.text,
        setting ? setting.description : "",
        setting ? setting.explanation : ""
    ].join(" "));

    return queryWords.reduce((score, queryWord) => {
        if (strongWords.some(word => wordsMatch(queryWord, word))) return score + 2;
        if (weakWords.some(word => wordsMatch(queryWord, word))) return score + 1;
        return score;
    }, 0);
}

function renderHelpResults(query = "") {
    const container = document.getElementById("help-results");

    const queryWords = getSearchWords(query)
        .filter(word => !stopWords.has(word));

    const results = queryWords.length === 0
        ? helpTopics
        : helpTopics
            .map(topic => ({ topic, score: scoreTopic(topic, queryWords) }))
            .filter(result => result.score > 0)
            .sort((a, b) => b.score - a.score)
            .map(result => result.topic);

    if (results.length === 0) {
        container.innerHTML = `
            <div class="info-card">
                <p>
                    Vi fandt ikke en forklaring. Prøv at søge med andre ord,
                    f.eks. "story", "likes" eller "privat".
                </p>
            </div>
        `;
        return;
    }

    /* Results with a linked setting are buttons that open it */
    container.innerHTML = results.map(topic => topic.setting ? `
        <button type="button"
                class="help-result help-result-link"
                data-open-setting="${topic.setting}">
            <strong class="help-title">${topic.title}</strong>
            <span class="help-text">${topic.text}</span>
            <span class="help-link">Gå til indstillingen ›</span>
        </button>
    ` : `
        <div class="help-result">
            <strong class="help-title">${topic.title}</strong>
            <span class="help-text">${topic.text}</span>
        </div>
    `).join("");
}

function setupSearch() {
    const search = document.getElementById("search");

    search.addEventListener("input", () => {
        renderHelpResults(search.value);
    });
}


/* INITIALISE PROTOTYPE */

function initialisePrototype() {
    renderIcons();

    setupNavigation();

    renderSettings();
    setupSettings();
    setupSettingLinks(); 

    updateSummary();

    setupProfilePreview();
    renderProfilePreview();

    renderTip();

    renderScenario();    
    setupScenarios();    

    setupSearch();
    renderHelpResults();

    showScreen("home-screen");
}

document.addEventListener(
    "DOMContentLoaded",
    initialisePrototype
);
