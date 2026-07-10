"use strict";

/*==========================================================
                أصالة الفخار المغربي
                CART.JS
                Version 1.0.0
==========================================================*/

/*==========================================================
                CART CONFIG
==========================================================*/

const Cart = {

    storageKey: "asalat_cart",

    currency: "DH",

    shipping: 0,

    tax: 0,

    discount: 0,

    initialized: false

};

/*==========================================================
                CART STATE
==========================================================*/

const CartState = {

    items: [],

    totalItems: 0,

    subtotal: 0,

    total: 0,

    shipping: 0,

    tax: 0,

    discount: 0

};

/*==========================================================
                STORAGE
==========================================================*/

function loadCart(){

    const data = localStorage.getItem(

        Cart.storageKey

    );

    if(!data){

        CartState.items = [];

        return;

    }

    try{

        CartState.items = JSON.parse(data);

    }

    catch(error){

        console.error(error);

        CartState.items = [];

    }

}

function saveCart(){

    localStorage.setItem(

        Cart.storageKey,

        JSON.stringify(CartState.items)

    );

}

/*==========================================================
                HELPERS
==========================================================*/

function getCartItems(){

    return CartState.items;

}

function getCartItem(productId){

    return CartState.items.find(

        item=>item.id===productId

    );

}

function cartHasItem(productId){

    return CartState.items.some(

        item=>item.id===productId

    );

}

/*==========================================================
                RESET
==========================================================*/

function resetCartState(){

    CartState.totalItems = 0;

    CartState.subtotal = 0;

    CartState.total = 0;

    CartState.shipping = 0;

    CartState.tax = 0;

    CartState.discount = 0;

}

/*==========================================================
                INITIALIZE
==========================================================*/

function initializeCart(){

    if(Cart.initialized){

        return;

    }

    Cart.initialized = true;

    loadCart();

    calculateCart();

    updateCartCounter();

    renderMiniCart();

    console.log(

        "Cart Initialized"

    );

}

/*==========================================================
                PLACEHOLDERS
==========================================================*/

function calculateCart(){}

function updateCartCounter(){}

function renderMiniCart(){}

/*==========================================================
                DOM READY
==========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    initializeCart

);
/*==========================================================
                ADD TO CART
==========================================================*/

function addToCart(product,quantity=1){

    if(!product){

        return;

    }

    const existingItem=getCartItem(product.id);

    if(existingItem){

        existingItem.quantity+=quantity;

    }else{

        CartState.items.push({

            id:product.id,

            name:product.name,

            image:product.image,

            price:Number(product.price),

            quantity:quantity,

            category:product.category||""

        });

    }

    refreshCart();

    if(typeof toastSuccess==="function"){

        toastSuccess("تمت إضافة المنتج إلى السلة");

    }

}

/*==========================================================
                REMOVE FROM CART
==========================================================*/

function removeFromCart(productId){

    CartState.items=CartState.items.filter(

        item=>item.id!==productId

    );

    refreshCart();

    if(typeof toastInfo==="function"){

        toastInfo("تم حذف المنتج من السلة");

    }

}

/*==========================================================
                UPDATE QUANTITY
==========================================================*/

function updateCartQuantity(productId,quantity){

    const item=getCartItem(productId);

    if(!item){

        return;

    }

    quantity=Number(quantity);

    if(quantity<=0){

        removeFromCart(productId);

        return;

    }

    item.quantity=quantity;

    refreshCart();

}

/*==========================================================
                INCREASE QUANTITY
==========================================================*/

function increaseQuantity(productId){

    const item=getCartItem(productId);

    if(!item){

        return;

    }

    item.quantity++;

    refreshCart();

}

/*==========================================================
                DECREASE QUANTITY
==========================================================*/

function decreaseQuantity(productId){

    const item=getCartItem(productId);

    if(!item){

        return;

    }

    if(item.quantity===1){

        removeFromCart(productId);

        return;

    }

    item.quantity--;

    refreshCart();

}

/*==========================================================
                CLEAR CART
==========================================================*/

function clearCart(){

    CartState.items=[];

    refreshCart();

    if(typeof toastWarning==="function"){

        toastWarning("تم إفراغ السلة");

    }

}

/*==========================================================
                REFRESH CART
==========================================================*/

function refreshCart(){

    calculateCart();

    saveCart();

    updateCartCounter();

    renderMiniCart();

}

/*==========================================================
                GET QUANTITY
==========================================================*/

function getCartQuantity(){

    return CartState.items.reduce(

        (total,item)=>total+item.quantity,

        0

    );

}

/*==========================================================
                IS EMPTY
==========================================================*/

function isCartEmpty(){

    return CartState.items.length===0;

}

/*==========================================================
                EXISTS
==========================================================*/

function cartContains(productId){

    return cartHasItem(productId);

}
/*==========================================================
                CALCULATE CART
==========================================================*/

function calculateCart(){

    resetCartState();

    CartState.subtotal = CartState.items.reduce(

        (total,item)=>{

            CartState.totalItems += item.quantity;

            return total + (item.price * item.quantity);

        },

        0

    );

    calculateShipping();

    calculateTax();

    CartState.total =

        CartState.subtotal +

        CartState.shipping +

        CartState.tax;

}

/*==========================================================
                SHIPPING
==========================================================*/

function calculateShipping(){

    if(CartState.subtotal === 0){

        CartState.shipping = 0;

        return;

    }

    if(CartState.subtotal >= 500){

        CartState.shipping = 0;

        return;

    }

    CartState.shipping = 35;

}

/*==========================================================
                TAX
==========================================================*/

function calculateTax(){

    CartState.tax = Number(

        (CartState.subtotal * 0.20).toFixed(2)

    );

}

/*==========================================================
                SUMMARY
==========================================================*/

function getCartSummary(){

    return{

        items: CartState.totalItems,

        subtotal: CartState.subtotal,

        shipping: CartState.shipping,

        tax: CartState.tax,

        total: CartState.total

    };

}

/*==========================================================
                ITEM TOTAL
==========================================================*/

function getItemTotal(item){

    return item.price * item.quantity;

}

/*==========================================================
                CART TOTAL
==========================================================*/

function getCartTotal(){

    return CartState.total;

}

/*==========================================================
                SUBTOTAL
==========================================================*/

function getSubtotal(){

    return CartState.subtotal;

}
/*==========================================================
                RENDER MINI CART
==========================================================*/

function renderMiniCart(){

    const container=document.querySelector(

        ".mini-cart-body"

    );

    if(!container){

        return;

    }

    if(isCartEmpty()){

        renderEmptyCart(container);

        updateCartCounter();

        return;

    }

    container.innerHTML=CartState.items.map(item=>`

        <div class="cart-item">

            <img

                src="${item.image}"

                alt="${item.name}"

            >

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <span>

                    ${item.price} ${Cart.currency}

                </span>

                <div class="cart-quantity">

                    <button

                        onclick="decreaseQuantity('${item.id}')">

                        -

                    </button>

                    <span>${item.quantity}</span>

                    <button

                        onclick="increaseQuantity('${item.id}')">

                        +

                    </button>

                </div>

            </div>

            <button

                class="remove-item"

                onclick="removeFromCart('${item.id}')">

                ✕

            </button>

        </div>

    `).join("");

    updateCartFooter();

    updateCartCounter();

}

/*==========================================================
                EMPTY CART
==========================================================*/

function renderEmptyCart(container){

    container.innerHTML=`

        <div class="empty-cart">

            <i class="fa-solid fa-cart-shopping"></i>

            <h3>السلة فارغة</h3>

            <p>

                لم تقم بإضافة أي منتج بعد.

            </p>

        </div>

    `;

    updateCartFooter();

}

/*==========================================================
                CART FOOTER
==========================================================*/

function updateCartFooter(){

    const total=document.querySelector(

        ".cart-total-price"

    );

    if(total){

        total.textContent=

            formatPrice(CartState.total);

    }

    const subtotal=document.querySelector(

        ".cart-subtotal"

    );

    if(subtotal){

        subtotal.textContent=

            formatPrice(CartState.subtotal);

    }

}

/*==========================================================
                CART COUNTER
==========================================================*/

function updateCartCounter(){

    const counters=document.querySelectorAll(

        ".cart-count,.count"

    );

    counters.forEach(counter=>{

        counter.textContent=

            CartState.totalItems;

    });

}

/*==========================================================
                REFRESH DISPLAY
==========================================================*/

function refreshCartDisplay(){

    calculateCart();

    renderMiniCart();

    updateCartCounter();

}

/*==========================================================
                FIND ITEM INDEX
==========================================================*/

function findCartItemIndex(productId){

    return CartState.items.findIndex(

        item=>item.id===productId

    );

}

/*==========================================================
                GET CART LENGTH
==========================================================*/

function getCartLength(){

    return CartState.items.length;

}
/*==========================================================
                MINI CART
==========================================================*/

function openCart(){

    const cart=document.querySelector(".mini-cart");

    const overlay=document.querySelector(".cart-overlay");

    if(!cart || !overlay){

        return;

    }

    cart.classList.add("active");

    overlay.classList.add("active");

    document.body.style.overflow="hidden";

    AppState.cartOpen=true;

}

/*==========================================================
                CLOSE CART
==========================================================*/

function closeCart(){

    const cart=document.querySelector(".mini-cart");

    const overlay=document.querySelector(".cart-overlay");

    if(!cart || !overlay){

        return;

    }

    cart.classList.remove("active");

    overlay.classList.remove("active");

    document.body.style.overflow="";

    AppState.cartOpen=false;

}

/*==========================================================
                TOGGLE CART
==========================================================*/

function toggleCart(){

    if(AppState.cartOpen){

        closeCart();

    }else{

        openCart();

    }

}

/*==========================================================
                INITIALIZE CART EVENTS
==========================================================*/

function initializeCartEvents(){

    const cartButton=document.querySelector(".cart-button");

    const closeButton=document.querySelector(".close-cart");

    const overlay=document.querySelector(".cart-overlay");

    if(cartButton){

        cartButton.addEventListener(

            "click",

            openCart

        );

    }

    if(closeButton){

        closeButton.addEventListener(

            "click",

            closeCart

        );

    }

    if(overlay){

        overlay.addEventListener(

            "click",

            closeCart

        );

    }

}

/*==========================================================
                ESCAPE KEY
==========================================================*/

document.addEventListener(

    "keydown",

    event=>{

        if(

            event.key==="Escape" &&

            AppState.cartOpen

        ){

            closeCart();

        }

    }

);

/*==========================================================
                AUTO CLOSE ON RESIZE
==========================================================*/

window.addEventListener(

    "resize",

    ()=>{

        if(

            window.innerWidth>992 &&

            AppState.cartOpen

        ){

            closeCart();

        }

    }

);

/*==========================================================
                OPEN AFTER ADD
==========================================================*/

function openCartAfterAdd(){

    openCart();

}

/*==========================================================
                INITIALIZE
==========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    initializeCartEvents

);
/*==========================================================
                CHECKOUT VALIDATION
==========================================================*/

function validateCheckout(){

    if(isCartEmpty()){

        if(typeof toastWarning==="function"){

            toastWarning("السلة فارغة");

        }

        return false;

    }

    return true;

}

/*==========================================================
                ORDER SUMMARY
==========================================================*/

function getOrderSummary(){

    return{

        items:[...CartState.items],

        totalItems:CartState.totalItems,

        subtotal:CartState.subtotal,

        shipping:CartState.shipping,

        tax:CartState.tax,

        total:CartState.total,

        currency:Cart.currency

    };

}

/*==========================================================
                FORMAT CURRENCY
==========================================================*/

function formatCurrency(value){

    return new Intl.NumberFormat(

        "ar-MA",

        {

            minimumFractionDigits:2,

            maximumFractionDigits:2

        }

    ).format(value)+" "+Cart.currency;

}

/*==========================================================
                CHECKOUT DATA
==========================================================*/

function prepareCheckoutData(){

    if(!validateCheckout()){

        return null;

    }

    return{

        order:getOrderSummary(),

        createdAt:new Date().toISOString()

    };

}

/*==========================================================
                PROCEED TO CHECKOUT
==========================================================*/

function proceedToCheckout(){

    const data=prepareCheckoutData();

    if(!data){

        return;

    }

    console.log(

        "Checkout Data:",

        data

    );

    if(typeof toastInfo==="function"){

        toastInfo("جاري الانتقال إلى صفحة الدفع...");

    }

    /*
        window.location.href="checkout.html";
    */

}

/*==========================================================
                DOWNLOAD ORDER
==========================================================*/

function exportOrder(){

    const data=getOrderSummary();

    const file=new Blob(

        [

            JSON.stringify(

                data,

                null,

                4

            )

        ],

        {

            type:"application/json"

        }

    );

    const url=URL.createObjectURL(file);

    const link=document.createElement("a");

    link.href=url;

    link.download="order.json";

    link.click();

    URL.revokeObjectURL(url);

}

/*==========================================================
                ESTIMATED DELIVERY
==========================================================*/

function getEstimatedDelivery(days=3){

    const date=new Date();

    date.setDate(

        date.getDate()+days

    );

    return date.toLocaleDateString(

        "ar-MA"

    );

}

/*==========================================================
                SHIPPING STATUS
==========================================================*/

function getShippingStatus(){

    if(CartState.shipping===0){

        return "شحن مجاني";

    }

    return "شحن مدفوع";

}

/*==========================================================
                PAYMENT METHODS
==========================================================*/

const PaymentMethods=[

    "Cash On Delivery",

    "Credit Card",

    "Bank Transfer"

];
/*==========================================================
                CART EVENTS
==========================================================*/

function initializeCartActions(){

    document.addEventListener("click",(event)=>{

        const button=event.target.closest("[data-cart-action]");

        if(!button){

            return;

        }

        const action=button.dataset.cartAction;

        const productId=button.dataset.id;

        switch(action){

            case "increase":

                increaseQuantity(productId);

                break;

            case "decrease":

                decreaseQuantity(productId);

                break;

            case "remove":

                removeFromCart(productId);

                break;

            case "clear":

                clearCart();

                break;

            case "checkout":

                proceedToCheckout();

                break;

        }

    });

}

/*==========================================================
                AUTO SAVE
==========================================================*/

function autoSaveCart(){

    saveCart();

}

/*==========================================================
                STORAGE SYNC
==========================================================*/

window.addEventListener(

    "storage",

    event=>{

        if(event.key!==Cart.storageKey){

            return;

        }

        loadCart();

        calculateCart();

        renderMiniCart();

        updateCartCounter();

    }

);

/*==========================================================
                REFRESH UI
==========================================================*/

function refreshCartUI(){

    calculateCart();

    renderMiniCart();

    updateCartCounter();

}

/*==========================================================
                ITEM COUNT
==========================================================*/

function getItemCount(productId){

    const item=getCartItem(productId);

    return item ? item.quantity : 0;

}

/*==========================================================
                ITEM EXISTS
==========================================================*/

function itemExists(productId){

    return cartHasItem(productId);

}

/*==========================================================
                SAVE BEFORE EXIT
==========================================================*/

window.addEventListener(

    "beforeunload",

    autoSaveCart

);

/*==========================================================
                INITIALIZE EVENTS
==========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        initializeCartActions();

        refreshCartUI();

    }

);
/*==========================================================
                ERROR HANDLING
==========================================================*/

window.addEventListener(

    "error",

    event=>{

        console.error(

            "[Cart Error]",

            event.message

        );

    }

);

/*==========================================================
                CART READY
==========================================================*/

window.addEventListener(

    "load",

    ()=>{

        console.log(

            "Cart Ready"

        );

    }

);

/*==========================================================
                GLOBAL API
==========================================================*/

window.Cart = Cart;

window.CartState = CartState;

window.addToCart = addToCart;

window.removeFromCart = removeFromCart;

window.updateCartQuantity = updateCartQuantity;

window.increaseQuantity = increaseQuantity;

window.decreaseQuantity = decreaseQuantity;

window.clearCart = clearCart;

window.openCart = openCart;

window.closeCart = closeCart;

window.toggleCart = toggleCart;

window.getCartItems = getCartItems;

window.getCartSummary = getCartSummary;

window.getCartTotal = getCartTotal;

window.getSubtotal = getSubtotal;

window.getCartQuantity = getCartQuantity;

window.getItemCount = getItemCount;

window.prepareCheckoutData = prepareCheckoutData;

window.proceedToCheckout = proceedToCheckout;

window.exportOrder = exportOrder;

/*==========================================================
                FREEZE CONFIG
==========================================================*/

Object.freeze(Cart);

/*==========================================================
                VERSION
==========================================================*/

console.group(

    "%cShopping Cart",

    "color:#9b6a43;font-size:15px;font-weight:bold"

);

console.log(

    "Version :", "1.0.0"

);

console.log(

    "Items :", CartState.items.length

);

console.log(

    "Currency :", Cart.currency

);

console.groupEnd();

/*==========================================================
                END OF CART.JS
==========================================================*/