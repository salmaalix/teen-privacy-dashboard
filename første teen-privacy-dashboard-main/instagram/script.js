"use strict";


/* Builds a realistic list of test names.
   The first six are "best friends / recent contacts" and are
   shown first as suggestions; the rest get a last-name initial. */
const firstNames = [
    "Safiya", "Emil", "Anna", "Jonas", "Maja", "Oliver", "Freja", "William",
    "Ida", "Noah", "Clara", "Leyla", "Musa", "Victor", "Alma", "Oscar",
    "Karla", "Carl", "Laura", "Malthe", "Josefine", "Magnus", "Emma", "Elias",
    "Ahmad", "Frederik", "Mathilde", "August", "Liva", "Alfred"
];

function makeTestPeople(count) {
    const names = firstNames.slice(0, 6);
    const initials = "ABCDEFGHJKLMNPRSTV";

    for (let i = 0; names.length < count; i++) {
        const first = firstNames[i % firstNames.length];
        const initial = initials[Math.floor(i / firstNames.length) % initials.length];
        names.push(`${first} ${initial}.`);
    }

    return names;
}

/* People in the test profile, used to show real names
   instead of only "Til/Fra" */
const allFollowers = makeTestPeople(214);

const people = {
    followers: allFollowers,
    mutuals: allFollowers.slice(0, 86),   // follow each other
    closeFriends: ["Anna", "Emil", "Safiya"],
    followersCount: allFollowers.length
};

const privacyState = {
    privateAccount: true,
    locationAudience: "none",
    locationSelected: ["Safiya"],
    storyAudience: "followers",
    storyHiddenFrom: ["Jonas"],
    tags: "following",
    approveTags: false,
    activityStatus: true,
    likes: "mutuals"
};

const audiences = {
    stranger: {
        name: "Alex",
        relationship: "Følger dig ikke",
        follower: false
    },
    follower: {
        name: "Jonas",
        relationship: "Godkendt følger – I følger hinanden",
        follower: true
    },
    "close-friend": {
        name: "Safiya",
        relationship: "Godkendt følger og nær ven",
        follower: true
    }
};



const iconPaths = {
    shield: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/> `,
    lock: `<rect x="5" y="10" width="14" height="11" rx="2"/> <path d="M8 10V7a4 4 0 0 1 8 0v3"/> `,
    unlock: `<rect x="5" y="10" width="14" height="11" rx="2"/> <path d="M8 10V7a4 4 0 0 1 7.5-2"/>`,
    eye: `<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/> <circle cx="12" cy="12" r="3"/> `,
    heart: `<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>`,
    settings: `<circle cx="12" cy="12" r="3"/> <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.8 2.8-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 1.56V21h-4v-.04A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.8-2.8.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1H3v-4h.04A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.88L4.2 7.06l2.8-2.8.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.56V3h4v.04A1.7 1.7 0 0 0 15 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.8 2.8-.06.06A1.7 1.7 0 0 0 19.4 9a1.7 1.7 0 0 0 1.56 1H21v4h-.04A1.7 1.7 0 0 0 19.4 15z"/>`,
    search: `<circle cx="11" cy="11" r="7"/> <path d="m20 20-4-4"/>`,
    "arrow-left": `<path d="m15 18-6-6 6-6"/> <path d="M9 12h12"/>`,
    lightbulb: `<path d="M9 18h6M10 22h4"/> <path d="M9 15c-2-1.5-3-3-3-5a6 6 0 0 1 12 0c0 2-1 3.5-3 5l-.5 3h-5z"/>`,
    users: `<circle cx="9" cy="8" r="3"/> <path d="M3 20v-2a6 6 0 0 1 12 0v2"/> <path d="M17 5a3 3 0 0 1 0 6"/> <path d="M19 20v-2a5 5 0 0 0-3-4.6"/>`,
    clock: `<circle cx="12" cy="12" r="9"/> <path d="M12 7v5l3 2"/>`,
    tag: `<path d="M3 3h9l9 9-9 9-9-9z"/> <circle cx="8" cy="8" r="1"/>`,
    check: `<path d="m5 12 4 4L19 6"/>`,
    x: `<path d="M18 6 6 18M6 6l12 12"/>`,
    plus: `<path d="M12 5v14M5 12h14"/>`,
    image: `<rect x="3" y="5" width="18" height="14" rx="2"/> <circle cx="9" cy="10" r="2"/> <path d="m21 17-5-5-8 8"/>`,
    "map-pin": `<path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0z"/> <circle cx="12" cy="10" r="3"/>`,
    "user-plus": `<circle cx="9" cy="8" r="3"/> <path d="M3 20v-2a6 6 0 0 1 12 0v2"/> <path d="M19 8v6M16 11h6"/>`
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
        element.innerHTML = icon(element.dataset.icon);
    });
}




/* ["Anna","Emil","Safiya","Jonas"] -> "Anna, Emil og 2 andre" */
function listNames(names, max = 3) {
    if (names.length === 0) return "ingen";
    if (names.length === 1) return names[0];

    if (names.length <= max) {
        return names.slice(0, -1).join(", ") + " og " + names[names.length - 1];
    }

    const shown = names.slice(0, max - 1).join(", ");
    return `${shown} og ${names.length - (max - 1)} andre`;
}

/* Text typed by the user must be escaped before it is put into
   HTML - otherwise typed HTML/script would run (XSS). */
function escapeHTML(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

/* Radio values are strings - turn "true"/"false" back into booleans */
function parseValue(value) {
    if (value === "true") return true;
    if (value === "false") return false;
    return value;
}

function findSetting(id) {
    return settingsData.find(setting => setting.id === id);
}



const screenTitles = {
    "home-screen": "Privatliv",
    "visibility-screen": "Hvem kan se mig?",
    "activity-screen": "Min aktivitet",
    "family-screen": "Forældre og data",
    "settings-screen": "Alle indstillinger",
    "help-screen": "Hjælp",
    "try-screen": "Testversion af Instagram"
};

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



const settingsData = [
    {
        id: "privateAccount",
        title: "Privat profil",
        description: "Bestem hvem der kan se dine opslag og stories.",
        explanation:
            "Når din profil er privat, skal du godkende nye følgere. " +
            "Dit navn, profilbillede og bio kan alle stadig se.",
        icon: "lock",
        chipLabel: "Profil",
        options: [
            { value: "true", label: "Privat", short: "Godkendte følgere", safe: true },
            { value: "false", label: "Offentlig", short: "Alle" }
        ],
        category: "visibility",
        viewers: () => privacyState.privateAccount ? people.followers : null,
        who: () => privacyState.privateAccount
            ? `Kun dine ${people.followersCount} godkendte følgere kan se dine opslag.`
            : "Alle på Instagram kan se dine opslag – også folk, du ikke kender."
    },

    {
        id: "locationAudience",
        title: "Hvem kan se, hvor du er?",
        description: "Del din placering med venner på Instagram-kortet.",
        explanation:
            "Hvis du deler, kan de valgte personer se, hvor du sidst brugte Instagram. " +
            "Det er slået fra, indtil du selv slår det til.",
        icon: "map-pin",
        chipLabel: "Placering",
        options: [
            { value: "none", label: "Ingen", short: "Deles ikke", safe: true },
            { value: "close", label: "Nære venner", safe: true },
            { value: "selected", label: "Kun udvalgte", safe: true },
            { value: "friends", label: "Venner (I følger hinanden)", short: "Venner" }
        ],
        picker: () => privacyState.locationAudience === "selected"
            ? {
                key: "locationSelected",
                label: "Vælg hvem der må se, hvor du er:",
                people: people.mutuals
            }
            : null,
        category: "visibility",
        viewers: () => locationViewers(),
        who: () => {
            const viewers = locationViewers();

            if (privacyState.locationAudience === "selected" && viewers.length === 0) {
                return "Ingen – du har ikke valgt nogen endnu.";
            }
            if (viewers.length === 0) return "Ingen kan se, hvor du er.";
            if (privacyState.locationAudience === "friends") {
                return `Dine ${viewers.length} venner kan se, hvor du sidst brugte appen.`;
            }
            return `${listNames(viewers)} kan se, hvor du sidst brugte appen.`;
        }
    },

    {
        id: "storyAudience",
        title: "Hvem kan se dine stories?",
        description: "Vælg mellem alle følgere eller kun nære venner.",
        explanation:
            "Du kan også altid skjule dine stories for bestemte personer. " +
            "De får ikke besked om det.",
        icon: "users",
        chipLabel: "Story",
        options: [
            { value: "followers", label: "Alle følgere" },
            { value: "close", label: "Nære venner", safe: true }
        ],
        picker: () => ({
            key: "storyHiddenFrom",
            label: "Skjul altid dine stories for:",
            people: people.followers
        }),
        category: "visibility",
        viewers: () => storyViewers(),
        who: () => {
            const hidden = privacyState.storyHiddenFrom;
            const except = hidden.length > 0 ? ` undtagen ${listNames(hidden)}` : "";

            if (privacyState.storyAudience === "close") {
                return `Kun ${listNames(storyViewers())} kan se dine stories.`;
            }

            return privacyState.privateAccount
                ? `Alle dine ${people.followersCount} følgere${except} kan se dine stories.`
                : `Alle på Instagram${except} kan se dine stories.`;
        }
    },

    {
        id: "tags",
        title: "Hvem må tagge dig?",
        description: "Bestem hvem der må tagge dig i opslag.",
        explanation:
            "Når nogen tagger dig, kan deres følgere trykke sig videre til din profil.",
        icon: "tag",
        chipLabel: "Tags",
        options: [
            { value: "everyone", label: "Alle" },
            { value: "following", label: "Personer du følger", safe: true },
            { value: "none", label: "Ingen", safe: true }
        ],
        category: "visibility",
        who: () => ({
            everyone: "Alle kan tagge dig.",
            following: "Kun personer, du følger, kan tagge dig.",
            none: "Ingen kan tagge dig."
        })[privacyState.tags]
    },

    {
        id: "approveTags",
        title: "Godkend tags før de vises",
        description: "Vælg selv, hvilke tags der vises på din profil.",
        explanation:
            "Når det er slået til, kommer nye tags først på en liste, hvor du kan sige ja eller nej. " +
            "Du kan altid skjule et tag fra din profil eller fjerne dit navn fra opslaget.",
        icon: "check",
        options: [
            { value: "true", label: "Til", safe: true },
            { value: "false", label: "Fra" }
        ],
        category: "visibility",
        who: () => privacyState.approveTags
            ? "Opslag, du er tagget i, vises først på din profil, når du har godkendt dem."
            : "Opslag, du er tagget i, vises automatisk på din profil."
    },

    {
        id: "activityStatus",
        title: "Vis når du er online",
        description: "Bestem om andre kan se, at du er aktiv.",
        explanation:
            "Hvis du slår det fra, kan du heller ikke se, når andre er online.",
        icon: "clock",
        chipLabel: "Online",
        options: [
            { value: "true", label: "Til", short: "Synlig" },
            { value: "false", label: "Fra", short: "Skjult", safe: true }
        ],
        category: "activity",
        who: () => privacyState.activityStatus
            ? "Personer du følger, eller har skrevet med, kan se, når du er online."
            : "Ingen kan se, når du er online."
    },

    {
        id: "likes",
        title: "Likes og kommentarer på reels",
        description: "Bestem om dine venner kan se, hvilke reels du liker.",
        explanation:
            "Instagram viser dine likes og kommentarer i fanen Venner under Reels. " +
            "Her kan du vælge, hvem der ser dem.",
        icon: "heart",
        chipLabel: "Likes",
        options: [
            { value: "mutuals", label: "Følgere du følger tilbage", short: "Synlige for venner" },
            { value: "none", label: "Ingen", short: "Skjult", safe: true }
        ],
        category: "activity",
        viewers: () => privacyState.likes === "mutuals" ? people.mutuals : [],
        who: () => privacyState.likes === "mutuals"
            ? `Dine ${people.mutuals.length} venner (I følger hinanden) kan se de reels, du liker og kommenterer.`
            : "Ingen kan se dine likes på reels i fanen Venner."
    }
];

/* Who can see the stories right now? (null = everyone on Instagram) */
function storyViewers() {
    const hidden = privacyState.storyHiddenFrom;

    const base = privacyState.storyAudience === "close"
        ? people.closeFriends
        : privacyState.privateAccount ? people.followers : null;

    return base ? base.filter(name => !hidden.includes(name)) : null;
}

/* Who can see the location right now? */
function locationViewers() {
    switch (privacyState.locationAudience) {
        case "friends": return people.mutuals;
        case "close": return people.closeFriends;
        case "selected": return privacyState.locationSelected;
        default: return [];
    }
}


let expandedSetting = null;

function getCurrentOption(setting) {
    const currentValue = String(privacyState[setting.id]);
    return setting.options.find(option => option.value === currentValue);
}

function getSettingLabel(setting) {
    const option = getCurrentOption(setting);
    return option ? option.label : String(privacyState[setting.id]);
}

function getStatusClass(setting) {
    const option = getCurrentOption(setting);
    return option && option.safe ? "status-safe" : "status-open";
}



const SUGGESTION_COUNT = 6;
const MAX_RESULTS = 8;
const pickerQueries = {}; // remembers what was typed in each picker

function filterPeople(names, query) {
    const search = normalizeSearchText(query).trim();

    if (!search) {
        return { shown: names.slice(0, SUGGESTION_COUNT), more: 0 };
    }

    const matches = names.filter(name =>
        normalizeSearchText(name).includes(search)
    );

    return {
        shown: matches.slice(0, MAX_RESULTS),
        more: Math.max(0, matches.length - MAX_RESULTS)
    };
}

function personRowHTML(key, name, isChosen) {
    return `
        <li>
            <button type="button"
                    class="person-row"
                    data-toggle-person="${key}"
                    data-person="${name}"
                    aria-pressed="${isChosen}">
                <span class="avatar" aria-hidden="true">${name[0]}</span>
                <span class="person-name">${name}</span>
                <span class="row-check" aria-hidden="true">
                    ${icon(isChosen ? "check" : "plus", 16)}
                </span>
            </button>
        </li>
    `;
}

function pickerResultsHTML(picker) {
    const query = pickerQueries[picker.key] || "";
    const chosen = privacyState[picker.key];
    const { shown, more } = filterPeople(picker.people, query);

    if (shown.length === 0) {
        return `<li class="people-empty">Ingen hedder "${escapeHTML(query)}".</li>`;
    }

    return `
        ${shown.map(name => personRowHTML(picker.key, name, chosen.includes(name))).join("")}
        ${more > 0 ? `<li class="people-empty">og ${more} flere – skriv mere af navnet</li>` : ""}
    `;
}

function createPickerHTML(picker) {
    const chosen = privacyState[picker.key];
    const query = pickerQueries[picker.key] || "";

    return `
        <div class="people-picker" data-picker="${picker.key}">
            <p class="people-picker-label">${picker.label}</p>

            ${chosen.length > 0 ? `
                <div class="people-chips" aria-label="Valgte personer">
                    ${chosen.map(name => `
                        <button type="button"
                                class="person-chip"
                                data-toggle-person="${picker.key}"
                                data-person="${name}"
                                aria-pressed="true"
                                aria-label="Fjern ${name}">
                            <span class="avatar" aria-hidden="true">${name[0]}</span>
                            ${name}
                            ${icon("x", 13)}
                        </button>
                    `).join("")}
                </div>
            ` : `<p class="people-none">Du har ikke valgt nogen endnu.</p>`}

            <input type="search"
                   class="people-search"
                   data-picker-search="${picker.key}"
                   value="${escapeHTML(query)}"
                   placeholder="Søg blandt ${picker.people.length} personer…"
                   aria-label="Søg efter en person"
                   autocomplete="off">

            <p class="people-results-label" data-picker-label="${picker.key}">
                ${query ? "Resultater" : "Forslag – dem du skriver mest med"}
            </p>

            <ul class="people-results" data-picker-results="${picker.key}">
                ${pickerResultsHTML(picker)}
            </ul>
        </div>
    `;
}

/* "Se alle" button, only when there are more people than we name */
function seeAllButtonHTML(setting) {
    const viewers = setting.viewers ? setting.viewers() : null;

    if (!viewers || viewers.length <= 3) return "";

    return `
        <button type="button"
                class="see-all"
                data-see-all="${setting.id}">
            Se alle (${viewers.length})
        </button>
    `;
}

function createSettingHTML(setting) {
    const expanded = expandedSetting === setting.id;
    const picker = setting.picker ? setting.picker() : null;

    return `
        <div class="setting-item">

            <button
                type="button"
                class="setting-button"
                data-expand="${setting.id}"
                aria-expanded="${expanded}">

                <span class="setting-icon">${icon(setting.icon, 18)}</span>

                <span class="setting-info">
                    <strong class="setting-title">
                        ${setting.title}
                    </strong>

                    <span class="setting-description">
                        ${setting.description}
                    </span>
                </span>

                <span class="setting-value">
                    <span class="status-pill ${getStatusClass(setting)}">
                        ${getSettingLabel(setting)}
                    </span>
                    <span class="chevron" aria-hidden="true">
                        ${expanded ? "⌃" : "›"}
                    </span>
                </span>
            </button>

            <div class="setting-who">
                ${icon("eye", 14)}
                <span>${setting.who()}</span>
                ${seeAllButtonHTML(setting)}
            </div>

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

                    ${picker ? createPickerHTML(picker) : ""}
                </div>
            ` : ""}

        </div>
    `;
}

function renderSettings() {
    document.getElementById("settings").innerHTML =
        settingsData.map(createSettingHTML).join("");

    document.getElementById("visibility-settings").innerHTML =
        settingsData
            .filter(setting => setting.category === "visibility")
            .map(createSettingHTML)
            .join("");

    document.getElementById("activity-settings").innerHTML =
        settingsData
            .filter(setting => setting.category === "activity")
            .map(createSettingHTML)
            .join("");
}

function rememberFocus() {
    const active = document.activeElement;

    if (active && active.dataset.pickerSearch) {
        return `[data-picker-search="${active.dataset.pickerSearch}"]`;
    }
    if (active && active.dataset.togglePerson) {
        return `[data-picker-search="${active.dataset.togglePerson}"]`;
    }
    return null;
}

function restoreFocus(selector) {
    if (!selector) return;

    const element = document.querySelector(`.screen.active ${selector}`);

    if (element) {
        element.focus({ preventScroll: true });
        element.setSelectionRange(element.value.length, element.value.length);
    }
}

/* Re-draw everything that depends on the settings */
function refreshAll() {
    const focus = rememberFocus();

    renderSettings();
    updateSummary();
    renderProfilePreview();
    renderScenario();

    restoreFocus(focus);
}

function setupSettings() {
    /* open / close a setting */
    document.addEventListener("click", event => {
        const button = event.target.closest("[data-expand]");

        if (!button) return;

        const id = button.dataset.expand;

        expandedSetting = expandedSetting === id ? null : id;

        renderSettings();
    });

    /* choose an option */
    document.addEventListener("change", event => {
        const input = event.target;

        if (!input.matches(".setting-option input")) {
            return;
        }

        const id = input.name;

        if (!(id in privacyState)) return;

        privacyState[id] = parseValue(input.value);

        refreshAll();
    });

    /* add / remove a person in a people picker */
    document.addEventListener("click", event => {
        const chip = event.target.closest("[data-toggle-person]");

        if (!chip) return;

        const key = chip.dataset.togglePerson;
        const name = chip.dataset.person;
        const list = privacyState[key];

        privacyState[key] = list.includes(name)
            ? list.filter(person => person !== name)
            : [...list, name];

        refreshAll();
    });

    /* search in a people picker - only the result list is re-drawn,
       so the user can keep typing */
    document.addEventListener("input", event => {
        const input = event.target;

        if (!input.matches("[data-picker-search]")) return;

        const key = input.dataset.pickerSearch;
        const pickerElement = input.closest("[data-picker]");
        const setting = settingsData.find(s => s.picker && s.picker()?.key === key);

        pickerQueries[key] = input.value;

        pickerElement.querySelector("[data-picker-results]").innerHTML =
            pickerResultsHTML(setting.picker());

        pickerElement.querySelector("[data-picker-label]").textContent =
            input.value ? "Resultater" : "Forslag – dem du skriver mest med";
    });
}



let sheetSetting = null;
let sheetTrigger = null; // the button that opened the list, gets focus back

function renderPeopleSheet() {
    const setting = findSetting(sheetSetting);
    const viewers = setting.viewers() || [];
    const query = document.getElementById("sheet-search").value;

    const search = normalizeSearchText(query).trim();
    const shown = search
        ? viewers.filter(name => normalizeSearchText(name).includes(search))
        : viewers;

    document.getElementById("sheet-title").textContent = setting.title;
    document.getElementById("sheet-subtitle").textContent =
        `${viewers.length} personer kan se det lige nu`;

    document.getElementById("sheet-list").innerHTML = shown.length > 0
        ? shown.map(name => `
            <li>
                <span class="avatar" aria-hidden="true">${name[0]}</span>
                ${name}
            </li>
        `).join("")
        : `<li class="people-empty">Ingen hedder "${escapeHTML(query)}".</li>`;
}

function openPeopleSheet(settingId, trigger) {
    sheetSetting = settingId;
    sheetTrigger = trigger;

    document.getElementById("sheet-search").value = "";
    renderPeopleSheet();

    document.getElementById("people-sheet").hidden = false;
    document.getElementById("sheet-search").focus();
}

function closePeopleSheet() {
    document.getElementById("people-sheet").hidden = true;

    if (sheetTrigger && document.body.contains(sheetTrigger)) {
        sheetTrigger.focus();
    }
}

function setupPeopleSheet() {
    const sheet = document.getElementById("people-sheet");

    document.addEventListener("click", event => {
        const button = event.target.closest("[data-see-all]");
        if (button) openPeopleSheet(button.dataset.seeAll, button);
    });

    sheet.addEventListener("click", event => {
        // click on the dark background or the close button
        if (event.target === sheet || event.target.closest("[data-close-sheet]")) {
            closePeopleSheet();
        }
    });

    document.getElementById("sheet-search")
        .addEventListener("input", renderPeopleSheet);

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !sheet.hidden) closePeopleSheet();
    });
}


const settingScreens = {
    visibility: "visibility-screen",
    activity: "activity-screen"
};

function openSetting(id) {
    const setting = findSetting(id);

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

function setupLinks() {
    document.addEventListener("click", event => {
        const settingLink = event.target.closest("[data-open-setting]");

        if (settingLink) {
            closeScenario();
            openSetting(settingLink.dataset.openSetting);
            return;
        }

        const screenLink = event.target.closest("[data-open-screen]");

        if (screenLink) {
            showScreen(screenLink.dataset.openScreen);
        }
    });
}



function updateSummary() {
    const profileSetting = findSetting("privateAccount");
    const isPrivate = privacyState.privateAccount;

    const status = document.getElementById("profile-status");
    status.textContent = isPrivate ? "Privat profil" : "Offentlig profil";
    status.className = isPrivate ? "status-text safe" : "status-text open";

    document.getElementById("profile-who").textContent = profileSetting.who();

    const statusIcon = document.getElementById("profile-status-icon");
    statusIcon.innerHTML = icon(isPrivate ? "lock" : "unlock");
    statusIcon.classList.toggle("open", !isPrivate);

    document.getElementById("summary-text").textContent =
        "Dine vigtigste valg lige nu. Tryk på et for at ændre det.";

    const chipSettings = settingsData.filter(setting => setting.chipLabel);

    document.getElementById("summary-chips").innerHTML =
        chipSettings.map(setting => {
            const option = getCurrentOption(setting);
            const text = option.short || option.label;

            return `
                <button type="button"
                        class="chip ${getStatusClass(setting)}"
                        data-open-setting="${setting.id}">
                    ${icon(setting.icon, 15)}
                    ${setting.chipLabel}: ${text}
                </button>
            `;
        }).join("");
}



function whatPersonCanSee(person) {
    const isPublic = !privacyState.privateAccount;
    const canSeeProfile = isPublic || person.follower;

    const hiddenFromStory = privacyState.storyHiddenFrom.includes(person.name);
    const inStoryAudience =
        privacyState.storyAudience === "followers" ||
        people.closeFriends.includes(person.name);

    let storyWhy = "";
    if (!canSeeProfile) storyWhy = "Din profil er privat";
    else if (hiddenFromStory) storyWhy = "Du har skjult dine stories for ham";
    else if (!inStoryAudience) storyWhy = "Kun for nære venner";

    return {
        posts: { can: canSeeProfile, why: canSeeProfile ? "" : "Din profil er privat" },
        story: { can: storyWhy === "", why: storyWhy },
        location: { can: locationViewers().includes(person.name), why: "" },
        likes: {
            can: privacyState.likes === "mutuals" && people.mutuals.includes(person.name),
            why: ""
        }
    };
}

function previewRow(iconName, label, result) {
    return `
        <div class="preview-result">
            <span>${icon(iconName, 17)} ${label}</span>
            <strong class="${result.can ? "can-see" : "cannot-see"}">
                ${result.can ? "Kan se" : "Kan ikke se"}
                ${result.why ? `<small>${result.why}</small>` : ""}
            </strong>
        </div>
    `;
}

function renderProfilePreview() {
    const person = audiences[document.getElementById("audience-select").value];
    const sees = whatPersonCanSee(person);

    document.getElementById("profile-preview").innerHTML = `
        <div class="preview-person">
            <span class="avatar large" aria-hidden="true">${person.name[0]}</span>
            <span>
                <strong>${person.name}</strong>
                <small>${person.relationship}</small>
            </span>
        </div>

        ${previewRow("users", "Navn, profilbillede og bio", { can: true, why: "Altid synligt" })}
        ${previewRow("eye", "Opslag", sees.posts)}
        ${previewRow("users", "Stories", sees.story)}
        ${previewRow("map-pin", "Hvor du er", sees.location)}
        ${previewRow("heart", "Dine likes på reels", sees.likes)}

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


function renderTip() {
    document.getElementById("tip").innerHTML = `
        <p><strong>Vidste du det?</strong></p>
        <p class="tip-text">
            Selv hvis din Instagram-profil er privat, kan alle se dit
            profilbillede, brugernavn og din bio.
        </p>
    `;
}




const feedPosts = [
    { id: "p1", author: "Safiya", kind: "Reel", emoji: "⚽", text: "Kamp i aftes – vi vandt!", colors: ["#f58529", "#dd2a7b"] },
    { id: "p2", author: "Emil", kind: "Opslag", emoji: "🚲", text: "Endelig ny cykel", colors: ["#4facfe", "#00c6fb"] },
    { id: "p3", author: "Anna", kind: "Reel", emoji: "🐈", text: "Min kat har opdaget sne", colors: ["#a18cd1", "#fbc2eb"] }
];

const storyBackgrounds = [
    ["#f58529", "#dd2a7b"],
    ["#43e97b", "#38f9d7"],
    ["#30cfd0", "#330867"]
];

/* Requests waiting under the heart (notifications) */
const simRequests = {
    follow: { text: "<strong>alex_2009x</strong> vil gerne følge dig", button: "Se anmodning" },
    tag: { text: "<strong>maja</strong> har tagget dig i et opslag", button: "Se opslag" }
};

function newSimState() {
    return {
        firstTime: { like: true, story: true },  // privacy info only the first time
        liked: new Set(),
        myStory: null,
        pending: ["follow", "tag"],
        notificationsOpen: false,
        draft: null
    };
}

let sim = newSimState();
let dialogTrigger = null;


/* ---------- Dialog (pop-up from the bottom) ---------- */

function openDialog(html, trigger) {
    if (trigger) dialogTrigger = trigger;

    document.getElementById("sim-dialog-body").innerHTML = html;
    document.getElementById("sim-dialog").hidden = false;

    const first = document.querySelector("#sim-dialog-body button, #sim-dialog-body input");
    if (first) first.focus();
}

function closeScenario() {
    const dialog = document.getElementById("sim-dialog");
    if (!dialog || dialog.hidden) return;

    dialog.hidden = true;
    sim.draft = null;

    if (dialogTrigger && document.body.contains(dialogTrigger)) {
        dialogTrigger.focus();
    }
}

function showToast(text) {
    const toast = document.getElementById("sim-toast");
    toast.textContent = text;
    toast.hidden = false;

    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => { toast.hidden = true; }, 4500);
}

function dialogHeader(title) {
    return `
        <div class="sheet-header">
            <h2 id="sim-dialog-title">${title}</h2>
            <button type="button" class="sheet-close" data-sim-close aria-label="Luk">
                ${icon("x", 18)}
            </button>
        </div>
    `;
}

function choiceOptionsHTML(setting) {
    return `
        <fieldset class="scenario-options">
            <legend class="sr-only">${setting.title}</legend>
            ${setting.options.map(option => `
                <label class="scenario-option">
                    <input type="radio"
                           name="sim-choice"
                           value="${option.value}"
                           ${String(privacyState[setting.id]) === option.value ? "checked" : ""}>
                    <span>${option.label}</span>
                </label>
            `).join("")}
        </fieldset>
    `;
}

function readChoice(settingId) {
    const choice = document.querySelector('#sim-dialog input[name="sim-choice"]:checked');
    if (choice) privacyState[settingId] = parseValue(choice.value);
}


/* ---------- The feed ---------- */

function storyPreviewHTML(story, large = false) {
    const background = story.image
        ? `background-image: url('${story.image}')`
        : `background: linear-gradient(135deg, ${story.colors[0]}, ${story.colors[1]})`;

    return `
        <div class="sim-story-preview ${large ? "large" : ""}" style="${background}">
            ${story.text ? `<span class="sim-story-text">${escapeHTML(story.text)}</span>` : ""}
        </div>
    `;
}

function renderSimStories() {
    const friends = ["Safiya", "Emil", "Anna", "Jonas", "Maja"];

    document.getElementById("sim-stories").innerHTML = `
        <button type="button" class="sim-story-ring mine ${sim.myStory ? "has-story" : ""}"
                data-sim-my-story>
            <span class="sim-ring">
                <span class="avatar large" aria-hidden="true">T</span>
                ${sim.myStory ? "" : `<span class="sim-plus" aria-hidden="true">${icon("plus", 12)}</span>`}
            </span>
            <span>${sim.myStory ? "Din story" : "Ny story"}</span>
        </button>
        ${friends.map(name => `
            <span class="sim-story-ring">
                <span class="sim-ring has-story">
                    <span class="avatar large" aria-hidden="true">${name[0]}</span>
                </span>
                <span>${name}</span>
            </span>
        `).join("")}
    `;
}

function renderSimNotifications() {
    const badge = document.getElementById("sim-badge");
    badge.textContent = sim.pending.length;
    badge.hidden = sim.pending.length === 0;

    const button = document.getElementById("sim-notifications-button");
    button.setAttribute("aria-expanded", String(sim.notificationsOpen));

    const panel = document.getElementById("sim-notifications");
    panel.hidden = !sim.notificationsOpen;

    panel.innerHTML = sim.pending.length === 0
        ? `<p class="sim-empty">Ingen nye notifikationer.</p>`
        : sim.pending.map(id => `
            <div class="sim-notification">
                <span class="avatar" aria-hidden="true">${id === "follow" ? "A" : "M"}</span>
                <span>${simRequests[id].text}</span>
                <button type="button" class="scenario-button" data-sim-request="${id}">
                    ${simRequests[id].button}
                </button>
            </div>
        `).join("");
}

function renderSimFeed() {
    document.getElementById("sim-feed").innerHTML = feedPosts.map(post => {
        const liked = sim.liked.has(post.id);

        return `
            <article class="sim-post">
                <header class="sim-post-header">
                    <span class="avatar" aria-hidden="true">${post.author[0]}</span>
                    <strong>${post.author}</strong>
                    <span class="sim-post-kind">${post.kind}</span>
                </header>
                <div class="sim-post-image"
                     style="background: linear-gradient(135deg, ${post.colors[0]}, ${post.colors[1]})">
                    <span aria-hidden="true">${post.emoji}</span>
                </div>
                <div class="sim-post-actions">
                    <button type="button"
                            class="sim-like ${liked ? "liked" : ""}"
                            data-sim-like="${post.id}"
                            aria-pressed="${liked}"
                            aria-label="${liked ? "Fjern like" : "Lik"} ${post.author}s ${post.kind.toLowerCase()}">
                        ${icon("heart", 22)}
                    </button>
                </div>
                <p class="sim-post-text"><strong>${post.author}</strong> ${post.text}</p>
            </article>
        `;
    }).join("");
}

/* Called by refreshAll() whenever a setting changes */
function renderScenario() {
    if (!document.getElementById("sim-feed")) return;

    renderSimStories();
    renderSimNotifications();
    renderSimFeed();
}


/* ---------- Liking: first like on a reel shows who can see it ---------- */

function likePost(postId, button) {
    const post = feedPosts.find(p => p.id === postId);

    if (sim.liked.has(postId)) {
        sim.liked.delete(postId);
        renderSimFeed();
        return;
    }

    sim.liked.add(postId);
    renderSimFeed();

    if (post.kind === "Reel" && sim.firstTime.like) {
        sim.firstTime.like = false;
        const setting = findSetting("likes");

        openDialog(`
            ${dialogHeader("Du har liket en reel")}
            <div class="scenario-guidance">
                <strong>Dine venner kan se de reels, du liker, i fanen Venner.</strong>
                <p>Lige nu: ${setting.who()}</p>
                <p><strong>Hvem må se dine likes på reels?</strong></p>
                ${choiceOptionsHTML(setting)}
            </div>
            <div class="scenario-actions">
                <button type="button" class="scenario-button primary" data-sim-save-likes>Gem</button>
            </div>
            <p class="scenario-note">Du kan altid ændre det under Min aktivitet. Denne besked vises kun første gang.</p>
        `, button);
    }
}


/* ---------- Making and sharing a story ---------- */

function storyAudienceLine() {
    const setting = findSetting("storyAudience");
    return `
        <p class="sim-audience-line">
            ${icon("users", 15)}
            <span>${setting.who()}</span>
            <button type="button" class="text-link inline" data-sim-story-step="audience">Skift</button>
        </p>
    `;
}

function renderComposer() {
    const draft = sim.draft;

    if (draft.step === "audience") {
        const setting = findSetting("storyAudience");

        openDialog(`
            ${dialogHeader(sim.firstTime.story ? "Din første story" : "Hvem kan se din story?")}
            ${storyPreviewHTML(draft)}
            <div class="scenario-guidance">
                <strong>Hvem skal kunne se din story?</strong>
                ${choiceOptionsHTML(setting)}
                ${privacyState.storyHiddenFrom.length > 0
                    ? `<p>Skjult for ${listNames(privacyState.storyHiddenFrom)}.</p>`
                    : ""}
            </div>
            <div class="scenario-actions">
                <button type="button" class="scenario-button primary" data-sim-share>Del story</button>
                <button type="button" class="scenario-button secondary" data-sim-story-step="compose">Tilbage</button>
            </div>
            <p class="scenario-note">
                ${sim.firstTime.story ? "Denne besked vises kun første gang. " : ""}
                Du kan altid ændre det under Hvem kan se mig?
            </p>
        `);
        return;
    }

    openDialog(`
        ${dialogHeader("Ny story")}
        ${storyPreviewHTML(draft)}

        <div class="sim-composer-tools">
            <label class="scenario-button sim-file">
                ${icon("image", 16)} Vælg billede
                <input type="file" accept="image/*" data-sim-image class="sr-only">
            </label>
            <div class="sim-swatches" aria-label="Baggrund">
                ${storyBackgrounds.map((colors, index) => `
                    <button type="button"
                            class="sim-swatch"
                            data-sim-bg="${index}"
                            aria-label="Baggrund ${index + 1}"
                            aria-pressed="${!draft.image && draft.bg === index}"
                            style="background: linear-gradient(135deg, ${colors[0]}, ${colors[1]})"></button>
                `).join("")}
            </div>
        </div>

        <input type="text"
               class="people-search"
               data-sim-text
               maxlength="60"
               value="${escapeHTML(draft.text)}"
               placeholder="Skriv noget på din story…"
               aria-label="Tekst på din story">

        <p class="scenario-note">Billedet bliver kun vist her på din egen skærm – det bliver ikke sendt nogen steder.</p>

        ${sim.firstTime.story ? "" : storyAudienceLine()}

        <div class="scenario-actions">
            <button type="button" class="scenario-button primary" data-sim-story-next>Del</button>
        </div>
    `);
}

function startStory(trigger) {
    sim.draft = { step: "compose", image: null, text: "", bg: 0, colors: storyBackgrounds[0] };
    dialogTrigger = trigger;
    renderComposer();
}

function shareStory() {
    const viewers = storyViewers() || people.followers;

    sim.myStory = {
        image: sim.draft.image,
        text: sim.draft.text,
        colors: sim.draft.colors,
        who: findSetting("storyAudience").who(),
        seenBy: viewers.slice(0, 9)
    };
    sim.firstTime.story = false;

    closeScenario();
    renderSimStories();
    showToast(`Din story er delt. ${sim.myStory.who}`);
}

function showMyStory(trigger) {
    const story = sim.myStory;

    openDialog(`
        ${dialogHeader("Din story")}
        ${storyPreviewHTML(story, true)}
        <div class="scenario-guidance">
            <p class="sim-audience-line">${icon("users", 15)} <span>${story.who}</span></p>
            <p class="sim-audience-line">${icon("eye", 15)}
                <span>Set af ${story.seenBy.length > 0 ? listNames(story.seenBy) : "ingen endnu"}</span>
            </p>
        </div>
        <div class="scenario-actions">
            <button type="button" class="scenario-button" data-open-setting="storyAudience">
                Skift hvem der kan se dine stories
            </button>
            <button type="button" class="scenario-button secondary" data-sim-delete-story>Slet story</button>
        </div>
    `, trigger);
}


/* ---------- Requests: follow request and tag ---------- */

function renderRequest(id) {
    if (id === "follow") {
        const sees = whatPersonCanSee({ name: "Alex", follower: true });
        const item = (can, text) => `
            <li class="${can ? "can" : "cannot"}">${icon(can ? "check" : "x", 15)} ${text}</li>
        `;

        return `
            ${dialogHeader("Følgeanmodning")}
            <div class="person-card">
                <span class="avatar large" aria-hidden="true">A</span>
                <div>
                    <strong>alex_2009x</strong>
                    <ul class="person-facts">
                        <li>0 fælles følgere</li>
                        <li>Kontoen er 2 uger gammel</li>
                        <li>Ingen opslag</li>
                    </ul>
                </div>
            </div>
            <p class="scenario-warning">I har ingen fælles følgere. Godkend kun folk, du kender i virkeligheden.</p>
            <div class="scenario-guidance">
                <strong>Hvis du godkender, kan Alex se:</strong>
                <ul class="access-list compact">
                    ${item(sees.posts.can, "Dine opslag")}
                    ${item(sees.story.can, "Dine stories")}
                    ${item(sees.location.can, "Hvor du er")}
                    ${item(true, "Hvem du følger, og hvem der følger dig")}
                </ul>
            </div>
            <div class="scenario-actions">
                <button type="button" class="scenario-button primary" data-sim-answer="accept" data-sim-for="follow">Godkend</button>
                <button type="button" class="scenario-button" data-sim-answer="decline" data-sim-for="follow">Afvis</button>
            </div>
        `;
    }

    return `
        ${dialogHeader("Du er tagget i et opslag")}
        <div class="sim-post-image small" style="background: linear-gradient(135deg, #f6d365, #fda085)">
            <span aria-hidden="true">🎂</span>
        </div>
        <div class="scenario-guidance">
            <strong>maja har tagget dig</strong>
            <p>${privacyState.approveTags
                ? "Fordi du godkender tags, bliver opslaget først vist på din profil, hvis du siger ja."
                : "Opslaget bliver vist på din profil under Tagget, og Majas følgere kan trykke sig videre til dig."}</p>
        </div>
        <div class="scenario-actions stacked">
            <button type="button" class="scenario-button" data-sim-answer="show" data-sim-for="tag">${icon("check", 16)} Vis på min profil</button>
            <button type="button" class="scenario-button" data-sim-answer="hide" data-sim-for="tag">${icon("eye", 16)} Skjul fra min profil</button>
            <button type="button" class="scenario-button" data-sim-answer="remove" data-sim-for="tag">${icon("x", 16)} Fjern mit navn fra opslaget</button>
        </div>
        ${!privacyState.approveTags ? `
            <button type="button" class="text-link" data-open-setting="approveTags">
                Vil du selv godkende tags fremover?
            </button>` : ""}
    `;
}

const simAnswers = {
    accept: "Alex følger dig nu. Du kan altid fjerne en følger igen.",
    decline: "Anmodningen er afvist. Alex får ikke besked om det.",
    show: "Opslaget bliver vist på din profil under Tagget.",
    hide: "Opslaget er skjult fra din profil, men dit navn står stadig på Majas opslag.",
    remove: "Dit navn er fjernet fra Majas opslag."
};


/* ---------- Event handling ---------- */

function setupScenarios() {
    const screen = document.getElementById("try-screen");
    const dialog = document.getElementById("sim-dialog");

    screen.addEventListener("click", event => {
        const like = event.target.closest("[data-sim-like]");
        if (like) return likePost(like.dataset.simLike, like);

        if (event.target.closest("[data-sim-my-story]")) {
            const trigger = event.target.closest("[data-sim-my-story]");
            return sim.myStory ? showMyStory(trigger) : startStory(trigger);
        }

        if (event.target.closest("#sim-notifications-button")) {
            sim.notificationsOpen = !sim.notificationsOpen;
            return renderSimNotifications();
        }

        const request = event.target.closest("[data-sim-request]");
        if (request) return openDialog(renderRequest(request.dataset.simRequest), request);

        if (event.target.closest("#sim-reset")) {
            sim = newSimState();
            renderScenario();
            showToast("Testversionen er nulstillet. Beskederne vises igen første gang.");
        }
    });

    dialog.addEventListener("click", event => {
        if (event.target === dialog || event.target.closest("[data-sim-close]")) {
            return closeScenario();
        }

        if (event.target.closest("[data-sim-save-likes]")) {
            readChoice("likes");
            closeScenario();
            refreshAll();
            return showToast(findSetting("likes").who());
        }

        const background = event.target.closest("[data-sim-bg]");
        if (background) {
            sim.draft.image = null;
            sim.draft.bg = Number(background.dataset.simBg);
            sim.draft.colors = storyBackgrounds[sim.draft.bg];
            return renderComposer();
        }

        const step = event.target.closest("[data-sim-story-step]");
        if (step) {
            sim.draft.step = step.dataset.simStoryStep;
            return renderComposer();
        }

        if (event.target.closest("[data-sim-story-next]")) {
            if (sim.firstTime.story) {
                sim.draft.step = "audience";
                return renderComposer();
            }
            return shareStory();
        }

        if (event.target.closest("[data-sim-share]")) {
            readChoice("storyAudience");
            refreshAll();
            return shareStory();
        }

        if (event.target.closest("[data-sim-delete-story]")) {
            sim.myStory = null;
            closeScenario();
            renderSimStories();
            return showToast("Din story er slettet.");
        }

        const answer = event.target.closest("[data-sim-answer]");
        if (answer) {
            sim.pending = sim.pending.filter(id => id !== answer.dataset.simFor);
            closeScenario();
            renderSimNotifications();
            showToast(simAnswers[answer.dataset.simAnswer]);
        }
    });

    /* story text and picture */
    dialog.addEventListener("input", event => {
        if (!event.target.matches("[data-sim-text]")) return;

        sim.draft.text = event.target.value;
        const preview = dialog.querySelector(".sim-story-text");

        if (preview) {
            preview.textContent = sim.draft.text;
        } else if (sim.draft.text) {
            dialog.querySelector(".sim-story-preview").insertAdjacentHTML(
                "beforeend",
                `<span class="sim-story-text">${escapeHTML(sim.draft.text)}</span>`
            );
        }
    });

    dialog.addEventListener("change", event => {
        if (!event.target.matches("[data-sim-image]")) return;

        const file = event.target.files[0];
        if (!file || !file.type.startsWith("image/")) return;

        // a local preview only - the picture never leaves the browser
        sim.draft.image = URL.createObjectURL(file);
        renderComposer();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !dialog.hidden) closeScenario();
    });
}


const helpTopics = [
    {
        keywords: ["privat", "offentlig", "profil", "konto", "følgere", "opslag"],
        title: "Privat eller offentlig profil",
        text: "En privat profil betyder, at du selv godkender nye følgere.",
        setting: "privateAccount"
    },
    {
        keywords: ["lokation", "placering", "sted", "gps", "kort", "map", "hvor", "adresse"],
        title: "Hvem kan se, hvor jeg er?",
        text: "Du kan dele din placering med udvalgte venner på kortet – eller med ingen.",
        setting: "locationAudience"
    },
    {
        keywords: ["story", "stories", "historie", "nære", "venner", "dele", "skjul", "udelukke"],
        title: "Hvem kan se mine stories?",
        text: "Vælg mellem alle følgere og nære venner, og skjul dem altid for bestemte personer.",
        setting: "storyAudience"
    },
    {
        keywords: ["tag", "tags", "tagge", "tagget", "omtale", "nævne", "billeder"],
        title: "Hvem må tagge mig?",
        text: "Bestem om alle, kun personer du følger, eller ingen må tagge dig.",
        setting: "tags"
    },
    {
        keywords: ["godkend", "fjern", "skjul", "tagget", "billede", "profil"],
        title: "Godkend, skjul eller fjern tags",
        text: "Vælg selv, hvilke opslag du er tagget i, der vises på din profil.",
        setting: "approveTags"
    },
    {
        keywords: ["aktiv", "online", "aktivitet", "status", "sidst"],
        title: "Kan andre se, når jeg er online?",
        text: "Du kan slå din aktivitetsstatus fra, så ingen kan se, når du er online.",
        setting: "activityStatus"
    },
    {
        keywords: ["like", "likes", "reels", "synes godt", "hjerte", "kommentar", "venner", "fanen"],
        title: "Hvem kan se mine likes?",
        text: "Dine likes på reels kan vises for dine venner. Det kan du slå fra.",
        setting: "likes"
    },
    {
        keywords: ["følgeanmodning", "anmodning", "ukendt", "fremmed", "følger", "godkende"],
        title: "En jeg ikke kender vil følge mig",
        text: "Med en privat profil skal du godkende nye følgere. Tjek fælles følgere først.",
        setting: "privateAccount"
    },
    {
        keywords: ["forældre", "mor", "far", "tilsyn", "overvågning", "familie"],
        title: "Hvad kan mine forældre se?",
        text: "Med tilsyn kan de fx se, hvem du følger – men ikke dine beskeder.",
        screen: "family-screen"
    },
    {
        keywords: ["data", "persondata", "ryd", "slet", "sælge", "deles", "annoncer", "reklamer", "download"],
        title: "Hvad ved Instagram om mig?",
        text: "Se kort, hvad Instagram bruger dine oplysninger til, og hvad 'ryd' betyder.",
        screen: "family-screen"
    }
];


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
    const setting = topic.setting ? findSetting(topic.setting) : null;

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

    container.innerHTML = results.map(topic => {
        const link = topic.setting
            ? `data-open-setting="${topic.setting}"`
            : `data-open-screen="${topic.screen}"`;

        return `
            <button type="button" class="help-result" ${link}>
                <strong class="help-title">${topic.title}</strong>
                <span class="help-text">${topic.text}</span>
                <span class="help-link">${topic.setting ? "Gå til indstillingen" : "Læs mere"} ›</span>
            </button>
        `;
    }).join("");
}

function setupSearch() {
    const search = document.getElementById("search");

    search.addEventListener("input", () => {
        renderHelpResults(search.value);
    });
}


function initialisePrototype() {
    renderIcons();

    setupNavigation();
    setupSettings();
    setupLinks();
    setupProfilePreview();
    setupPeopleSheet();
    setupScenarios();
    setupSearch();

    renderTip();
    refreshAll();
    renderHelpResults();

    showScreen("home-screen");
}

document.addEventListener(
    "DOMContentLoaded",
    initialisePrototype
);
