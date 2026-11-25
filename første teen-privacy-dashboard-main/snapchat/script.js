"use strict";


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

/* The test user's Snapchat friends - used to show real
   names instead of only "Til/Fra" */
const friends = makeTestPeople(120);

const privacyState = {
    locationAudience: "none",          
    locationSelected: ["Safiya", "Anna"],
    locationExcluded: ["Jonas"],
    storyAudience: "friends",
    storyHiddenFrom: ["Jonas"],
    contactAudience: "friends",
    findFriends: false,
    hideHome: false          
};


const audiences = {
    stranger: {
        name: "Alex",
        relationship: "Ikke din ven og ikke i dine kontakter",
        friend: false,
        contact: false
    },
    contact: {
        name: "Mads",
        relationship: "I dine telefonkontakter, men ikke din ven",
        friend: false,
        contact: true
    },
    emil: {
        name: "Emil",
        relationship: "En af dine Snapchat-venner",
        friend: true,
        contact: true
    },
    jonas: {
        name: "Jonas",
        relationship: "En af dine Snapchat-venner",
        friend: true,
        contact: false
    },
    sofia: {
        name: "Safiya",
        relationship: "Din bedste ven",
        friend: true,
        contact: true
    }
};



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
        <path d="M9 18h6M10 22h4"/><path d="M9 15 C7 13.5 6 12 6 10 a6 6 0 0 1 12 0 c0 2-1 3.5-3 5 l-.5 3h-5Z"/>`,

    search: `<circle cx="11" cy="11" r="7"/> <path d="m20 20-4-4"/>`,

    message: `<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>`,

    "user-plus": `<circle cx="9" cy="8" r="3"/> <path d="M3 20v-2a6 6 0 0 1 12 0v2"/> <path d="M19 8v6M16 11h6"/>`,

    home: `<path d="M3 11 12 4l9 7"/> <path d="M5 10v10h14V10"/>`,

    check: `<path d="m5 12 4 4L19 6"/>`,

    x: `<path d="M18 6 6 18M6 6l12 12"/>`,

    plus: `<path d="M12 5v14M5 12h14"/>`,

    image: `<rect x="3" y="5" width="18" height="14" rx="2"/> <circle cx="9" cy="10" r="2"/> <path d="m21 17-5-5-8 8"/>`,

    send: `<path d="M22 2 11 13"/> <path d="M22 2 15 22l-4-9-9-4z"/>`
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
    "location-screen": "Min placering",
    "story-screen": "Mine Stories",
    "contact-screen": "Kontakt og venner",
    "family-screen": "Forældre og data",
    "overview-screen": "Se som andre og få hjælp",
    "try-screen": "Testversion af Snapchat"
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



const settingsData = [
    {
        id: "locationAudience",
        title: "Hvem kan se, hvor du er?",
        description: "Bestem hvem der kan se dig på Snap Map.",
        explanation:
            "Snap Map viser dine venner, hvor du er, når du bruger appen. " +
            "Vælger du Ingen, er du usynlig – det kalder Snapchat Ghost Mode.",
        icon: "map-pin",
        chipLabel: "Placering",
        options: [
            { value: "none", label: "Ingen (Ghost Mode)", short: "Ingen", safe: true },
            { value: "selected", label: "Kun udvalgte venner", short: "Udvalgte venner", safe: true },
            { value: "except", label: "Alle venner undtagen…", short: "Venner undtagen nogle" },
            { value: "friends", label: "Alle mine venner", short: "Alle venner" }
        ],
        picker: () => {
            if (privacyState.locationAudience === "selected") {
                return {
                    key: "locationSelected",
                    label: "Vælg hvem der må se, hvor du er:",
                    people: friends
                };
            }
            if (privacyState.locationAudience === "except") {
                return {
                    key: "locationExcluded",
                    label: "Vælg hvem der IKKE må se, hvor du er:",
                    people: friends
                };
            }
            return null;
        },
        category: "location",
        viewers: () => locationViewers(),
        who: () => {
            const viewers = locationViewers();
            const excluded = privacyState.locationExcluded;

            switch (privacyState.locationAudience) {
                case "selected":
                    return viewers.length === 0
                        ? "Ingen – du har ikke valgt nogen endnu."
                        : `${listNames(viewers)} kan se, hvor du er.`;

                case "except":
                    return excluded.length === 0
                        ? `Alle dine ${friends.length} venner kan se, hvor du er.`
                        : `Alle dine venner undtagen ${listNames(excluded)} kan se, hvor du er (${viewers.length} personer).`;

                case "friends":
                    return `Alle dine ${friends.length} venner kan se, hvor du er.`;

                default:
                    return "Ingen kan se, hvor du er.";
            }
        }
    },

    {
        id: "storyAudience",
        title: "Hvem kan se din Story?",
        description: "Bestem hvem af dine venner der ser din Story.",
        explanation:
            "Du kan skjule din Story for bestemte venner. De får ikke besked om det.",
        icon: "eye",
        chipLabel: "Story",
        options: [
            { value: "friends", label: "Alle mine venner", short: "Alle venner" },
            { value: "custom", label: "Alle undtagen…", short: "Skjult for nogle", safe: true }
        ],
        picker: () => privacyState.storyAudience === "custom"
            ? {
                key: "storyHiddenFrom",
                label: "Skjul din Story for:",
                people: friends
            }
            : null,
        category: "story",
        viewers: () => storyViewers(),
        who: () => {
            const hidden = privacyState.storyHiddenFrom;

            return privacyState.storyAudience === "custom" && hidden.length > 0
                ? `Alle dine ${friends.length} venner undtagen ${listNames(hidden)} kan se din Story.`
                : `Alle dine ${friends.length} venner kan se din Story.`;
        }
    },

    {
        id: "contactAudience",
        title: "Hvem kan skrive til dig?",
        description: "Bestem hvem der kan sende dig snaps og beskeder.",
        explanation:
            "Vælger du kun venner, kan folk du ikke kender, ikke skrive til dig.",
        icon: "message",
        chipLabel: "Beskeder",
        options: [
            { value: "friends", label: "Kun mine venner", short: "Kun venner", safe: true },
            { value: "friendsContacts", label: "Venner og telefonkontakter", short: "Venner og kontakter" }
        ],
        category: "contact",
        viewers: () => privacyState.contactAudience === "friends" ? friends : null,
        who: () => privacyState.contactAudience === "friends"
            ? `Kun dine ${friends.length} venner kan skrive og sende snaps til dig.`
            : "Dine venner og folk i dine telefonkontakter kan skrive til dig."
    },

    {
        id: "findFriends",
        title: "Bliv foreslået til andre",
        description: "Bestem om du vises under Quick Add hos andre.",
        explanation:
            "Quick Add foreslår dig til folk, du fx har fælles venner med. " +
            "Slår du det fra, bliver det sværere for fremmede at finde dig.",
        icon: "user-plus",
        chipLabel: "Quick Add",
        options: [
            { value: "false", label: "Fra", short: "Skjult", safe: true },
            { value: "true", label: "Til", short: "Synlig" }
        ],
        category: "contact",
        who: () => privacyState.findFriends
            ? "Du kan blive foreslået til folk, du ikke kender."
            : "Du bliver ikke foreslået til andre."
    }
];

/* Which friends can see the Story right now? */
function storyViewers() {
    return privacyState.storyAudience === "custom"
        ? friends.filter(name => !privacyState.storyHiddenFrom.includes(name))
        : friends;
}

/* Which friends can see the location right now? */
function locationViewers() {
    switch (privacyState.locationAudience) {
        case "friends":
            return friends;
        case "except":
            return friends.filter(name => !privacyState.locationExcluded.includes(name));
        case "selected":
            return privacyState.locationSelected;
        default:
            return [];
    }
}




let expandedSetting = null;

function getCurrentOption(setting) {
    const current = String(privacyState[setting.id]);
    return setting.options.find(option => option.value === current);
}

function getSettingLabel(setting) {
    const option = getCurrentOption(setting);
    return option ? option.label : String(privacyState[setting.id]);
}

function getStatusClass(setting) {
    const option = getCurrentOption(setting);
    return option && option.safe ? "status-safe" : "status-open";
}

/* - Works for 5 or 500 people:
   - chosen people are shown as removable chips at the top
   - without a search: a few suggestions (best friends / recent)
   - with a search: matching names */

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
                        ${getCurrentOption(setting).short || getSettingLabel(setting)}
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
    const containers = {
        location: "location-settings",
        story: "story-settings",
        contact: "contact-settings"
    };

    Object.entries(containers).forEach(([category, containerId]) => {
        document.getElementById(containerId).innerHTML =
            settingsData
                .filter(setting => setting.category === category)
                .map(createSettingHTML)
                .join("");
    });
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
    renderProposals();
    updateSummary();
    renderPrivacyPreview();
    renderScenario();

    restoreFocus(focus);
}

function setupSettings() {
    /* open / close a setting */
    document.addEventListener("click", event => {
        const button = event.target.closest("[data-expand]");

        if (!button) return;

        const id = button.dataset.expand;

        expandedSetting =
            expandedSetting === id ? null : id;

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
    location: "location-screen",
    story: "story-screen",
    contact: "contact-screen"
};

function openSetting(id) {
    const setting = findSetting(id);

    if (!setting) return;

    const screenId = settingScreens[setting.category];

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


/* ===================================================
   8. PRIVACY SUMMARY (home screen)
   =================================================== */

function updateSummary() {
    const locationSetting = findSetting("locationAudience");
    const isHidden = locationViewers().length === 0;

    const status = document.getElementById("location-status");
    status.textContent = isHidden ? "Du er usynlig på kortet" : "Du deler din placering";
    status.className = isHidden ? "status-text safe" : "status-text open";

    document.getElementById("location-who").textContent = locationSetting.who();

    document.getElementById("location-status-icon")
        .classList.toggle("open", !isHidden);

    document.getElementById("summary-text").textContent =
        "Dine vigtigste valg lige nu. Tryk på et for at ændre det.";

    document.getElementById("summary-chips").innerHTML =
        settingsData.map(setting => {
            const option = getCurrentOption(setting);

            return `
                <button type="button"
                        class="chip ${getStatusClass(setting)}"
                        data-open-setting="${setting.id}">
                    ${icon(setting.icon, 15)}
                    ${setting.chipLabel}: ${option.short || option.label}
                </button>
            `;
        }).join("");
}



const recentLookers = [
    { time: "for 20 minutter siden" },
    { time: "for 2 timer siden" },
    { time: "i går" }
];

function renderProposals() {
    const viewers = locationViewers();

    const lookers = viewers.slice(0, recentLookers.length).map((name, index) => `
        <li>
            <span class="avatar" aria-hidden="true">${name[0]}</span>
            <span><strong>${name}</strong> kiggede ${recentLookers[index].time}</span>
        </li>
    `).join("");

    document.getElementById("location-proposals").innerHTML = `
        <div class="setting-item">
            <button type="button"
                    class="setting-button"
                    data-toggle-home
                    aria-pressed="${privacyState.hideHome}">

                <span class="setting-icon">${icon("home", 18)}</span>

                <span class="setting-info">
                    <strong class="setting-title">Skjul mit hjem på kortet</strong>
                    <span class="setting-description">
                        Når du er hjemme, kan ingen se, hvor du er.
                    </span>
                </span>

                <span class="setting-value">
                    <span class="status-pill ${privacyState.hideHome ? "status-safe" : "status-open"}">
                        ${privacyState.hideHome ? "Til" : "Fra"}
                    </span>
                </span>
            </button>
        </div>

        <div class="setting-item proposal-lookers">
            <div class="setting-info">
                <strong class="setting-title">Hvem har kigget på, hvor du er?</strong>
                ${viewers.length === 0
                    ? `<span class="setting-description">Ingen kan se din placering lige nu – så ingen har kigget.</span>`
                    : `<ul class="lookers-list">${lookers}</ul>`}
            </div>
        </div>
    `;
}

function setupProposals() {
    document.getElementById("location-proposals")
        .addEventListener("click", event => {
            if (!event.target.closest("[data-toggle-home]")) return;

            privacyState.hideHome = !privacyState.hideHome;
            renderProposals();
        });
}




function whatPersonCanSee(person) {
    const canSeeLocation = locationViewers().includes(person.name);

    const hiddenFromStory =
        privacyState.storyAudience === "custom" &&
        privacyState.storyHiddenFrom.includes(person.name);

    let storyWhy = "";
    if (!person.friend) storyWhy = "I er ikke venner";
    else if (hiddenFromStory) storyWhy = "Du har skjult den for ham/hende";

    const canContact =
        person.friend ||
        (privacyState.contactAudience === "friendsContacts" && person.contact);

    return {
        location: {
            can: canSeeLocation,
            why: !canSeeLocation && privacyState.locationAudience === "none" ? "Ghost Mode" : ""
        },
        story: { can: storyWhy === "", why: storyWhy },
        contact: { can: canContact, why: canContact ? "" : "Kun dine venner må skrive" },
        quickAdd: {
            can: !person.friend && privacyState.findFriends,
            why: person.friend ? "I er allerede venner" : ""
        }
    };
}

function previewRow(iconName, label, result, yes = "Kan se", no = "Kan ikke se") {
    return `
        <div class="preview-result">
            <span>${icon(iconName, 17)} ${label}</span>
            <strong class="${result.can ? "can-see" : "cannot-see"}">
                ${result.can ? yes : no}
                ${result.why ? `<small>${result.why}</small>` : ""}
            </strong>
        </div>
    `;
}

function renderPrivacyPreview() {
    const person = audiences[document.getElementById("audience-select").value];
    const sees = whatPersonCanSee(person);

    document.getElementById("privacy-preview").innerHTML = `
        <div class="preview-person">
            <span class="avatar large" aria-hidden="true">${person.name[0]}</span>
            <span>
                <strong>${person.name}</strong>
                <small>${person.relationship}</small>
            </span>
        </div>

        ${previewRow("map-pin", "Hvor du er", sees.location)}
        ${previewRow("eye", "Din Story", sees.story)}
        ${previewRow("message", "Skrive til dig", sees.contact, "Kan skrive", "Kan ikke skrive")}
        ${previewRow("user-plus", "Få dig foreslået", sees.quickAdd, "Ja", "Nej")}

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




const snapBackgrounds = [
    ["#fffc00", "#ffb800"],
    ["#43e97b", "#38f9d7"],
    ["#30cfd0", "#330867"]
];

/* Friends who share their location with the test user (shown on the map) */
const mapFriends = [
    { name: "Safiya", top: 28, left: 22 },
    { name: "Emil", top: 62, left: 70 },
    { name: "Anna", top: 40, left: 78 }
];

function newSimState() {
    return {
        firstTime: { story: true, map: true },  // privacy info only the first time
        draft: { image: null, text: "", bg: 0, colors: snapBackgrounds[0] },
        sendTo: { story: true, friends: [] },
        sendStep: "choose",
        myStory: null,
        friendRequest: true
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


/* ---------- Camera: make a snap ---------- */

function snapPreviewHTML(snap, large = false) {
    const background = snap.image
        ? `background-image: url('${snap.image}')`
        : `background: linear-gradient(160deg, ${snap.colors[0]}, ${snap.colors[1]})`;

    return `
        <div class="sim-story-preview ${large ? "large" : ""}" style="${background}">
            ${snap.text ? `<span class="sim-story-text">${escapeHTML(snap.text)}</span>` : ""}
        </div>
    `;
}

function renderCamera() {
    const draft = sim.draft;

    document.getElementById("sim-camera").innerHTML = `
        ${snapPreviewHTML(draft)}

        <div class="sim-composer-tools">
            <label class="scenario-button sim-file">
                ${icon("image", 16)} Vælg billede
                <input type="file" accept="image/*" data-sim-image class="sr-only">
            </label>
            <div class="sim-swatches" aria-label="Baggrund">
                ${snapBackgrounds.map((colors, index) => `
                    <button type="button"
                            class="sim-swatch"
                            data-sim-bg="${index}"
                            aria-label="Baggrund ${index + 1}"
                            aria-pressed="${!draft.image && draft.bg === index}"
                            style="background: linear-gradient(160deg, ${colors[0]}, ${colors[1]})"></button>
                `).join("")}
            </div>
        </div>

        <input type="text"
               class="people-search"
               data-sim-text
               maxlength="60"
               value="${escapeHTML(draft.text)}"
               placeholder="Skriv noget på din snap…"
               aria-label="Tekst på din snap">

        <p class="scenario-note">Billedet bliver kun vist her på din egen skærm – det bliver ikke sendt nogen steder.</p>

        <button type="button" class="scenario-button primary sim-send" data-sim-send>
            ${icon("send", 16)} Send til…
        </button>
    `;
}

function renderSimExtras() {
    document.getElementById("sim-badge").hidden = !sim.friendRequest;

    document.getElementById("sim-my-story").innerHTML = sim.myStory
        ? `
            <button type="button" class="sim-story-tile" data-sim-my-story>
                ${snapPreviewHTML(sim.myStory)}
                <span><strong>Min Story</strong><small>Tryk for at se, hvem der kan se den</small></span>
            </button>
        `
        : "";
}

/* Called by refreshAll() whenever a setting changes */
function renderScenario() {
    if (!document.getElementById("sim-camera")) return;

    renderSimExtras();
}


/* ---------- Send to: Story and/or friends ---------- */

function renderSendDialog() {
    const story = findSetting("storyAudience");

    if (sim.sendStep === "audience") {
        openDialog(`
            ${dialogHeader("Din første Story")}
            ${snapPreviewHTML(sim.draft)}
            <div class="scenario-guidance">
                <strong>Hvem skal kunne se din Story?</strong>
                ${choiceOptionsHTML(story)}
                <p>Du kan vælge personerne under Mine Stories.</p>
            </div>
            <div class="scenario-actions">
                <button type="button" class="scenario-button primary" data-sim-send-now>Del Story</button>
                <button type="button" class="scenario-button secondary" data-sim-send-step="choose">Tilbage</button>
            </div>
            <p class="scenario-note">Denne besked vises kun første gang.</p>
        `);
        return;
    }

    const quickFriends = friends.slice(0, 6);

    openDialog(`
        ${dialogHeader("Send til…")}

        <button type="button"
                class="person-row sim-send-option"
                data-sim-toggle-story
                aria-pressed="${sim.sendTo.story}">
            <span class="setting-icon">${icon("eye", 16)}</span>
            <span class="person-name">
                <strong>Min Story</strong>
                ${sim.firstTime.story ? "" : `<small>${story.who()}</small>`}
            </span>
            <span class="row-check" aria-hidden="true">${icon(sim.sendTo.story ? "check" : "plus", 16)}</span>
        </button>

        <p class="people-results-label">Venner</p>
        <ul class="people-results">
            ${quickFriends.map(name => {
                const chosen = sim.sendTo.friends.includes(name);
                return `
                    <li>
                        <button type="button"
                                class="person-row"
                                data-sim-toggle-friend="${name}"
                                aria-pressed="${chosen}">
                            <span class="avatar" aria-hidden="true">${name[0]}</span>
                            <span class="person-name">${name}</span>
                            <span class="row-check" aria-hidden="true">${icon(chosen ? "check" : "plus", 16)}</span>
                        </button>
                    </li>
                `;
            }).join("")}
        </ul>

        <div class="scenario-actions">
            <button type="button" class="scenario-button primary" data-sim-send-next>
                ${icon("send", 16)} Send
            </button>
        </div>
    `);
}

function sendSnap() {
    const parts = [];

    if (sim.sendTo.story) {
        sim.myStory = {
            image: sim.draft.image,
            text: sim.draft.text,
            colors: sim.draft.colors,
            who: findSetting("storyAudience").who(),
            seenBy: storyViewers().slice(0, 9)
        };
        sim.firstTime.story = false;
        parts.push(`Din Story er delt. ${sim.myStory.who}`);
    }

    if (sim.sendTo.friends.length > 0) {
        parts.push(`Snap sendt til ${listNames(sim.sendTo.friends)}.`);
    }

    closeScenario();
    sim.sendTo = { story: true, friends: [] };
    sim.sendStep = "choose";
    renderSimExtras();
    showToast(parts.join(" "));
}

function showMyStory(trigger) {
    const story = sim.myStory;

    openDialog(`
        ${dialogHeader("Min Story")}
        ${snapPreviewHTML(story, true)}
        <div class="scenario-guidance">
            <p class="sim-audience-line">${icon("users", 15)} <span>${story.who}</span></p>
            <p class="sim-audience-line">${icon("eye", 15)}
                <span>Set af ${story.seenBy.length > 0 ? listNames(story.seenBy) : "ingen endnu"}</span>
            </p>
        </div>
        <div class="scenario-actions">
            <button type="button" class="scenario-button" data-open-setting="storyAudience">
                Skift hvem der kan se din Story
            </button>
            <button type="button" class="scenario-button secondary" data-sim-delete-story>Slet</button>
        </div>
    `, trigger);
}


/* ---------- Snap Map: first visit asks who can see you ---------- */

function renderMap() {
    const setting = findSetting("locationAudience");

    if (sim.firstTime.map) {
        openDialog(`
            ${dialogHeader("Snap Map")}
            <div class="scenario-guidance">
                <strong>Hvem må se, hvor du er?</strong>
                <p>På kortet kan dine venner se, hvor du er, når du bruger appen.</p>
                ${choiceOptionsHTML(setting)}
                <p>Du kan vælge personerne under Min placering.</p>
            </div>
            <div class="scenario-actions">
                <button type="button" class="scenario-button primary" data-sim-save-map>Gem og åbn kortet</button>
            </div>
            <p class="scenario-note">Denne besked vises kun første gang.</p>
        `);
        return;
    }

    const hidden = locationViewers().length === 0;

    openDialog(`
        ${dialogHeader("Snap Map")}
        <div class="sim-map" role="img" aria-label="Kort med dine venners placering">
            ${mapFriends.map(friend => `
                <span class="sim-map-pin" style="top: ${friend.top}%; left: ${friend.left}%">
                    <span class="avatar large" aria-hidden="true">${friend.name[0]}</span>
                    <small>${friend.name}</small>
                </span>
            `).join("")}
            <span class="sim-map-pin me ${hidden ? "ghost" : ""}" style="top: 50%; left: 45%">
                <span class="avatar large" aria-hidden="true">${hidden ? icon("ghost", 22) : "T"}</span>
                <small>${hidden ? "Du (usynlig)" : "Dig"}</small>
            </span>
        </div>
        <div class="scenario-guidance">
            <p class="sim-audience-line">${icon("map-pin", 15)} <span>${setting.who()}</span></p>
        </div>
        <div class="scenario-actions">
            <button type="button" class="scenario-button" data-open-setting="locationAudience">
                Skift hvem der kan se dig
            </button>
        </div>
    `);
}


/* ---------- Friend request from someone unknown ---------- */

function renderFriendRequest() {
    if (!sim.friendRequest) {
        return `
            ${dialogHeader("Tilføj venner")}
            <p class="sim-empty">Ingen nye venneanmodninger.</p>
        `;
    }

    const sees = whatPersonCanSee({ name: "Alex", friend: true, contact: false });
    const canSeeLocation =
        privacyState.locationAudience === "friends" ||
        privacyState.locationAudience === "except";

    const item = (can, text) => `
        <li class="${can ? "can" : "cannot"}">${icon(can ? "check" : "x", 15)} ${text}</li>
    `;

    return `
        ${dialogHeader("Venneanmodning")}
        <div class="person-card">
            <span class="avatar large" aria-hidden="true">A</span>
            <div>
                <strong>alex.snaps09</strong>
                <ul class="person-facts">
                    <li>0 fælles venner</li>
                    <li>Ikke i dine kontakter</li>
                    <li>Fandt dig via Quick Add</li>
                </ul>
            </div>
        </div>
        <p class="scenario-warning">I har ingen fælles venner. Tilføj kun folk, du kender i virkeligheden.</p>
        <div class="scenario-guidance">
            <strong>Hvis du siger ja, kan Alex:</strong>
            <ul class="access-list compact">
                ${item(sees.story.can, "Se din Story")}
                ${item(sees.contact.can, "Skrive og sende snaps til dig")}
                ${item(canSeeLocation, "Se hvor du er på Snap Map")}
            </ul>
        </div>
        <div class="scenario-actions">
            <button type="button" class="scenario-button primary" data-sim-answer="accept">Tilføj</button>
            <button type="button" class="scenario-button" data-sim-answer="decline">Ignorer</button>
        </div>
    `;
}

const simAnswers = {
    accept: "Alex er nu din ven. Du kan altid fjerne en ven igen.",
    decline: "Anmodningen er ignoreret. Alex får ikke besked om det."
};


/* ---------- Event handling ---------- */

function setupScenarios() {
    const screen = document.getElementById("try-screen");
    const dialog = document.getElementById("sim-dialog");

    renderCamera();

    screen.addEventListener("click", event => {
        const background = event.target.closest("[data-sim-bg]");
        if (background) {
            sim.draft.image = null;
            sim.draft.bg = Number(background.dataset.simBg);
            sim.draft.colors = snapBackgrounds[sim.draft.bg];
            return renderCamera();
        }

        const send = event.target.closest("[data-sim-send]");
        if (send) {
            dialogTrigger = send;
            sim.sendStep = "choose";
            return renderSendDialog();
        }

        const map = event.target.closest("[data-sim-map]");
        if (map) {
            dialogTrigger = map;
            return renderMap();
        }

        const requests = event.target.closest("[data-sim-requests]");
        if (requests) return openDialog(renderFriendRequest(), requests);

        const myStory = event.target.closest("[data-sim-my-story]");
        if (myStory) return showMyStory(myStory);

        if (event.target.closest("#sim-reset")) {
            sim = newSimState();
            renderCamera();
            renderSimExtras();
            showToast("Testversionen er nulstillet. Beskederne vises igen første gang.");
        }
    });

    dialog.addEventListener("click", event => {
        if (event.target === dialog || event.target.closest("[data-sim-close]")) {
            return closeScenario();
        }

        if (event.target.closest("[data-sim-toggle-story]")) {
            sim.sendTo.story = !sim.sendTo.story;
            return renderSendDialog();
        }

        const friend = event.target.closest("[data-sim-toggle-friend]");
        if (friend) {
            const name = friend.dataset.simToggleFriend;
            sim.sendTo.friends = sim.sendTo.friends.includes(name)
                ? sim.sendTo.friends.filter(person => person !== name)
                : [...sim.sendTo.friends, name];
            return renderSendDialog();
        }

        if (event.target.closest("[data-sim-send-next]")) {
            if (!sim.sendTo.story && sim.sendTo.friends.length === 0) {
                return showToast("Vælg Min Story eller mindst én ven.");
            }
            if (sim.sendTo.story && sim.firstTime.story) {
                sim.sendStep = "audience";
                return renderSendDialog();
            }
            return sendSnap();
        }

        const step = event.target.closest("[data-sim-send-step]");
        if (step) {
            sim.sendStep = step.dataset.simSendStep;
            return renderSendDialog();
        }

        if (event.target.closest("[data-sim-send-now]")) {
            readChoice("storyAudience");
            refreshAll();
            return sendSnap();
        }

        if (event.target.closest("[data-sim-save-map]")) {
            readChoice("locationAudience");
            sim.firstTime.map = false;
            refreshAll();
            return renderMap();
        }

        if (event.target.closest("[data-sim-delete-story]")) {
            sim.myStory = null;
            closeScenario();
            renderSimExtras();
            return showToast("Din Story er slettet.");
        }

        const answer = event.target.closest("[data-sim-answer]");
        if (answer) {
            sim.friendRequest = false;
            closeScenario();
            renderSimExtras();
            showToast(simAnswers[answer.dataset.simAnswer]);
        }
    });

    /* snap text and picture */
    screen.addEventListener("input", event => {
        if (!event.target.matches("[data-sim-text]")) return;

        sim.draft.text = event.target.value;
        const preview = screen.querySelector("#sim-camera .sim-story-text");

        if (preview) {
            preview.textContent = sim.draft.text;
        } else if (sim.draft.text) {
            screen.querySelector("#sim-camera .sim-story-preview").insertAdjacentHTML(
                "beforeend",
                `<span class="sim-story-text">${escapeHTML(sim.draft.text)}</span>`
            );
        }
    });

    screen.addEventListener("change", event => {
        if (!event.target.matches("[data-sim-image]")) return;

        const file = event.target.files[0];
        if (!file || !file.type.startsWith("image/")) return;

        // a local preview - the picture never leaves the browser
        sim.draft.image = URL.createObjectURL(file);
        renderCamera();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !dialog.hidden) closeScenario();
    });
}



const helpTopics = [
    {
        keywords: ["lokation", "placering", "kort", "snap map", "gps", "ghost", "usynlig", "hvor"],
        title: "Hvem kan se, hvor jeg er?",
        text: "Vælg hvem der kan se dig på Snap Map – fx kun udvalgte venner eller ingen.",
        setting: "locationAudience"
    },
    {
        keywords: ["hjem", "hjemme", "adresse", "bopæl", "kigget", "stalke", "stalket"],
        title: "Kan andre se, hvor jeg bor?",
        text: "Se idéerne til at skjule dit hjem, og hvem der har kigget på din placering.",
        screen: "location-screen"
    },
    {
        keywords: ["story", "stories", "historie", "dele", "billede", "billeder", "skjul"],
        title: "Hvem kan se min Story?",
        text: "Del med alle dine venner, eller skjul din Story for bestemte personer.",
        setting: "storyAudience"
    },
    {
        keywords: ["kontakt", "snap", "chat", "besked", "beskeder", "skrive", "fremmede"],
        title: "Hvem kan skrive til mig?",
        text: "Bestem om kun venner eller også dine telefonkontakter kan skrive til dig.",
        setting: "contactAudience"
    },
    {
        keywords: ["find", "finde", "venner", "forslag", "foreslået", "quick add", "ukendt", "anmodning"],
        title: "Kan fremmede finde mig?",
        text: "Quick Add kan foreslå dig til andre. Det kan du slå fra.",
        setting: "findFriends"
    },
    {
        keywords: ["forældre", "mor", "far", "familiecenter", "familie", "overvågning"],
        title: "Hvad kan mine forældre se?",
        text: "I Familiecenter kan de fx se din venneliste – men ikke dine beskeder.",
        screen: "family-screen"
    },
    {
        keywords: ["data", "persondata", "ryd", "slet", "samtale", "sælge", "deles", "annoncer", "download"],
        title: "Hvad ved Snapchat om mig?",
        text: "Se kort, hvad Snapchat bruger dine oplysninger til, og hvad 'ryd' betyder.",
        screen: "family-screen"
    }
];


/* SEARCH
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
    setupProposals();
    setupPrivacyPreview();
    setupPeopleSheet();
    setupScenarios();
    setupSearch();

    refreshAll();
    renderHelpResults();

    showScreen("home-screen");
}

document.addEventListener(
    "DOMContentLoaded",
    initialisePrototype
);
