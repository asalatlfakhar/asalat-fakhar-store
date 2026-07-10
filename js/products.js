"use strict";

/*==========================================================
                أصالة الفخار المغربي
                PRODUCTS.JS
                Version 1.0.0
==========================================================*/

/*==========================================================
                PRODUCTS CONFIG
==========================================================*/

const Products={

    initialized:false,

    currency:"DH",

    imagePath:"assets/images/products/",

    perPage:12,

    featuredLimit:8,

    newLimit:8

};

/*==========================================================
                PRODUCTS STATE
==========================================================*/

const ProductsState={

    products:[],

    filtered:[],

    featured:[],

    newest:[],

    categories:[],

    currentCategory:"all",

    currentSearch:"",

    currentSort:"default",

    currentPage:1,

    totalPages:1,

    totalProducts:0,

    loading:false,

    view:"grid"

};

/*==========================================================
                HELPERS
==========================================================*/

function getProducts(){

    return ProductsState.filtered;

}

function getAllProducts(){

    return ProductsState.products;

}

function getProduct(id){

    return ProductsState.products.find(

        product=>String(product.id)===String(id)

    );

}

function productExists(id){

    return ProductsState.products.some(

        product=>String(product.id)===String(id)

    );

}

/*==========================================================
                LOAD PRODUCTS
==========================================================*/

function loadProducts(data=[]){

    if(!Array.isArray(data)){

        console.error(

            "Products must be an array."

        );

        return;

    }

    ProductsState.products=[...data];

    ProductsState.filtered=[...data];

    ProductsState.totalProducts=data.length;

    ProductsState.categories=

        getCategories();

    ProductsState.featured=

        getFeaturedProducts();

    ProductsState.newest=

        getNewestProducts();

    ProductsState.totalPages=Math.ceil(

        ProductsState.filtered.length/

        Products.perPage

    );

}

/*==========================================================
                CATEGORIES
==========================================================*/

function getCategories(){

    return[

        "all",

        ...new Set(

            ProductsState.products.map(

                product=>product.category

            )

        )

    ];

}

/*==========================================================
                FEATURED PRODUCTS
==========================================================*/

function getFeaturedProducts(){

    return ProductsState.products

        .filter(product=>product.featured)

        .slice(0,Products.featuredLimit);

}

/*==========================================================
                NEW PRODUCTS
==========================================================*/

function getNewestProducts(){

    return [...ProductsState.products]

        .sort(

            (a,b)=>

            new Date(b.createdAt)-

            new Date(a.createdAt)

        )

        .slice(0,Products.newLimit);

}

/*==========================================================
                RESET FILTERS
==========================================================*/

function resetProductFilters(){

    ProductsState.filtered=[

        ...ProductsState.products

    ];

    ProductsState.currentCategory="all";

    ProductsState.currentSearch="";

    ProductsState.currentSort="default";

    ProductsState.currentPage=1;

}

/*==========================================================
                INITIALIZATION
==========================================================*/

function initializeProducts(){

    if(Products.initialized){

        return;

    }

    Products.initialized=true;

    console.log(

        "Products Initialized"

    );

}

/*==========================================================
                PLACEHOLDERS
==========================================================*/

function renderProducts(){}

function renderFeaturedProducts(){}

function renderNewestProducts(){}

function filterProducts(){}

function sortProducts(){}

function searchProducts(){}

/*==========================================================
                DOM READY
==========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    initializeProducts

);
/*==========================================================
                RENDER PRODUCTS
==========================================================*/

function renderProducts(){

    const container=document.querySelector(

        ".products-grid"

    );

    if(!container){

        return;

    }

    if(!ProductsState.filtered.length){

        renderEmptyProducts(container);

        return;

    }

    const start=(

        ProductsState.currentPage-1

    )*Products.perPage;

    const end=start+Products.perPage;

    const products=ProductsState.filtered.slice(

        start,

        end

    );

    container.innerHTML=products.map(

        product=>createProductCard(product)

    ).join("");

    updateProductsCounter();

}

/*==========================================================
                PRODUCT CARD
==========================================================*/

function createProductCard(product){

    return`

    <article class="product-card">

        <div class="product-image">

            <img

                src="${product.image}"

                alt="${product.name}"

                loading="lazy"

            >

            ${product.featured?`

            <span class="badge featured">

                مميز

            </span>

            `:""}

        </div>

        <div class="product-content">

            <span class="product-category">

                ${product.category}

            </span>

            <h3>

                ${product.name}

            </h3>

            <p>

                ${product.shortDescription||""}

            </p>

            <div class="product-price">

                ${formatPrice(product.price)}

            </div>

            <div class="product-actions">

                <button

                    class="btn btn-primary"

                    data-product-action="cart"

                    data-id="${product.id}">

                    إضافة للسلة

                </button>

                <button

                    class="btn btn-outline"

                    data-product-action="favorite"

                    data-id="${product.id}">

                    ❤

                </button>

                <button

                    class="btn btn-light"

                    data-product-action="quick-view"

                    data-id="${product.id}">

                    عرض سريع

                </button>

            </div>

        </div>

    </article>

    `;

}

/*==========================================================
                FEATURED PRODUCTS
==========================================================*/

function renderFeaturedProducts(){

    renderProductSection(

        ".featured-products",

        ProductsState.featured

    );

}

/*==========================================================
                NEW PRODUCTS
==========================================================*/

function renderNewestProducts(){

    renderProductSection(

        ".new-products",

        ProductsState.newest

    );

}

/*==========================================================
                PRODUCT SECTION
==========================================================*/

function renderProductSection(

    selector,

    products

){

    const container=document.querySelector(selector);

    if(!container){

        return;

    }

    container.innerHTML=products.map(

        product=>createProductCard(product)

    ).join("");

}

/*==========================================================
                EMPTY STATE
==========================================================*/

function renderEmptyProducts(container){

    container.innerHTML=`

        <div class="empty-products">

            <i class="fa-solid fa-box-open"></i>

            <h3>

                لا توجد منتجات

            </h3>

            <p>

                لم يتم العثور على منتجات.

            </p>

        </div>

    `;

}

/*==========================================================
                GRID VIEW
==========================================================*/

function setGridView(){

    const container=document.querySelector(

        ".products-grid"

    );

    if(!container){

        return;

    }

    ProductsState.view="grid";

    container.classList.remove("list-view");

    container.classList.add("grid-view");

}

/*==========================================================
                LIST VIEW
==========================================================*/

function setListView(){

    const container=document.querySelector(

        ".products-grid"

    );

    if(!container){

        return;

    }

    ProductsState.view="list";

    container.classList.remove("grid-view");

    container.classList.add("list-view");

}

/*==========================================================
                PRODUCTS COUNTER
==========================================================*/

function updateProductsCounter(){

    document.querySelectorAll(

        ".products-count"

    ).forEach(counter=>{

        counter.textContent=

            ProductsState.filtered.length;

    });

}
/*==========================================================
                SEARCH PRODUCTS
==========================================================*/

function searchProducts(query=""){

    ProductsState.currentSearch=query.trim().toLowerCase();

    applyProductFilters();

}

/*==========================================================
                FILTER CATEGORY
==========================================================*/

function filterProducts(category="all"){

    ProductsState.currentCategory=category;

    applyProductFilters();

}

/*==========================================================
                SORT PRODUCTS
==========================================================*/

function sortProducts(sort="default"){

    ProductsState.currentSort=sort;

    applyProductFilters();

}

/*==========================================================
                APPLY FILTERS
==========================================================*/

function applyProductFilters(){

    let products=[...ProductsState.products];

    /* Category */

    if(ProductsState.currentCategory!=="all"){

        products=products.filter(product=>

            product.category===

            ProductsState.currentCategory

        );

    }

    /* Search */

    if(ProductsState.currentSearch){

        const keyword=

            ProductsState.currentSearch;

        products=products.filter(product=>{

            return(

                product.name

                    .toLowerCase()

                    .includes(keyword)||

                (product.shortDescription||"")

                    .toLowerCase()

                    .includes(keyword)||

                product.category

                    .toLowerCase()

                    .includes(keyword)

            );

        });

    }

    /* Sort */

    switch(ProductsState.currentSort){

        case "price-asc":

            products.sort(

                (a,b)=>a.price-b.price

            );

            break;

        case "price-desc":

            products.sort(

                (a,b)=>b.price-a.price

            );

            break;

        case "name":

            products.sort(

                (a,b)=>

                a.name.localeCompare(

                    b.name,

                    "ar"

                )

            );

            break;

        case "newest":

            products.sort(

                (a,b)=>

                new Date(b.createdAt)-

                new Date(a.createdAt)

            );

            break;

    }

    ProductsState.filtered=products;

    ProductsState.currentPage=1;

    ProductsState.totalPages=Math.max(

        1,

        Math.ceil(

            products.length/

            Products.perPage

        )

    );

    renderProducts();

}

/*==========================================================
                PAGINATION
==========================================================*/

function goToPage(page){

    if(

        page<1 ||

        page>

        ProductsState.totalPages

    ){

        return;

    }

    ProductsState.currentPage=page;

    renderProducts();

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}

/*==========================================================
                NEXT PAGE
==========================================================*/

function nextPage(){

    if(

        ProductsState.currentPage<

        ProductsState.totalPages

    ){

        goToPage(

            ProductsState.currentPage+1

        );

    }

}

/*==========================================================
                PREVIOUS PAGE
==========================================================*/

function previousPage(){

    if(

        ProductsState.currentPage>1

    ){

        goToPage(

            ProductsState.currentPage-1

        );

    }

}

/*==========================================================
                LOAD MORE
==========================================================*/

function loadMoreProducts(){

    if(

        ProductsState.currentPage<

        ProductsState.totalPages

    ){

        ProductsState.currentPage++;

        renderProducts();

    }

}

/*==========================================================
                RESULTS COUNT
==========================================================*/

function getFilteredCount(){

    return ProductsState.filtered.length;

}
/*==========================================================
                QUICK VIEW
==========================================================*/

function openProductQuickView(productId){

    const product=getProduct(productId);

    if(!product){

        return;

    }

    if(typeof openQuickView==="function"){

        openQuickView(product);

    }

}

/*==========================================================
                PRODUCT DETAILS
==========================================================*/

function openProductDetails(productId){

    const product=getProduct(productId);

    if(!product){

        return;

    }

    window.location.href=

        `product.html?id=${product.id}`;

}

/*==========================================================
                RELATED PRODUCTS
==========================================================*/

function getRelatedProducts(productId,limit=4){

    const product=getProduct(productId);

    if(!product){

        return[];

    }

    return ProductsState.products.filter(item=>{

        return(

            item.id!==product.id &&

            item.category===product.category

        );

    }).slice(0,limit);

}

/*==========================================================
                RENDER RELATED PRODUCTS
==========================================================*/

function renderRelatedProducts(productId){

    const container=document.querySelector(

        ".related-products"

    );

    if(!container){

        return;

    }

    const products=getRelatedProducts(productId);

    container.innerHTML=products.map(

        product=>createProductCard(product)

    ).join("");

}

/*==========================================================
                PRODUCT GALLERY
==========================================================*/

function renderProductGallery(product){

    const gallery=document.querySelector(

        ".product-gallery"

    );

    if(!gallery||!product.images){

        return;

    }

    gallery.innerHTML=product.images.map(image=>`

        <img

            src="${image}"

            alt="${product.name}"

            class="gallery-image"

        >

    `).join("");

}

/*==========================================================
                SHARE PRODUCT
==========================================================*/

async function shareProduct(productId){

    const product=getProduct(productId);

    if(!product){

        return;

    }

    if(navigator.share){

        try{

            await navigator.share({

                title:product.name,

                text:product.shortDescription,

                url:window.location.href

            });

        }

        catch(error){

            console.warn(error);

        }

    }else{

        if(typeof copyText==="function"){

            copyText(window.location.href);

        }

    }

}

/*==========================================================
                ADD TO CART
==========================================================*/

function addProductToCart(productId){

    const product=getProduct(productId);

    if(!product){

        return;

    }

    if(typeof addToCart==="function"){

        addToCart(product);

    }

}

/*==========================================================
                TOGGLE FAVORITE
==========================================================*/

function toggleProductFavorite(productId){

    const product=getProduct(productId);

    if(!product){

        return;

    }

    if(typeof toggleFavorite==="function"){

        toggleFavorite(product);

    }

}

/*==========================================================
                PRODUCT STATISTICS
==========================================================*/

function getProductsStatistics(){

    return{

        total:ProductsState.products.length,

        filtered:ProductsState.filtered.length,

        categories:ProductsState.categories.length,

        featured:ProductsState.featured.length,

        newest:ProductsState.newest.length

    };

}
/*==========================================================
                PRODUCT EVENTS
==========================================================*/

function initializeProductEvents(){

    document.addEventListener(

        "click",

        handleProductActions

    );

}

/*==========================================================
                HANDLE ACTIONS
==========================================================*/

function handleProductActions(event){

    const button=event.target.closest(

        "[data-product-action]"

    );

    if(!button){

        return;

    }

    const action=button.dataset.productAction;

    const id=button.dataset.id;

    switch(action){

        case "cart":

            addProductToCart(id);

            break;

        case "favorite":

            toggleProductFavorite(id);

            break;

        case "quick-view":

            openProductQuickView(id);

            break;

        case "details":

            openProductDetails(id);

            break;

        case "share":

            shareProduct(id);

            break;

    }

}

/*==========================================================
                LANGUAGE SUPPORT
==========================================================*/

document.addEventListener(

    "languageChanged",

    ()=>{

        renderProducts();

        renderFeaturedProducts();

        renderNewestProducts();

    }

);

/*==========================================================
                ANIMATION SUPPORT
==========================================================*/

function initializeProductAnimations(){

    if(typeof initializeRevealAnimations==="function"){

        initializeRevealAnimations();

    }

}

/*==========================================================
                REFRESH
==========================================================*/

function refreshProducts(){

    applyProductFilters();

}

/*==========================================================
                ERROR HANDLING
==========================================================*/

window.addEventListener(

    "error",

    event=>{

        console.error(

            "[Products Error]",

            event.message

        );

    }

);

/*==========================================================
                GLOBAL API
==========================================================*/

window.Products=Products;

window.ProductsState=ProductsState;

window.loadProducts=loadProducts;

window.getProducts=getProducts;

window.getAllProducts=getAllProducts;

window.getProduct=getProduct;

window.searchProducts=searchProducts;

window.filterProducts=filterProducts;

window.sortProducts=sortProducts;

window.renderProducts=renderProducts;

window.renderFeaturedProducts=

    renderFeaturedProducts;

window.renderNewestProducts=

    renderNewestProducts;

window.refreshProducts=

    refreshProducts;

window.addProductToCart=

    addProductToCart;

window.toggleProductFavorite=

    toggleProductFavorite;

window.openProductQuickView=

    openProductQuickView;

window.openProductDetails=

    openProductDetails;

window.shareProduct=

    shareProduct;

/*==========================================================
                INITIALIZATION
==========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        initializeProductEvents();

        initializeProductAnimations();

        renderProducts();

        renderFeaturedProducts();

        renderNewestProducts();

    }

);

/*==========================================================
                VERSION
==========================================================*/

console.group(

    "%cProducts",

    "color:#9b6a43;font-size:15px;font-weight:bold"

);

console.log(

    "Version :",

    "1.0.0"

);

console.log(

    "Products :",

    ProductsState.products.length

);

console.log(

    "Categories :",

    ProductsState.categories.length

);

console.groupEnd();

/*==========================================================
                FREEZE CONFIG
==========================================================*/

Object.freeze(Products);

/*==========================================================
                END OF PRODUCTS.JS
==========================================================*/