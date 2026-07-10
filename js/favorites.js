"use strict";

/*==========================================================
                أصالة الفخار المغربي
                FAVORITES.JS
                Version 1.0.0
==========================================================*/

/*==========================================================
                FAVORITES CONFIG
==========================================================*/

const Favorites={

    storageKey:"asalat_favorites",

    initialized:false

};

/*==========================================================
                FAVORITES STATE
==========================================================*/

const FavoritesState={

    items:[],

    totalItems:0

};

/*==========================================================
                STORAGE
==========================================================*/

function loadFavorites(){

    const data=localStorage.getItem(

        Favorites.storageKey

    );

    if(!data){

        FavoritesState.items=[];

        return;

    }

    try{

        FavoritesState.items=JSON.parse(data);

    }

    catch(error){

        console.error(error);

        FavoritesState.items=[];

    }

}

function saveFavorites(){

    localStorage.setItem(

        Favorites.storageKey,

        JSON.stringify(FavoritesState.items)

    );

}

/*==========================================================
                HELPERS
==========================================================*/

function getFavorites(){

    return FavoritesState.items;

}

function getFavorite(productId){

    return FavoritesState.items.find(

        item=>item.id===productId

    );

}

function favoriteExists(productId){

    return FavoritesState.items.some(

        item=>item.id===productId

    );

}

function getFavoritesCount(){

    return FavoritesState.items.length;

}

/*==========================================================
                RESET STATE
==========================================================*/

function resetFavoritesState(){

    FavoritesState.totalItems=

        FavoritesState.items.length;

}

/*==========================================================
                INITIALIZATION
==========================================================*/

function initializeFavorites(){

    if(Favorites.initialized){

        return;

    }

    Favorites.initialized=true;

    loadFavorites();

    resetFavoritesState();

    updateFavoritesCounter();

    renderFavorites();

    console.log(

        "Favorites Initialized"

    );

}

/*==========================================================
                PLACEHOLDERS
==========================================================*/

function updateFavoritesCounter(){}

function renderFavorites(){}

/*==========================================================
                DOM READY
==========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    initializeFavorites

);
/*==========================================================
                ADD TO FAVORITES
==========================================================*/

function addToFavorites(product){

    if(!product){

        return;

    }

    if(favoriteExists(product.id)){

        return;

    }

    FavoritesState.items.push({

        id:product.id,

        name:product.name,

        image:product.image,

        price:Number(product.price),

        category:product.category || ""

    });

    refreshFavorites();

    if(typeof toastSuccess==="function"){

        toastSuccess("تمت إضافة المنتج إلى المفضلة");

    }

    if(typeof animateFavorite==="function"){

        animateFavorite(

            document.querySelector(

                `[data-favorite="${product.id}"]`

            )

        );

    }

}

/*==========================================================
                REMOVE FROM FAVORITES
==========================================================*/

function removeFromFavorites(productId){

    FavoritesState.items=FavoritesState.items.filter(

        item=>item.id!==productId

    );

    refreshFavorites();

    if(typeof toastInfo==="function"){

        toastInfo("تم حذف المنتج من المفضلة");

    }

}

/*==========================================================
                TOGGLE FAVORITE
==========================================================*/

function toggleFavorite(product){

    if(!product){

        return;

    }

    if(favoriteExists(product.id)){

        removeFromFavorites(product.id);

    }else{

        addToFavorites(product);

    }

}

/*==========================================================
                CLEAR FAVORITES
==========================================================*/

function clearFavorites(){

    FavoritesState.items=[];

    refreshFavorites();

    if(typeof toastWarning==="function"){

        toastWarning("تم مسح جميع عناصر المفضلة");

    }

}

/*==========================================================
                REFRESH FAVORITES
==========================================================*/

function refreshFavorites(){

    resetFavoritesState();

    saveFavorites();

    updateFavoritesCounter();

    renderFavorites();

}

/*==========================================================
                GET IDS
==========================================================*/

function getFavoriteIds(){

    return FavoritesState.items.map(

        item=>item.id

    );

}

/*==========================================================
                FIND INDEX
==========================================================*/

function getFavoriteIndex(productId){

    return FavoritesState.items.findIndex(

        item=>item.id===productId

    );

}

/*==========================================================
                IS EMPTY
==========================================================*/

function isFavoritesEmpty(){

    return FavoritesState.items.length===0;

}

/*==========================================================
                FAVORITE COUNT
==========================================================*/

function getFavoritesTotal(){

    return FavoritesState.totalItems;

}
/*==========================================================
                RENDER FAVORITES
==========================================================*/

function renderFavorites(){

    const container=document.querySelector(

        ".favorites-container"

    );

    if(!container){

        return;

    }

    if(isFavoritesEmpty()){

        renderEmptyFavorites(container);

        updateFavoritesCounter();

        return;

    }

    container.innerHTML=FavoritesState.items.map(item=>`

        <div class="favorite-item">

            <div class="favorite-image">

                <img

                    src="${item.image}"

                    alt="${item.name}"

                >

            </div>

            <div class="favorite-info">

                <h3>${item.name}</h3>

                <span class="favorite-category">

                    ${item.category}

                </span>

                <strong>

                    ${formatPrice(item.price)}

                </strong>

            </div>

            <div class="favorite-actions">

                <button

                    class="btn btn-primary"

                    onclick="addToCart(${JSON.stringify(item).replace(/"/g,'&quot;')})">

                    إضافة للسلة

                </button>

                <button

                    class="btn btn-outline"

                    onclick="removeFromFavorites('${item.id}')">

                    حذف

                </button>

            </div>

        </div>

    `).join("");

    updateFavoriteButtons();

    updateFavoritesCounter();

}

/*==========================================================
                EMPTY FAVORITES
==========================================================*/

function renderEmptyFavorites(container){

    container.innerHTML=`

        <div class="empty-favorites">

            <i class="fa-regular fa-heart"></i>

            <h3>

                المفضلة فارغة

            </h3>

            <p>

                لم تقم بإضافة أي منتج إلى المفضلة.

            </p>

        </div>

    `;

}

/*==========================================================
                FAVORITES COUNTER
==========================================================*/

function updateFavoritesCounter(){

    FavoritesState.totalItems=

        FavoritesState.items.length;

    document.querySelectorAll(

        ".favorites-count,.favorite-count"

    ).forEach(counter=>{

        counter.textContent=

            FavoritesState.totalItems;

    });

}

/*==========================================================
                FAVORITE BUTTONS
==========================================================*/

function updateFavoriteButtons(){

    document.querySelectorAll(

        "[data-favorite]"

    ).forEach(button=>{

        const id=button.dataset.favorite;

        button.classList.toggle(

            "active",

            favoriteExists(id)

        );

    });

}

/*==========================================================
                REFRESH DISPLAY
==========================================================*/

function refreshFavoritesDisplay(){

    renderFavorites();

    updateFavoritesCounter();

    updateFavoriteButtons();

}

/*==========================================================
                FAVORITES LENGTH
==========================================================*/

function getFavoritesLength(){

    return FavoritesState.items.length;

}
/*==========================================================
                FAVORITES EVENTS
==========================================================*/

function initializeFavoritesEvents(){

    document.addEventListener("click",handleFavoriteActions);

}

/*==========================================================
                HANDLE ACTIONS
==========================================================*/

function handleFavoriteActions(event){

    const button=event.target.closest("[data-favorite-action]");

    if(!button){

        return;

    }

    const action=button.dataset.favoriteAction;

    const productId=button.dataset.id;

    switch(action){

        case "remove":

            removeFromFavorites(productId);

            break;

        case "clear":

            clearFavorites();

            break;

    }

}

/*==========================================================
                STORAGE SYNC
==========================================================*/

window.addEventListener(

    "storage",

    event=>{

        if(event.key!==Favorites.storageKey){

            return;

        }

        loadFavorites();

        refreshFavoritesDisplay();

    }

);

/*==========================================================
                AUTO SAVE
==========================================================*/

window.addEventListener(

    "beforeunload",

    ()=>{

        saveFavorites();

    }

);

/*==========================================================
                PAGE VISIBILITY
==========================================================*/

document.addEventListener(

    "visibilitychange",

    ()=>{

        if(document.hidden){

            saveFavorites();

        }

    }

);

/*==========================================================
                REFRESH FAVORITES
==========================================================*/

function refreshFavoritesUI(){

    resetFavoritesState();

    renderFavorites();

    updateFavoritesCounter();

    updateFavoriteButtons();

}

/*==========================================================
                UPDATE SINGLE BUTTON
==========================================================*/

function updateFavoriteButton(productId){

    document.querySelectorAll(

        `[data-favorite="${productId}"]`

    ).forEach(button=>{

        button.classList.toggle(

            "active",

            favoriteExists(productId)

        );

    });

}

/*==========================================================
                UPDATE ALL BUTTONS
==========================================================*/

function updateAllFavoriteButtons(){

    document.querySelectorAll(

        "[data-favorite]"

    ).forEach(button=>{

        updateFavoriteButton(

            button.dataset.favorite

        );

    });

}

/*==========================================================
                INITIALIZE
==========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        initializeFavoritesEvents();

        refreshFavoritesUI();

    }

);
/*==========================================================
                FAVORITE ANIMATIONS
==========================================================*/

function playFavoriteAnimation(button){

    if(!button){

        return;

    }

    button.classList.remove("heartbeat");

    void button.offsetWidth;

    button.classList.add("heartbeat");

}

/*==========================================================
                REMOVE ANIMATION
==========================================================*/

function playRemoveAnimation(element){

    if(!element){

        return;

    }

    element.classList.add("fade-out");

    setTimeout(()=>{

        element.remove();

    },300);

}

/*==========================================================
                FAVORITE TOAST
==========================================================*/

function showFavoriteToast(message,type="success"){

    if(typeof showToast==="function"){

        showToast(message,type);

    }

}

/*==========================================================
                ADD TO CART
==========================================================*/

function moveFavoriteToCart(productId){

    const product=getFavorite(productId);

    if(!product){

        return;

    }

    if(typeof addToCart==="function"){

        addToCart(product);

    }

    removeFromFavorites(productId);

    showFavoriteToast(

        "تم نقل المنتج إلى السلة"

    );

}

/*==========================================================
                MOVE ALL TO CART
==========================================================*/

function moveAllFavoritesToCart(){

    if(isFavoritesEmpty()){

        return;

    }

    FavoritesState.items.forEach(product=>{

        if(typeof addToCart==="function"){

            addToCart(product);

        }

    });

    clearFavorites();

    showFavoriteToast(

        "تم نقل جميع المنتجات إلى السلة"

    );

}

/*==========================================================
                HEART EFFECT
==========================================================*/

function animateFavoriteButtons(){

    document.querySelectorAll(

        "[data-favorite]"

    ).forEach(button=>{

        button.addEventListener("click",()=>{

            playFavoriteAnimation(button);

        });

    });

}

/*==========================================================
                HOVER EFFECT
==========================================================*/

function initializeFavoriteHover(){

    document.querySelectorAll(

        ".favorite-item"

    ).forEach(item=>{

        item.addEventListener("mouseenter",()=>{

            item.classList.add("hover-lift");

        });

        item.addEventListener("mouseleave",()=>{

            item.classList.remove("hover-lift");

        });

    });

}

/*==========================================================
                EMPTY STATE ANIMATION
==========================================================*/

function animateEmptyFavorites(){

    const empty=document.querySelector(

        ".empty-favorites"

    );

    if(!empty){

        return;

    }

    empty.classList.add("fade-in");

}

/*==========================================================
                INITIALIZE EFFECTS
==========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        animateFavoriteButtons();

        initializeFavoriteHover();

        animateEmptyFavorites();

    }

);
/*==========================================================
                SEARCH FAVORITES
==========================================================*/

function searchFavorites(query){

    query=query.trim().toLowerCase();

    if(!query){

        return [...FavoritesState.items];

    }

    return FavoritesState.items.filter(item=>{

        return(

            item.name.toLowerCase().includes(query)||

            item.category.toLowerCase().includes(query)

        );

    });

}

/*==========================================================
                FILTER FAVORITES
==========================================================*/

function filterFavorites(category){

    if(

        !category ||

        category==="all"

    ){

        return [...FavoritesState.items];

    }

    return FavoritesState.items.filter(item=>{

        return item.category===category;

    });

}

/*==========================================================
                SORT FAVORITES
==========================================================*/

function sortFavorites(type="name"){

    const items=[...FavoritesState.items];

    switch(type){

        case "price-asc":

            items.sort((a,b)=>a.price-b.price);

            break;

        case "price-desc":

            items.sort((a,b)=>b.price-a.price);

            break;

        case "name":

            items.sort((a,b)=>

                a.name.localeCompare(

                    b.name,

                    "ar"

                )

            );

            break;

        default:

            break;

    }

    return items;

}

/*==========================================================
                FAVORITES STATISTICS
==========================================================*/

function getFavoritesStatistics(){

    const totalValue=FavoritesState.items.reduce(

        (total,item)=>{

            return total+item.price;

        },

        0

    );

    const categories={};

    FavoritesState.items.forEach(item=>{

        categories[item.category]=

            (categories[item.category]||0)+1;

    });

    return{

        totalItems:FavoritesState.items.length,

        totalValue,

        categories

    };

}

/*==========================================================
                FAVORITE CATEGORIES
==========================================================*/

function getFavoriteCategories(){

    return[

        ...new Set(

            FavoritesState.items.map(

                item=>item.category

            )

        )

    ];

}

/*==========================================================
                TOTAL VALUE
==========================================================*/

function getFavoritesValue(){

    return FavoritesState.items.reduce(

        (total,item)=>{

            return total+item.price;

        },

        0

    );

}

/*==========================================================
                MOST EXPENSIVE
==========================================================*/

function getMostExpensiveFavorite(){

    if(isFavoritesEmpty()){

        return null;

    }

    return FavoritesState.items.reduce(

        (highest,item)=>{

            return item.price>highest.price

                ? item

                : highest;

        }

    );

}

/*==========================================================
                CHEAPEST
==========================================================*/

function getCheapestFavorite(){

    if(isFavoritesEmpty()){

        return null;

    }

    return FavoritesState.items.reduce(

        (lowest,item)=>{

            return item.price<lowest.price

                ? item

                : lowest;

        }

    );

}
/*==========================================================
                EXPORT FAVORITES
==========================================================*/

function exportFavorites(){

    const data=JSON.stringify(

        FavoritesState.items,

        null,

        4

    );

    const blob=new Blob(

        [data],

        {

            type:"application/json"

        }

    );

    const url=URL.createObjectURL(blob);

    const link=document.createElement("a");

    link.href=url;

    link.download="favorites.json";

    link.click();

    URL.revokeObjectURL(url);

}

/*==========================================================
                IMPORT FAVORITES
==========================================================*/

function importFavorites(items){

    if(!Array.isArray(items)){

        return false;

    }

    FavoritesState.items=[...items];

    refreshFavorites();

    return true;

}

/*==========================================================
                BACKUP
==========================================================*/

function backupFavorites(){

    localStorage.setItem(

        Favorites.storageKey+"_backup",

        JSON.stringify(FavoritesState.items)

    );

}

/*==========================================================
                RESTORE
==========================================================*/

function restoreFavorites(){

    const backup=localStorage.getItem(

        Favorites.storageKey+"_backup"

    );

    if(!backup){

        return false;

    }

    try{

        FavoritesState.items=

            JSON.parse(backup);

        refreshFavorites();

        return true;

    }

    catch(error){

        console.error(error);

        return false;

    }

}

/*==========================================================
                MERGE FAVORITES
==========================================================*/

function mergeFavorites(items){

    if(!Array.isArray(items)){

        return;

    }

    items.forEach(item=>{

        if(!favoriteExists(item.id)){

            FavoritesState.items.push(item);

        }

    });

    refreshFavorites();

}

/*==========================================================
                REMOVE DUPLICATES
==========================================================*/

function removeDuplicateFavorites(){

    const unique=[];

    const ids=new Set();

    FavoritesState.items.forEach(item=>{

        if(ids.has(item.id)){

            return;

        }

        ids.add(item.id);

        unique.push(item);

    });

    FavoritesState.items=unique;

    refreshFavorites();

}

/*==========================================================
                FAVORITES SIZE
==========================================================*/

function getFavoritesStorageSize(){

    return new Blob(

        [

            JSON.stringify(

                FavoritesState.items

            )

        ]

    ).size;

}

/*==========================================================
                LAST FAVORITE
==========================================================*/

function getLastFavorite(){

    if(isFavoritesEmpty()){

        return null;

    }

    return FavoritesState.items[

        FavoritesState.items.length-1

    ];

}

/*==========================================================
                FIRST FAVORITE
==========================================================*/

function getFirstFavorite(){

    if(isFavoritesEmpty()){

        return null;

    }

    return FavoritesState.items[0];

}
/*==========================================================
                ERROR HANDLING
==========================================================*/

window.addEventListener(

    "error",

    event=>{

        console.error(

            "[Favorites Error]",

            event.message

        );

    }

);

/*==========================================================
                STORAGE VALIDATION
==========================================================*/

function validateFavorites(){

    if(!Array.isArray(FavoritesState.items)){

        FavoritesState.items=[];

        saveFavorites();

    }

}

validateFavorites();

/*==========================================================
                PAGE READY
==========================================================*/

window.addEventListener(

    "load",

    ()=>{

        console.log(

            "Favorites Ready"

        );

    }

);

/*==========================================================
                GLOBAL API
==========================================================*/

window.Favorites=Favorites;

window.FavoritesState=FavoritesState;

window.addToFavorites=addToFavorites;

window.removeFromFavorites=removeFromFavorites;

window.toggleFavorite=toggleFavorite;

window.clearFavorites=clearFavorites;

window.getFavorites=getFavorites;

window.getFavorite=getFavorite;

window.favoriteExists=favoriteExists;

window.getFavoritesCount=getFavoritesCount;

window.searchFavorites=searchFavorites;

window.filterFavorites=filterFavorites;

window.sortFavorites=sortFavorites;

window.exportFavorites=exportFavorites;

window.importFavorites=importFavorites;

window.backupFavorites=backupFavorites;

window.restoreFavorites=restoreFavorites;

window.moveFavoriteToCart=moveFavoriteToCart;

window.moveAllFavoritesToCart=moveAllFavoritesToCart;

/*==========================================================
                VERSION
==========================================================*/

console.group(

    "%cFavorites",

    "color:#9b6a43;font-size:15px;font-weight:bold"

);

console.log(

    "Version :",

    "1.0.0"

);

console.log(

    "Items :",

    FavoritesState.totalItems

);

console.log(

    "Storage Key :",

    Favorites.storageKey

);

console.groupEnd();

/*==========================================================
                FREEZE CONFIG
==========================================================*/

Object.freeze(Favorites);

/*==========================================================
                END OF FAVORITES.JS
==========================================================*/