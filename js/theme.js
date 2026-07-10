"use strict";

/*==========================================================
                أصالة الفخار المغربي
                THEME.JS
                Version 1.0.0
==========================================================*/

/*==========================================================
                THEME CONFIG
==========================================================*/

const Theme={

    storageKey:"asalat_theme",

    defaultTheme:"light",

    current:"light",

    initialized:false

};

/*==========================================================
                THEME STATE
==========================================================*/

const ThemeState={

    activeTheme:"light",

    available:[

        "light",

        "dark",

        "auto"

    ]

};

/*==========================================================
                HELPERS
==========================================================*/

const ThemeHelpers={

    get(selector){

        return document.querySelector(selector);

    },

    getAll(selector){

        return document.querySelectorAll(selector);

    },

    exists(theme){

        return ThemeState.available.includes(

            theme

        );

    }

};

/*==========================================================
                STORAGE
==========================================================*/

function saveTheme(theme){

    localStorage.setItem(

        Theme.storageKey,

        theme

    );

}

function loadTheme(){

    const saved=localStorage.getItem(

        Theme.storageKey

    );

    if(

        saved &&

        ThemeHelpers.exists(saved)

    ){

        Theme.current=saved;

    }else{

        Theme.current=

            Theme.defaultTheme;

    }

}

/*==========================================================
                INITIALIZATION
==========================================================*/

function initializeTheme(){

    if(Theme.initialized){

        return;

    }

    Theme.initialized=true;

    loadTheme();

    console.log(

        "Theme Initialized"

    );

}

/*==========================================================
                PLACEHOLDERS
==========================================================*/

function setTheme(){}

function applyTheme(){}

function toggleTheme(){}

function updateThemeButtons(){}

function refreshTheme(){}

/*==========================================================
                DOM READY
==========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    initializeTheme

);
/*==========================================================
                SET THEME
==========================================================*/

function setTheme(theme){

    if(!ThemeHelpers.exists(theme)){

        theme=Theme.defaultTheme;

    }

    Theme.current=theme;

    saveTheme(theme);

    applyTheme(theme);

    updateThemeButtons();

    document.dispatchEvent(

        new CustomEvent(

            "themeChanged",

            {

                detail:{

                    theme

                }

            }

        )

    );

}

/*==========================================================
                APPLY THEME
==========================================================*/

function applyTheme(theme){

    const html=document.documentElement;

    let activeTheme=theme;

    if(theme==="auto"){

        activeTheme=getSystemTheme();

    }

    ThemeState.activeTheme=activeTheme;

    html.setAttribute(

        "data-theme",

        activeTheme

    );

}

/*==========================================================
                SYSTEM THEME
==========================================================*/

function getSystemTheme(){

    return window.matchMedia(

        "(prefers-color-scheme: dark)"

    ).matches

        ? "dark"

        : "light";

}

/*==========================================================
                TOGGLE THEME
==========================================================*/

function toggleTheme(){

    const current=

        ThemeState.activeTheme;

    setTheme(

        current==="dark"

            ? "light"

            : "dark"

    );

}

/*==========================================================
                THEME BUTTONS
==========================================================*/

function updateThemeButtons(){

    document.querySelectorAll(

        "[data-theme]"

    ).forEach(button=>{

        const active=

            button.dataset.theme===

            Theme.current;

        button.classList.toggle(

            "active",

            active

        );

        button.setAttribute(

            "aria-pressed",

            active

        );

    });

}

/*==========================================================
                SYSTEM CHANGE
==========================================================*/

const systemThemeMedia=

    window.matchMedia(

        "(prefers-color-scheme: dark)"

    );

systemThemeMedia.addEventListener(

    "change",

    ()=>{

        if(

            Theme.current==="auto"

        ){

            applyTheme("auto");

        }

    }

);

/*==========================================================
                CURRENT THEME
==========================================================*/

function getCurrentTheme(){

    return Theme.current;

}

/*==========================================================
                ACTIVE THEME
==========================================================*/

function getActiveTheme(){

    return ThemeState.activeTheme;

}
/*==========================================================
                THEME EVENTS
==========================================================*/

function initializeThemeEvents(){

    document.addEventListener(

        "click",

        handleThemeClick

    );

}

/*==========================================================
                HANDLE THEME CLICK
==========================================================*/

function handleThemeClick(event){

    const button=event.target.closest(

        "[data-theme]"

    );

    if(!button){

        return;

    }

    const theme=button.dataset.theme;

    if(theme){

        setTheme(theme);

    }

}

/*==========================================================
                THEME ICON
==========================================================*/

function updateThemeIcon(){

    document.querySelectorAll(

        "[data-theme-icon]"

    ).forEach(icon=>{

        icon.classList.remove(

            "fa-sun",

            "fa-moon",

            "fa-circle-half-stroke"

        );

        switch(Theme.current){

            case "light":

                icon.classList.add("fa-sun");

                break;

            case "dark":

                icon.classList.add("fa-moon");

                break;

            default:

                icon.classList.add(

                    "fa-circle-half-stroke"

                );

        }

    });

}

/*==========================================================
                REFRESH THEME
==========================================================*/

function refreshTheme(){

    applyTheme(Theme.current);

    updateThemeButtons();

    updateThemeIcon();

}

/*==========================================================
                THEME CHANGED
==========================================================*/

document.addEventListener(

    "themeChanged",

    ()=>{

        refreshTheme();

    }

);

/*==========================================================
                ERROR HANDLING
==========================================================*/

window.addEventListener(

    "error",

    event=>{

        console.error(

            "[Theme Error]",

            event.message

        );

    }

);

/*==========================================================
                GLOBAL API
==========================================================*/

window.Theme=Theme;

window.ThemeState=ThemeState;

window.setTheme=setTheme;

window.toggleTheme=toggleTheme;

window.getCurrentTheme=getCurrentTheme;

window.getActiveTheme=getActiveTheme;

window.refreshTheme=refreshTheme;

/*==========================================================
                INITIALIZATION
==========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        initializeThemeEvents();

        refreshTheme();

    }

);

/*==========================================================
                VERSION
==========================================================*/

console.group(

    "%cTheme",

    "color:#9b6a43;font-size:15px;font-weight:bold"

);

console.log(

    "Version :",

    "1.0.0"

);

console.log(

    "Current :",

    Theme.current

);

console.log(

    "Active :",

    ThemeState.activeTheme

);

console.groupEnd();

/*==========================================================
                FREEZE CONFIG
==========================================================*/

Object.freeze(Theme);

/*==========================================================
                END OF THEME.JS
==========================================================*/