"use strict";

/*==========================================================
                أصالة الفخار المغربي
                MAIN.JS
                Version 2.0.0
==========================================================*/

/*==========================================================
                APPLICATION CONFIG
==========================================================*/

const App={

    name:"Asalat Al Fikhar Al Maghribi",

    version:"2.0.0",

    initialized:false,

    debug:false

};

/*==========================================================
                APPLICATION STATE
==========================================================*/

const AppState={

    loading:true,

    online:navigator.onLine,

    initializedModules:[],

    ready:false

};

/*==========================================================
                HELPERS
==========================================================*/

const AppHelpers={

    get(selector){

        return document.querySelector(selector);

    },

    getAll(selector){

        return document.querySelectorAll(selector);

    },

    exists(name){

        return typeof window[name]==="object";

    },

    functionExists(name){

        return typeof window[name]==="function";

    }

};

/*==========================================================
                MODULES
==========================================================*/

const AppModules=[

    "Theme",

    "Language",

    "Products",

    "Cart",

    "Favorites",

    "Search"

];

/*==========================================================
                REGISTER MODULE
==========================================================*/

function registerModule(name){

    if(

        !AppState.initializedModules.includes(name)

    ){

        AppState.initializedModules.push(name);

    }

}

/*==========================================================
                CHECK MODULE
==========================================================*/

function hasModule(name){

    return AppHelpers.exists(name);

}

/*==========================================================
                APPLICATION INFO
==========================================================*/

function getApplicationInfo(){

    return{

        name:App.name,

        version:App.version,

        online:AppState.online,

        ready:AppState.ready,

        modules:[

            ...AppState.initializedModules

        ]

    };

}

/*==========================================================
                INITIALIZATION
==========================================================*/

function initializeApplication(){

    if(App.initialized){

        return;

    }

    App.initialized=true;

    console.log(

        "Application Initialized"

    );

}

/*==========================================================
                PLACEHOLDERS
==========================================================*/

function initializeModules(){}

function initializeEvents(){}

function hideLoader(){}

function applicationReady(){}

/*==========================================================
                DOM READY
==========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    initializeApplication

);
/*==========================================================
                INITIALIZE MODULES
==========================================================*/

function initializeModules(){

    AppModules.forEach(module=>{

        if(hasModule(module)){

            registerModule(module);

        }else if(App.debug){

            console.warn(

                `${module} module not found.`

            );

        }

    });

}

/*==========================================================
                APPLICATION READY
==========================================================*/

function applicationReady(){

    AppState.loading=false;

    AppState.ready=true;

    hideLoader();

    document.dispatchEvent(

        new CustomEvent(

            "appReady",

            {

                detail:{

                    app:getApplicationInfo()

                }

            }

        )

    );

    console.log(

        "Application Ready"

    );

}

/*==========================================================
                LOADER
==========================================================*/

function hideLoader(){

    const loader=

        AppHelpers.get(

            "#loader"

        );

    if(!loader){

        return;

    }

    loader.classList.add(

        "hidden"

    );

    setTimeout(()=>{

        loader.remove();

    },400);

}

/*==========================================================
                WINDOW LOAD
==========================================================*/

window.addEventListener(

    "load",

    ()=>{

        initializeModules();

        applicationReady();

    }

);

/*==========================================================
                MODULE EVENTS
==========================================================*/

document.addEventListener(

    "languageChanged",

    ()=>{

        if(App.debug){

            console.log(

                "Language Updated"

            );

        }

    }

);

document.addEventListener(

    "themeChanged",

    ()=>{

        if(App.debug){

            console.log(

                "Theme Updated"

            );

        }

    }

);

/*==========================================================
                REFRESH APPLICATION
==========================================================*/

function refreshApplication(){

    if(

        AppHelpers.functionExists(

            "refreshTheme"

        )

    ){

        refreshTheme();

    }

    if(

        AppHelpers.functionExists(

            "refreshLanguage"

        )

    ){

        refreshLanguage();

    }

    if(

        AppHelpers.functionExists(

            "refreshProducts"

        )

    ){

        refreshProducts();

    }

}

/*==========================================================
                APP STATUS
==========================================================*/

function isApplicationReady(){

    return AppState.ready;

}
/*==========================================================
                GLOBAL EVENTS
==========================================================*/

function initializeEvents(){

    initializeWindowEvents();

    initializeNetworkEvents();

    initializeVisibilityEvents();

    initializeRefreshEvents();

}

/*==========================================================
                WINDOW EVENTS
==========================================================*/

function initializeWindowEvents(){

    window.addEventListener(

        "resize",

        debounce(handleResize,200)

    );

    window.addEventListener(

        "scroll",

        throttle(handleScroll,100)

    );

}

/*==========================================================
                NETWORK EVENTS
==========================================================*/

function initializeNetworkEvents(){

    window.addEventListener(

        "online",

        ()=>{

            AppState.online=true;

            dispatchApplicationEvent(

                "applicationOnline"

            );

        }

    );

    window.addEventListener(

        "offline",

        ()=>{

            AppState.online=false;

            dispatchApplicationEvent(

                "applicationOffline"

            );

        }

    );

}

/*==========================================================
                VISIBILITY
==========================================================*/

function initializeVisibilityEvents(){

    document.addEventListener(

        "visibilitychange",

        ()=>{

            dispatchApplicationEvent(

                document.hidden

                    ? "applicationHidden"

                    : "applicationVisible"

            );

        }

    );

}

/*==========================================================
                REFRESH EVENTS
==========================================================*/

function initializeRefreshEvents(){

    document.addEventListener(

        "appRefresh",

        ()=>{

            if(App.debug){

                console.log(

                    "Application Refresh"

                );

            }

        }

    );

}

/*==========================================================
                DISPATCH EVENT
==========================================================*/

function dispatchApplicationEvent(name,data={}){

    document.dispatchEvent(

        new CustomEvent(

            name,

            {

                detail:data

            }

        )

    );

}

/*==========================================================
                WINDOW HANDLERS
==========================================================*/

function handleResize(){

    dispatchApplicationEvent(

        "applicationResize",

        {

            width:window.innerWidth,

            height:window.innerHeight

        }

    );

}

function handleScroll(){

    dispatchApplicationEvent(

        "applicationScroll",

        {

            scrollY:window.scrollY

        }

    );

}

/*==========================================================
                THROTTLE
==========================================================*/

function throttle(callback,delay){

    let waiting=false;

    return(...args)=>{

        if(waiting){

            return;

        }

        callback(...args);

        waiting=true;

        setTimeout(

            ()=>{

                waiting=false;

            },

            delay

        );

    };

}

/*==========================================================
                DEBOUNCE
==========================================================*/

function debounce(callback,delay){

    let timer;

    return(...args)=>{

        clearTimeout(timer);

        timer=setTimeout(

            ()=>{

                callback(...args);

            },

            delay

        );

    };

}

/*==========================================================
                START EVENTS
==========================================================*/

document.addEventListener(

    "appReady",

    initializeEvents

);
/*==========================================================
                ERROR HANDLING
==========================================================*/

window.addEventListener(

    "error",

    event=>{

        console.error(

            "[Application Error]",

            event.message

        );

        dispatchApplicationEvent(

            "applicationError",

            {

                message:event.message,

                source:event.filename,

                line:event.lineno

            }

        );

    }

);

window.addEventListener(

    "unhandledrejection",

    event=>{

        console.error(

            "[Promise Error]",

            event.reason

        );

        dispatchApplicationEvent(

            "applicationPromiseError",

            {

                reason:event.reason

            }

        );

    }

);

/*==========================================================
                PERFORMANCE
==========================================================*/

function logApplicationPerformance(){

    if(!window.performance){

        return;

    }

    const navigation=

        performance.getEntriesByType(

            "navigation"

        )[0];

    if(!navigation){

        return;

    }

    if(App.debug){

        console.table({

            "Load Time":

                `${navigation.loadEventEnd.toFixed(0)} ms`,

            "DOM Ready":

                `${navigation.domContentLoadedEventEnd.toFixed(0)} ms`

        });

    }

}

/*==========================================================
                CLEANUP
==========================================================*/

function destroyApplication(){

    AppState.ready=false;

    AppState.loading=true;

    dispatchApplicationEvent(

        "applicationDestroyed"

    );

}

/*==========================================================
                GLOBAL API
==========================================================*/

window.App=App;

window.AppState=AppState;

window.getApplicationInfo=

    getApplicationInfo;

window.isApplicationReady=

    isApplicationReady;

window.refreshApplication=

    refreshApplication;

window.dispatchApplicationEvent=

    dispatchApplicationEvent;

window.destroyApplication=

    destroyApplication;

/*==========================================================
                APPLICATION START
==========================================================*/

document.addEventListener(

    "appReady",

    ()=>{

        logApplicationPerformance();

        if(App.debug){

            console.log(

                "Modules:",

                AppState.initializedModules

            );

        }

    }

);

/*==========================================================
                VERSION
==========================================================*/

console.group(

    "%cApplication",

    "color:#9b6a43;font-size:15px;font-weight:bold"

);

console.log(

    "Name :",

    App.name

);

console.log(

    "Version :",

    App.version

);

console.groupEnd();

/*==========================================================
                FREEZE CONFIG
==========================================================*/

Object.freeze(App);

/*==========================================================
                END OF MAIN.JS
==========================================================*/