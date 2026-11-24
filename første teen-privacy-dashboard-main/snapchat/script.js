"use strict";

/* 1. TEST PROFILE*/

const privacyState = {
    ghostMode: true,
    locationAudience: "selected",
    storyAudience: "friends",
    contactAudience: "friends",
    findFriends: false
};


const audiences = {
    stranger: {
        name: "Alex",
        relationship: "Ikke din ven"
    },

    friend: {
        name: "Emil",
        relationship: "En af dine Snapchat-venner"
    },

    selected: {
        name: "Sofia",
        relationship: "En ven, du har valgt at dele lokation med"
    }
};


/* 2. ICONS*/


const iconPaths = {
    ghost: `<path d="M12 3 C7.5 3 5 6.5 5 11 V17 L7.5 16 L9.5 19 L12 17.5 L14.5 19 L16.5 16 L19 17 V11 C19 6.5 16.5 3 12 3Z "/>
        <circle cx="9.5" cy="10" r="0.7" fill="currentColor"/>
        <circle cx="14.5" cy="10" r="0.7" fill="currentColor"/>`,

    "map-pin": `<path d="M20 10 C20 15 12 22 12 22 S4 15 4 10 A8 8 0 1 1 20 10Z"/>
        <circle cx="12" cy="10" r="3"/>`,

    eye: `<path d="M2 12 S5.5 5 12 5 S22 12 22 12 S18.5 19 12 19 S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>`,

    users: `<circle cx="9" cy="8" r="3"/> <path d="M3 20v-2a6 6 0 0 1 12 0v2"/> <path d="M17 5a3 3 0 0 1 0 6"/> <path d="M19 20v-2a5 5 0 0 0-3-4.6"/>`,

    shield: `<path d="M12 22 S20 18 20 12 V5 L12 2 L4 5 V12 C4 18 12 22 12 22Z"/>`,

    settings: `<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.2-1.5 l2-1.5-2-3.5-2.3.8 A7 7 0 0 0 14 4.5 L13.5 2h-3L10 4.5 A7 7 0 0 0 7.5 6.3 l-2.3-.8-2 3.5 2 1.5 A7 7 0 0 0 5 12 a7 7 0 0 0 .2 1.5 l-2 1.5 2 3.5 2.3-.8 A7 7 0 0 0 10 19.5 l.5 2.5h3l.5-2.5 a7 7 0 0 0 2.5-1.8 l2.3.8 2-3.5-2-1.5 A7 7 0 0 0 19 12Z"/>`,

    "arrow-left": `<path d="m15 18-6-6 6-6"/><path d="M9 12h12"/>`,

    lightbulb: `
        <path d="M9 18h6M10 22h4"/><path d="M9 15 C7 13.5 6 12 6 10 a6 6 0 0 1 12 0 c0 2-1 3.5-3 5 l-.5 3h-5Z"/>`};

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
        element.innerHTML = icon(element.dataset.icon);
    });
}


/* 3. SCREEN NAVIGATION*/

const screenTitles = {
    "home-screen": "Privatliv",
    "location-screen": "Min lokation",
    "story-screen": "Mine Stories",
    "contact-screen": "Kontakt og venner",
    "overview-screen": "Mit privatlivsoverblik"
};

function showScreen(screenId) {
    const target = document.getElementById(screenId);

    if (!target || !target.classList.contains("screen")) {
        return;
    }

    document.querySelectorAll(".screen").forEach(screen => {
        const active = screen.id === screenId;

        screen.classList.toggle("active", active);
        screen.hidden = !active;
    });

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


/* 4. SETTINGS DATA*/


const settingsData = [
    {
        id: "ghostMode",
        title: "Ghost Mode",
        description: "Skjul din lokation på Snap Map.",
        explanation:
            "Når Ghost Mode er slået til, kan dine venner " +
            "ikke se din lokation på Snap Map. " +
            "Det betyder ikke nødvendigvis, at Snapchat " +
            "ikke kan behandle lokationsoplysninger.",
        options: [
            { value: "true", label: "Slået til" },
            { value: "false", label: "Slået fra" }
        ],
        category: "location"
    },

    {
        id: "locationAudience",
        title: "Hvem kan se min lokation?",
        description: "Vælg hvem du deler din lokation med.",
        explanation:
            "Når Ghost Mode er slået fra, kan du " +
            "vælge at dele din lokation med dine venner " +
            "eller med udvalgte venner. " +
            "Du kan ændre dette senere.",
        options: [
            { value: "friends", label: "Mine venner" },
            { value: "selected", label: "Udvalgte venner" }
        ],
        category: "location"
    },

    {
        id: "storyAudience",
        title: "Hvem kan se min Story?",
        description: "Bestem hvem der kan se din Story.",
        explanation:
            "Du kan vælge, hvem der må se din " +
            "almindelige Story. " +
            "Private Stories og offentlige Stories " +
            "har deres egne synlighedsregler.",
        options: [
            { value: "friends", label: "Mine venner" },
            { value: "custom", label: "Skjul for udvalgte" }
        ],
        category: "story"
    },

    {
        id: "contactAudience",
        title: "Hvem kan kontakte mig?",
        description: "Bestem hvem der kan sende dig Snaps og chats.",
        explanation:
            "Du kan begrænse, hvem der kan kontakte dig. " +
            "De præcise muligheder afhænger blandt andet " +
            "af din alder og Snapchats aktuelle regler.",
        options: [
            { value: "friends", label: "Mine venner" },
            { value: "friendsContacts", label: "Venner og kontakter" }
        ],
        category: "contact"
    },

    {
        id: "findFriends",
        title: "Find venner",
        description: "Bestem om du kan blive foreslået til andre.",
        explanation:
            "Snapchat kan foreslå profiler gennem " +
            "funktionen Find venner. " +
            "Du kan gennemgå dine indstillinger " +
            "for at begrænse synligheden.",
        options: [
            { value: "true", label: "Synlig" },
            { value: "false", label: "Skjult" }
        ],
        category: "contact"
    }
];


/* 5. RENDER SETTINGS */

let expandedSetting = null;

function getSettingLabel(setting) {
    const current = String(privacyState[setting.id]);

    const option = setting.options.find(
        option => option.value === current
    );

    return option ? option.label : current;
}

function createSettingHTML(setting) {
    const expanded = expandedSetting === setting.id;

    const disabled =
        setting.id === "locationAudience" &&
        privacyState.ghostMode;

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
                    ${disabled
                        ? "Skjult"
                        : getSettingLabel(setting)}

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

                    ${disabled ? `
                        <p class="setting-explanation">
                            Ghost Mode er slået til.
                            Din lokation er derfor skjult,
                            uanset hvem du har valgt her.
                        </p>
                    ` : ""}

                    <fieldset class="setting-options"
                        ${disabled ? "disabled" : ""}>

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
    const locationContainer =
        document.getElementById("location-settings");

    const storyContainer =
        document.getElementById("story-settings");

    const contactContainer =
        document.getElementById("contact-settings");

    locationContainer.innerHTML =
        settingsData
            .filter(setting => setting.category === "location")
            .map(createSettingHTML)
            .join("");

    storyContainer.innerHTML =
        settingsData
            .filter(setting => setting.category === "story")
            .map(createSettingHTML)
            .join("");

    contactContainer.innerHTML =
        settingsData
            .filter(setting => setting.category === "contact")
            .map(createSettingHTML)
            .join("");
}

function setupSettings() {
    document.addEventListener("click", event => {
        const button = event.target.closest("[data-expand]");

        if (!button) return;

        const id = button.dataset.expand;

        expandedSetting =
            expandedSetting === id ? null : id;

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
        renderPrivacyPreview();
    });
}


/* GO DIRECTLY TO A SETTING
   Used by the overview chips and the search results.
   Finds the screen the setting lives on, opens that screen,
   expands the setting and scrolls to it. */

const settingScreens = {
    location: "location-screen",
    story: "story-screen",
    contact: "contact-screen"
};

function openSetting(id) {
    const setting = settingsData.find(s => s.id === id);

    if (!setting) return;

    const screenId = settingScreens[setting.category];

    if (!screenId) return;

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

        openSetting(link.dataset.openSetting);
    });
}


/* 6. PRIVACY SUMMARY*/

function updateSummary() {
    const locationStatus =
        document.getElementById("location-status");

    locationStatus.textContent = privacyState.ghostMode
        ? "Ghost Mode er aktiveret"
        : "Ghost Mode er deaktiveret";

    locationStatus.style.color = privacyState.ghostMode
        ? "var(--green)"
        : "var(--text)";

    document.getElementById("summary-text").textContent =
        "Her er dine valgte privatlivsindstillinger på Snapchat. " +
        "Tryk på en indstilling for at ændre den.";

    const setting = id => settingsData.find(s => s.id === id);

    /* Each chip says WHICH setting it describes and links to it */
    const chips = [
        {
            id: "ghostMode",
            icon: "map-pin",
            label: privacyState.ghostMode
                ? "Lokation: Skjult (Ghost Mode)"
                : "Lokation: " + getSettingLabel(setting("locationAudience"))
        },
        {
            id: "storyAudience",
            icon: "eye",
            label: "Story: " + getSettingLabel(setting("storyAudience"))
        },
        {
            id: "contactAudience",
            icon: "users",
            label: "Kontakt: " + getSettingLabel(setting("contactAudience"))
        },
        {
            id: "findFriends",
            icon: "shield",
            label: "Find venner: " + getSettingLabel(setting("findFriends"))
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


/* 7. PRIVACY PREVIEW*/

function renderPrivacyPreview() {
    const audience =
        document.getElementById("audience-select").value;

    const person = audiences[audience];

    const isFriend =
        audience === "friend" ||
        audience === "selected";

    const isSelected =
        audience === "selected";

    const canSeeLocation =
        !privacyState.ghostMode &&
        isFriend &&
        (
            privacyState.locationAudience === "friends" ||
            isSelected
        );

    const canSeeStory = isFriend;

    const canContact =
        privacyState.contactAudience === "friends"
            ? isFriend
            : isFriend;

    const canFind =
        privacyState.findFriends;

    document.getElementById("privacy-preview").innerHTML = `
        <div class="preview-person">
            <strong>${person.name}</strong>
            <small>${person.relationship}</small>
        </div>

        <div class="preview-result">
            <span>
                ${icon("map-pin", 17)}
                Din lokation
            </span>

            <strong>
                ${canSeeLocation ? "Kan se" : "Kan ikke se"}
            </strong>
        </div>

        <div class="preview-result">
            <span>
                ${icon("eye", 17)}
                Din Story
            </span>

            <strong>
                ${canSeeStory ? "Kan se" : "Kan ikke se"}
            </strong>
        </div>

        <div class="preview-result">
            <span>
                ${icon("users", 17)}
                Kontakte dig
            </span>

            <strong>
                ${canContact ? "Kan kontakte" : "Begrænset"}
            </strong>
        </div>

        <div class="preview-result">
            <span>
                ${icon("shield", 17)}
                Find venner
            </span>

            <strong>
                ${canFind ? "Kan blive foreslået" : "Skjult"}
            </strong>
        </div>

        <p class="preview-disclaimer">
            Dette er en forenklet simulation.
            De faktiske muligheder afhænger af
            Snapchats indstillinger og aldersregler.
        </p>
    `;
}

function setupPrivacyPreview() {
    document.getElementById("audience-select")
        .addEventListener("change", renderPrivacyPreview);
}


/*  8. SEARCH AND HELP */

/* "Setting" links each help topic to the setting it opens */
const helpTopics = [
    {
        keywords: [
            "lokation", "placering", "kort",
            "snap map", "gps", "ghost", "hvor"
        ],
        title: "Hvem kan se min lokation?",
        text:
            "Du kan skjule din lokation med Ghost Mode " +
            "eller vælge, hvilke venner der må se den.",
        setting: "ghostMode"
    },

    {
        keywords: [
            "story", "stories", "historie", "dele", "billede", "billeder"
        ],
        title: "Hvem kan se min Story?",
        text:
            "Du kan styre synligheden af din almindelige " +
            "Story. Private og offentlige Stories " +
            "kan have andre regler.",
        setting: "storyAudience"
    },

    {
        keywords: [
            "kontakt", "snap", "chat", "besked", "beskeder", "skrive"
        ],
        title: "Hvem kan kontakte mig?",
        text:
            "Du kan begrænse, hvem der kan sende dig " +
            "Snaps og chats.",
        setting: "contactAudience"
    },

    {
        keywords: [
            "find", "finde", "venner", "forslag", "foreslået", "profil"
        ],
        title: "Kan andre finde mig?",
        text:
            "Snapchat kan foreslå din profil til andre. " +
            "Du kan gennemgå indstillingerne for Find venner.",
        setting: "findFriends"
    }
];


/* FORGIVING SEARCH
   - ignores capital letters, accents and punctuation
   - ignores filler words like "hvem", "kan", "se", "min"
   - accepts small spelling mistakes ("lokaton", "beskd")
   - sorts the best matches first */

const stopWords = new Set([
    "hvem", "hvad", "hvordan", "hvorfor", "kan", "se", "ser",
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
    const container =
        document.getElementById("help-results");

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
                    Vi fandt ikke en forklaring.
                    Prøv at søge med andre ord,
                    f.eks. "lokation", "story" eller "besked".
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


/* 9. INITIALISE PROTOTYPE */

function initialisePrototype() {
    renderIcons();

    setupNavigation();

    renderSettings();
    setupSettings();
    setupSettingLinks(); 

    updateSummary();

    setupPrivacyPreview();
    renderPrivacyPreview();

    setupSearch();
    renderHelpResults();

    showScreen("home-screen");
}

document.addEventListener(
    "DOMContentLoaded",
    initialisePrototype
);
