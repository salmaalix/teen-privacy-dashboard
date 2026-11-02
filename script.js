const icons = {
    eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" r="3"/>',
    shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"></>',
    lightbulb: '<path d="M9 18h6M10 22h4M9 14a6 6 0 1 1 6 0c-1 1-1 2-1 4h-4c0-2 0-3-1-4Z"/>',
    search:'<circle cx="11" r="8"/><path d="m21 21-4.35-4.35"/>',
    lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6>M9 3v15M15 6v15"/>',
    users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"/>',
    message:'<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5a0 9 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 3a8.5 8.5 0 0 1 8.5 8.5Z/>',
    tag:'<path d="M20 13 13 20a2 2 0 0 1-3 0l-7-7V4h9l8 8a2 2 0 0 1 0 1Z"/><circle cx="7.5" cy="8" r="1"/>',
};

function icon(name){
    return `
        <svg 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            stroke-width="1.8" 
            stroke-linecap="round" 
            stroke-linejoin="round" 
            aria-hidden="true">
            ${icons[name]|| icons.shield}
            </svg>
            `;
        }

/*privacy settings data */

const data={
    instagram:[
       {id:"profile", 
        name:"Privat profil", 
        icon:"lock", 
        description:"Bestem hvem der kan se dine opslag", 
        choices:["Alle","Godkendte følgere"], 
        initial:1,
        explain:"En privat profil betyder, at du skal godkende hvem der må følge dig. Dine godkendte følgere kan se dine opslag, men nogle profiloplysninger er stadig synlige", 
        keywords:["offentlig","privat","følgere","profil"]
       },

       {id:"story", 
        name:"Story og nære venner", 
        icon:"users", 
        description:"Vælg hvem der kan se dine stories", 
        choices:["Alle følgere","Nære venner", "Skjul for bestemte personer"], 
        initial:1,
        explain:"Du kan vælge at dele dine stories med alle dine følgere, kun med de personer du har tilføjet som nære venner eller skjule dem for bestemte personer",
        keywords:["story", "historie", "venner", "dele", "se opslag"]
        }, 

       {id:"activity", 
        name:"Aktivitetsstatus", 
        icon:"clock", 
        description:"Bestem om andre kan se, når du er aktiv", 
        choices:["Synlig","Skjult"], 
        initial:0,
        explain:"Din aktivitetsstatus kan vise andre hvornår du er online. Hvis du skjuler den, kan andre ikke se din aktivitetsstatus",
        keywords:["online","aktiv","status","sidst aktiv"],
    },

       {id:"likes", 
        name:"Likes og aktivitiet", 
        icon:"heart", 
        description:"Få overblik over hvem der kan se dine likes og din aktivitet", 
        choices:["Vis alt","Begrænset visning"], 
        initial:0,
        explain:"Noget af din aktivitet kan være synlig for andre, f.eks. hvem du følger, hvad du liker og hvilke kommentarer du skriver",
        keywords:["likes", "synes godt om", "hjerter", "aktivitet","kommentar"]
    }, 
       
        {id:"tags", 
        name:"Tags og omtaler", 
        icon:"tag", 
        description:"Bestem hvem der må tagge dig eller omtale dig i opslag, stories og kommentarer", 
        choices:["Alle","Personer jeg følger", "Ingen"], 
        initial:1,
        explain:"Når nogen tagger eller omtaler dig, kan andre finde din profil gennem deres indhold",
        keywords:["tag","omtale","nævne","billeder"]
    },
    
    ],

    snapchat:[
        {id:"location", 
         name:"Min lokation", 
         icon:"map", 
         description:"Bestem hvem der kan se dig på Snap Map", 
         choices:["Mine venner","Mine venner undtagen...", "Kun udvalgte venner", "Ingen (usynlig)"], 
         initial:0,
         explain:"Snap Map kan vise andre hvor du befinder dig. Du kan vælge, hvem der skal have adgang til at se din lokation, eller du kan vælge at være usynlig",
         keywords:["lokation","kort","snap map","placering","map","hvem kan se mig","hvor er jeg"]
        }, 

        {id:"story", 
         name:"Min story", 
         icon:"eye", 
         description:"Bestem hvem der kan se dine stories", 
         choices:["Mine venner","dvalgte venner", "Skjul for udvalgte"], 
         initial:0,
         explain:"Du kan vælge om alle dine venner eller kun bestemte personer kan se dine stories. Du kan også skjule dem for bestemte personer",
         keywords:["story","historie","venner","dele","se opslag","billeder"]
        },

        {id:"contact", 
         name:"Kontakt og beskeder", 
         icon:"message", 
         description:"Bestem hvem der må skirve til dig", 
         choices:["Venner","Venner og personer der følger dig", "Alle"], 
         initial:0,
         explain:"Du kan begrænse hvem der har mulighed for at sende beskeder til dig.",
         keywords:["besked","chat","kontakt","skrive til mig","beskeder","kontakt","skrive"] 
        },

        {id:"activity", 
         name:"Aktivitet og synlighed", 
         icon:"clock", 
         description:"Forstå hvad folk kan se og må vide om din aktivitet", 
         choices:["Vis alt","Begrænset synlighed", "Skjul aktivitet"], 
         initial:0,
         explain:"Nogle funktioner kan vise andre hvornår du er online, hvad du laver og hvem du interagerer med. Du kan begrænse hvor meget af din aktivitet der er synlig for andre",
         keywords:["aktivitet","online","status","synlighed","hvem kan se mig","batteri","aktiv"]
        }, 

        {id:'family',
         name:'Familiecenter', 
         icon:'users', 
         description:'Forstå hvilke oplysninger dine forældre kan se', 
         choices:['Vis forklaring','Gennemgå adgang'], 
         initial:0,
         explain:'Familiecenter giver dine forældre mulighed for at se nogle oplysninger om din aktivitiet. Det betyder ikke, at de kan se alle dine private beskeder',
         keywords:["forældre","familiecenter","forstå","adgang","information","forældre kan se","overvågning","sikkerhed"]
        }  
    ]
};


/*Save and load settings*/
const state={instagram:{}, snapchat:{}};

for(const[platform,items] of Object.entries(data)) {
    for(const item of items){
        const storageKey = `${platform}-${item.id}`;
        const savedValue =localStorage.getItem(storageKey);
        const savedNumber=Number(savedValue);

        if(
            savedValue!==null &&
            Number.isInteger(savedNumber)&&
            savedNumber>=0&&
            savedNumber<item.choices.length
        )
        {
            state[platform][item.id]=savedNumber;
        }else{
            state[platform][item.id]=item.initial;
        }
    }
}
let platform='instagram'; 
let expanded=null;

/*Display dashboard*/
function render(){
    /*update buttons on platform*/

    document.querySelectorAll('.platform').forEach(button=>{
        const active =button.dataset.platform===platform;
        button.classList.toggle("active",active);
        button.setAttribute("aria-pressed",String(active));
    });

    /*Settings for selected platform*/
    const items=data[platform];
    /*create private settings card*/
    document.querySelector("#settings").innerHTML=items.map(item=>{
        const value=state[platform][item.id];
        const isExpanded=expanded===item.id;

        let options="";
        if(isExpanded){
            options=`<div class="options">
            <p>${item.explain}</p>
            ${item.choices.map((choices,index)=>`
                <label>
                    <input
                    type="radio"
                    name="${platform}-${item.id}"
                    data-id="${item.id}"
                    value="${index}"
                    ${index===value ? "checked":""}>
                    ${choices}
                    </label>
                    `).join("")}
            </div>`;
        }


            return `<div class="setting-wrapper">
                <button 
                    type="button"
                    class="setting"
                    data-expand="${item.id}"
                    aria-expanded="${isExpanded}">

                    <span class="setting-icon">${icon(item.icon)}</span>

                    <span class="setting-main">
                        <span class="setting-name">
                        ${item.name}</span>

                        <span class="setting-description">
                        ${item.description}</span>
                    </span>

                    <span class="setting-value">
                    ${item.choices[value]}</span>

                    <span class="chevron">
                        ${isExpanded ? "⌄":"›"} </span>
                </button>
                ${options}
            </div>`; }).join("");

            /*update privacy overview */
            document.querySelector("#summary-text").textContent =
            `Her er dine valgte indstillinger på ${platform==="instagram" ? "Instagram":"Snapchat"}. `;
            document.querySelector("#summary-chips").innerHTML=items.map(item=>{
                const value=state[platform][item.id];
                return `<span class="chip">
                    ${icon(item.icon)}
                    ${item.choices[value]}
                    </span>`;
            }).join("");

            /*update privacy */
            const tip = platform==="instagram"
            ?"Instagram giver dig mulighed for at vælge, hvem der kan se dine opslag, stories og aktivitet. Du kan også bestemme, hvem der må tagge eller omtale dig."
            : "Din lokation kan være praktisk at dele med venner, men det er også vigtigt at vide hvem der kan se dig";

            document.querySelector("#tip").innerHTML=`<p>${tip}</p>`;

            /*update search results */
            renderHelp();
    }

    /*seach for privacy settings*/

    function renderHelp(){
        const query =document.querySelector("#search")
            .value.toLocaleLowerCase("da-DK")
            .trim();
        const results =document.querySelector("#help-results");

        /*show no results until the user start their search*/
        if(query===""){
            results.innerHTML="";
            return;
        }

        const mathces = data[platform].filter(item=>{
            const searchText=[
                item.name,
                item.description,
                item.explain,
                ...item.keywords
            ].join(" ").toLocaleLowerCase("da-DK");
            return searchText.includes(query);
        });

        if (mathces.length===0){
            results.innerHTML=`
            <div class="help-item">
            <p>
                Ingen resultater. Prøv et andet ord, f.eks. "lokation", "story" eller "aktiv".
            </p>

        </div>`;
        return;
        }
        results.innerHTML=mathces.map(item=> `
            <div class="help-item">
                <strong>${item.name}</strong>
                <p>${item.explain}</p>
            </div>
            `).join("");
    }

    /*button interactions - switch between Instagram and Snapchat*/
    document.querySelectorAll(".platform").forEach(button=>{
        button.addEventListener("click",()=>{
            platform=button.dataset.platform;
            expanded=null;
            document.querySelector("#search").value="";
            render();
        });
    });

    /*open/close privacy setting*/
    document.querySelector("#settings").addEventListener("click", event=>{
        const button =event.target.closest("[data-expand");

        if(!button)return;
        const id=button.dataset.expand;
        expanded=expanded===id ?null:id;
        render();
    });

    /*change a setting*/
    document.querySelector("#settings").addEventListener("change", event=>{
        if(!event.target.matches('input[type="radio"]')){
            return;
        }
        const id =event.target.dataset.id;
        const newValue=Number(event.target.value);
        state[platform][id]=newValue;
        localStorage.setItem(
            `${platform}-${id}`, String(newValue)
        );
        render();
    })

/*search while you type*/
document.querySelector("#search").addEventListener("input",renderHelp);

/*initialise the application*/
/*add icons to section headers */
document.querySelectorAll(".section-icon").forEach(element=>{
    element.innerHTML=icon(element.dataset.icon);
});

/*show dashboard when page loads*/
render();
