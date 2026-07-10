"use strict";

/*==========================================================
                أصالة الفخار المغربي
                SEARCH.JS
                Version 1.0.0
==========================================================*/

/*==========================================================
                SEARCH CONFIG
==========================================================*/

const Search={

    storageKey:"asalat_search_history",

    maxHistory:10,

    minCharacters:2,

    initialized:false

};

/*==========================================================
                SEARCH STATE
==========================================================*/

const SearchState={

    query:"",

    results:[],

    history:[],

    suggestions:[],

    selectedIndex:-1,

    searching:false

};

/*==========================================================
                STORAGE
==========================================================*/

function loadSearchHistory(){

    const data=localStorage.getItem(

        Search.storageKey

    );

    if(!data){

        SearchState.history=[];

        return;

    }

    try{

        SearchState.history=

            JSON.parse(data);

    }

    catch(error){

        console.error(error);

        SearchState.history=[];

    }

}

function saveSearchHistory(){

    localStorage.setItem(

        Search.storageKey,

        JSON.stringify(

            SearchState.history

        )

    );

}

/*==========================================================
                HELPERS
==========================================================*/

function getSearchQuery(){

    return SearchState.query;

}

function getSearchResults(){

    return SearchState.results;

}

function getSearchHistory(){

    return SearchState.history;

}

function hasSearchQuery(){

    return SearchState.query.length>=

        Search.minCharacters;

}

/*==========================================================
                HISTORY
==========================================================*/

function addSearchHistory(query){

    query=query.trim();

    if(!query){

        return;

    }

    SearchState.history=

        SearchState.history.filter(

            item=>item!==query

        );

    SearchState.history.unshift(query);

    SearchState.history=

        SearchState.history.slice(

            0,

            Search.maxHistory

        );

    saveSearchHistory();

}

/*==========================================================
                CLEAR HISTORY
==========================================================*/

function clearSearchHistory(){

    SearchState.history=[];

    saveSearchHistory();

}

/*==========================================================
                INITIALIZATION
==========================================================*/

function initializeSearch(){

    if(Search.initialized){

        return;

    }

    Search.initialized=true;

    loadSearchHistory();

    console.log(

        "Search Initialized"

    );

}

/*==========================================================
                PLACEHOLDERS
==========================================================*/

function performSearch(){}

function renderSuggestions(){}

function renderSearchResults(){}

/*==========================================================
                DOM READY
==========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    initializeSearch

);
/*==========================================================
                SEARCH ENGINE
==========================================================*/

function performSearch(query=""){

    SearchState.query=query.trim();

    if(!hasSearchQuery()){

        SearchState.results=[];

        renderSearchResults();

        renderSuggestions();

        return;

    }

    SearchState.searching=true;

    if(typeof getAllProducts==="function"){

        const keyword=SearchState.query.toLowerCase();

        SearchState.results=getAllProducts().filter(product=>{

            return(

                product.name.toLowerCase().includes(keyword)||

                (product.shortDescription||"")

                    .toLowerCase()

                    .includes(keyword)||

                (product.category||"")

                    .toLowerCase()

                    .includes(keyword)

            );

        });

    }else{

        SearchState.results=[];

    }

    SearchState.suggestions=

        SearchState.results.slice(0,5);

    addSearchHistory(SearchState.query);

    SearchState.searching=false;

    renderSearchResults();

    renderSuggestions();

}

/*==========================================================
                SEARCH RESULTS
==========================================================*/

function renderSearchResults(){

    if(typeof loadProducts==="function"){

        loadProducts(SearchState.results);

        renderProducts();

        return;

    }

    const container=document.querySelector(

        ".search-results"

    );

    if(!container){

        return;

    }

    if(!SearchState.results.length){

        container.innerHTML=`

            <div class="empty-search">

                <h3>لا توجد نتائج</h3>

            </div>

        `;

        return;

    }

    container.innerHTML=SearchState.results.map(product=>

        createProductCard(product)

    ).join("");

}

/*==========================================================
                SEARCH SUGGESTIONS
==========================================================*/

function renderSuggestions(){

    const container=document.querySelector(

        ".search-suggestions"

    );

    if(!container){

        return;

    }

    if(!SearchState.query){

        renderRecentSearches();

        return;

    }

    container.innerHTML=

        SearchState.suggestions.map(product=>`

            <button

                class="search-suggestion"

                data-search="${product.name}">

                ${highlightKeyword(product.name)}

            </button>

        `).join("");

}

/*==========================================================
                RECENT SEARCHES
==========================================================*/

function renderRecentSearches(){

    const container=document.querySelector(

        ".search-suggestions"

    );

    if(!container){

        return;

    }

    container.innerHTML=

        SearchState.history.map(item=>`

            <button

                class="search-history"

                data-search="${item}">

                ${item}

            </button>

        `).join("");

}

/*==========================================================
                HIGHLIGHT
==========================================================*/

function highlightKeyword(text){

    if(!SearchState.query){

        return text;

    }

    const regex=new RegExp(

        `(${SearchState.query})`,

        "gi"

    );

    return text.replace(

        regex,

        "<mark>$1</mark>"

    );

}

/*==========================================================
                NO RESULTS
==========================================================*/

function hasSearchResults(){

    return SearchState.results.length>0;

}

/*==========================================================
                SEARCH COUNT
==========================================================*/

function getSearchCount(){

    return SearchState.results.length;

}
/*==========================================================
                SEARCH EVENTS
==========================================================*/

function initializeSearchEvents(){

    const input=document.querySelector(

        "#searchInput"

    );

    if(input){

        input.addEventListener(

            "input",

            handleSearchInput

        );

        input.addEventListener(

            "keydown",

            handleSearchKeyboard

        );

    }

    document.addEventListener(

        "click",

        handleSuggestionClick

    );

}

/*==========================================================
                INPUT
==========================================================*/

function handleSearchInput(event){

    performSearch(

        event.target.value

    );

}

/*==========================================================
                KEYBOARD
==========================================================*/

function handleSearchKeyboard(event){

    switch(event.key){

        case "Escape":

            clearSearch();

            break;

        case "Enter":

            if(

                SearchState.suggestions.length

            ){

                performSearch(

                    SearchState.suggestions[0].name

                );

            }

            break;

    }

}

/*==========================================================
                SUGGESTION CLICK
==========================================================*/

function handleSuggestionClick(event){

    const button=event.target.closest(

        "[data-search]"

    );

    if(!button){

        return;

    }

    const query=button.dataset.search;

    const input=document.querySelector(

        "#searchInput"

    );

    if(input){

        input.value=query;

    }

    performSearch(query);

}

/*==========================================================
                CLEAR SEARCH
==========================================================*/

function clearSearch(){

    SearchState.query="";

    SearchState.results=[];

    SearchState.suggestions=[];

    SearchState.selectedIndex=-1;

    const input=document.querySelector(

        "#searchInput"

    );

    if(input){

        input.value="";

    }

    renderSuggestions();

    renderSearchResults();

}

/*==========================================================
                FOCUS SEARCH
==========================================================*/

function focusSearch(){

    const input=document.querySelector(

        "#searchInput"

    );

    if(input){

        input.focus();

    }

}

/*==========================================================
                SHORTCUT
==========================================================*/

document.addEventListener(

    "keydown",

    event=>{

        if(

            event.ctrlKey &&

            event.key.toLowerCase()==="k"

        ){

            event.preventDefault();

            focusSearch();

        }

    }

);

/*==========================================================
                GLOBAL API
==========================================================*/

window.Search=Search;

window.SearchState=SearchState;

window.performSearch=performSearch;

window.clearSearch=clearSearch;

window.focusSearch=focusSearch;

window.getSearchQuery=getSearchQuery;

window.getSearchResults=getSearchResults;

window.getSearchHistory=getSearchHistory;

/*==========================================================
                INITIALIZATION
==========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        initializeSearchEvents();

        renderSuggestions();

    }

);

/*==========================================================
                ERROR HANDLING
==========================================================*/

window.addEventListener(

    "error",

    event=>{

        console.error(

            "[Search Error]",

            event.message

        );

    }

);

/*==========================================================
                VERSION
==========================================================*/

console.group(

    "%cSearch",

    "color:#9b6a43;font-size:15px;font-weight:bold"

);

console.log(

    "Version :",

    "1.0.0"

);

console.log(

    "History :",

    SearchState.history.length

);

console.groupEnd();

/*==========================================================
                FREEZE CONFIG
==========================================================*/

Object.freeze(Search);

/*==========================================================
                END OF SEARCH.JS
==========================================================*/