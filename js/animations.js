"use strict";

/*==========================================================
                أصالة الفخار المغربي
                ANIMATIONS.JS
                Version 1.0.0
==========================================================*/

/*==========================================================
                ANIMATION MANAGER
==========================================================*/

const AnimationManager={

    initialized:false,

    version:"1.0.0"

};

/*==========================================================
                ANIMATION STATE
==========================================================*/

const AnimationState={

    enabled:true,

    reducedMotion:false,

    observers:[],

    animatedElements:0,

    running:false

};

/*==========================================================
                DOM CACHE
==========================================================*/

const AnimationDOM={

    body:document.body,

    revealElements:document.querySelectorAll(

        ".reveal,.reveal-left,.reveal-right,.reveal-scale,.reveal-rotate,.blur-reveal,.zoom-reveal,.clip-reveal"

    ),

    counters:document.querySelectorAll(

        "[data-counter]"

    ),

    progressBars:document.querySelectorAll(

        "[data-progress]"

    ),

    floatingElements:document.querySelectorAll(

        ".floating"

    ),

    parallaxElements:document.querySelectorAll(

        ".parallax-slow,.parallax-medium,.parallax-fast"

    )

};

/*==========================================================
                HELPERS
==========================================================*/

const AnimationHelpers={

    addClass(element,className){

        if(element){

            element.classList.add(className);

        }

    },

    removeClass(element,className){

        if(element){

            element.classList.remove(className);

        }

    },

    hasClass(element,className){

        if(!element){

            return false;

        }

        return element.classList.contains(className);

    },

    isVisible(element){

        const rect=element.getBoundingClientRect();

        return(

            rect.top<window.innerHeight &&

            rect.bottom>0

        );

    },

    prefersReducedMotion(){

        return window.matchMedia(

            "(prefers-reduced-motion: reduce)"

        ).matches;

    }

};

/*==========================================================
                INITIALIZATION
==========================================================*/

function initializeAnimations(){

    if(AnimationManager.initialized){

        return;

    }

    AnimationManager.initialized=true;

    AnimationState.reducedMotion=

        AnimationHelpers.prefersReducedMotion();

    if(AnimationState.reducedMotion){

        AnimationState.enabled=false;

        console.log(

            "Reduced Motion Enabled"

        );

        return;

    }

    initializeRevealAnimations();

    initializeCounterAnimations();

    initializeProgressAnimations();

    initializeParallaxAnimations();

    initializeHoverAnimations();

    console.log(

        "Animations Initialized"

    );

}

/*==========================================================
                PLACEHOLDERS
==========================================================*/

function initializeRevealAnimations(){}

function initializeCounterAnimations(){}

function initializeProgressAnimations(){}

function initializeParallaxAnimations(){}

function initializeHoverAnimations(){}

/*==========================================================
                DOM READY
==========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    initializeAnimations

);
/*==========================================================
                REVEAL ANIMATIONS
==========================================================*/

function initializeRevealAnimations(){

    if(!AnimationDOM.revealElements.length){

        return;

    }

    const observer=new IntersectionObserver(

        handleRevealEntries,

        {

            threshold:0.15,

            rootMargin:"0px 0px -80px 0px"

        }

    );

    AnimationState.observers.push(observer);

    AnimationDOM.revealElements.forEach(element=>{

        observer.observe(element);

    });

}

/*==========================================================
                REVEAL OBSERVER
==========================================================*/

function handleRevealEntries(entries,observer){

    entries.forEach(entry=>{

        if(!entry.isIntersecting){

            return;

        }

        revealElement(entry.target);

        observer.unobserve(entry.target);

    });

}

/*==========================================================
                REVEAL ELEMENT
==========================================================*/

function revealElement(element){

    if(!element){

        return;

    }

    element.classList.add("active");

    AnimationState.animatedElements++;

}

/*==========================================================
                STAGGER GROUPS
==========================================================*/

function initializeStaggerGroups(){

    const groups=document.querySelectorAll(".stagger");

    groups.forEach(group=>{

        const children=[...group.children];

        children.forEach((child,index)=>{

            child.style.animationDelay=`${index*0.1}s`;

        });

    });

}

initializeStaggerGroups();

/*==========================================================
                FADE CASCADE
==========================================================*/

function initializeFadeCascade(){

    const groups=document.querySelectorAll(".fade-cascade");

    groups.forEach(group=>{

        [...group.children].forEach((child,index)=>{

            child.style.animationDelay=`${index*0.12}s`;

        });

    });

}

initializeFadeCascade();

/*==========================================================
                OBSERVE NEW ELEMENT
==========================================================*/

function observeAnimation(element){

    if(!element){

        return;

    }

    const observer=AnimationState.observers[0];

    if(observer){

        observer.observe(element);

    }

}

/*==========================================================
                RESET ANIMATION
==========================================================*/

function resetAnimation(element){

    if(!element){

        return;

    }

    element.classList.remove("active");

}

/*==========================================================
                REPLAY ANIMATION
==========================================================*/

function replayAnimation(element){

    if(!element){

        return;

    }

    resetAnimation(element);

    requestAnimationFrame(()=>{

        requestAnimationFrame(()=>{

            revealElement(element);

        });

    });

}

/*==========================================================
                REPLAY ALL
==========================================================*/

function replayAllAnimations(){

    AnimationDOM.revealElements.forEach(element=>{

        replayAnimation(element);

    });

}

/*==========================================================
                ANIMATION COUNT
==========================================================*/

function getAnimatedElements(){

    return AnimationState.animatedElements;

}
/*==========================================================
                COUNTER ANIMATIONS
==========================================================*/

function initializeCounterAnimations(){

    if(!AnimationDOM.counters.length){

        return;

    }

    const observer=new IntersectionObserver(

        handleCounterEntries,

        {

            threshold:0.4

        }

    );

    AnimationState.observers.push(observer);

    AnimationDOM.counters.forEach(counter=>{

        observer.observe(counter);

    });

}

/*==========================================================
                COUNTER OBSERVER
==========================================================*/

function handleCounterEntries(entries,observer){

    entries.forEach(entry=>{

        if(!entry.isIntersecting){

            return;

        }

        animateCounter(entry.target);

        observer.unobserve(entry.target);

    });

}

/*==========================================================
                ANIMATE COUNTER
==========================================================*/

function animateCounter(element){

    const target=Number(

        element.dataset.counter||0

    );

    const duration=2000;

    const start=performance.now();

    function update(time){

        const progress=Math.min(

            (time-start)/duration,

            1

        );

        const value=Math.floor(

            progress*target

        );

        element.textContent=value.toLocaleString("ar-MA");

        if(progress<1){

            requestAnimationFrame(update);

        }else{

            element.textContent=

                target.toLocaleString("ar-MA");

        }

    }

    requestAnimationFrame(update);

}

/*==========================================================
                PROGRESS BARS
==========================================================*/

function initializeProgressAnimations(){

    if(!AnimationDOM.progressBars.length){

        return;

    }

    const observer=new IntersectionObserver(

        handleProgressEntries,

        {

            threshold:.25

        }

    );

    AnimationState.observers.push(observer);

    AnimationDOM.progressBars.forEach(bar=>{

        observer.observe(bar);

    });

}

/*==========================================================
                PROGRESS OBSERVER
==========================================================*/

function handleProgressEntries(entries,observer){

    entries.forEach(entry=>{

        if(!entry.isIntersecting){

            return;

        }

        animateProgress(entry.target);

        observer.unobserve(entry.target);

    });

}

/*==========================================================
                ANIMATE PROGRESS
==========================================================*/

function animateProgress(element){

    const value=Number(

        element.dataset.progress||0

    );

    element.style.width="0%";

    requestAnimationFrame(()=>{

        element.style.transition=

            "width 1.5s ease";

        element.style.width=`${value}%`;

    });

}

/*==========================================================
                CIRCULAR PROGRESS
==========================================================*/

function animateCircularProgress(element){

    const value=Number(

        element.dataset.progress||0

    );

    const circumference=339.292;

    const offset=

        circumference-

        (value/100)*circumference;

    element.style.strokeDasharray=

        circumference;

    element.style.strokeDashoffset=

        offset;

}

/*==========================================================
                PERCENTAGE LABEL
==========================================================*/

function animatePercentage(label,target){

    let value=0;

    const timer=setInterval(()=>{

        value++;

        label.textContent=value+"%";

        if(value>=target){

            clearInterval(timer);

        }

    },15);

}

/*==========================================================
                RESET PROGRESS
==========================================================*/

function resetProgress(element){

    if(!element){

        return;

    }

    element.style.width="0%";

}

/*==========================================================
                RESET COUNTER
==========================================================*/

function resetCounter(element){

    if(!element){

        return;

    }

    element.textContent="0";

}
/*==========================================================
                PARALLAX ANIMATIONS
==========================================================*/

function initializeParallaxAnimations(){

    if(!AnimationDOM.parallaxElements.length){

        return;

    }

    window.addEventListener(

        "scroll",

        handleParallax,

        {

            passive:true

        }

    );

}

/*==========================================================
                PARALLAX HANDLER
==========================================================*/

function handleParallax(){

    const scroll=window.pageYOffset;

    AnimationDOM.parallaxElements.forEach(element=>{

        let speed=.3;

        if(element.classList.contains("parallax-medium")){

            speed=.5;

        }

        if(element.classList.contains("parallax-fast")){

            speed=.7;

        }

        element.style.transform=

            `translateY(${scroll*speed}px)`;

    });

}

/*==========================================================
                FLOATING ELEMENTS
==========================================================*/

function initializeFloatingAnimation(){

    AnimationDOM.floatingElements.forEach(

        (element,index)=>{

            element.style.animationDelay=

                `${index*.3}s`;

        }

    );

}

initializeFloatingAnimation();

/*==========================================================
                TILT CARDS
==========================================================*/

function initializeTiltCards(){

    const cards=document.querySelectorAll(

        ".hover-tilt"

    );

    cards.forEach(card=>{

        card.addEventListener(

            "mousemove",

            handleTiltMove

        );

        card.addEventListener(

            "mouseleave",

            resetTilt

        );

    });

}

/*==========================================================
                HANDLE TILT
==========================================================*/

function handleTiltMove(event){

    const card=event.currentTarget;

    const rect=card.getBoundingClientRect();

    const x=event.clientX-rect.left;

    const y=event.clientY-rect.top;

    const rotateY=((x/rect.width)-0.5)*12;

    const rotateX=((y/rect.height)-0.5)*-12;

    card.style.transform=

        `perspective(1000px)
         rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)
         scale(1.03)`;

}

/*==========================================================
                RESET TILT
==========================================================*/

function resetTilt(event){

    event.currentTarget.style.transform="";

}

/*==========================================================
                MOUSE FOLLOW
==========================================================*/

function initializeMouseFollower(){

    const follower=document.querySelector(

        ".mouse-follower"

    );

    if(!follower){

        return;

    }

    document.addEventListener(

        "mousemove",

        event=>{

            follower.style.left=

                `${event.clientX}px`;

            follower.style.top=

                `${event.clientY}px`;

        }

    );

}

/*==========================================================
                FLOATING ICONS
==========================================================*/

function animateFloatingIcons(){

    document.querySelectorAll(

        ".floating-icon"

    ).forEach(

        (icon,index)=>{

            icon.style.animationDelay=

                `${index*.2}s`;

        }

    );

}

/*==========================================================
                INITIALIZE EFFECTS
==========================================================*/

initializeTiltCards();

initializeMouseFollower();

animateFloatingIcons();
/*==========================================================
                HOVER ANIMATIONS
==========================================================*/

function initializeHoverAnimations(){

    initializeRippleEffect();

    initializeMagneticButtons();

    initializeButtonPress();

    initializeGlowEffects();

}

/*==========================================================
                RIPPLE EFFECT
==========================================================*/

function initializeRippleEffect(){

    document.querySelectorAll(".ripple").forEach(button=>{

        button.addEventListener("click",createRipple);

    });

}

function createRipple(event){

    const button=event.currentTarget;

    const ripple=document.createElement("span");

    const rect=button.getBoundingClientRect();

    const size=Math.max(rect.width,rect.height);

    ripple.className="ripple-effect";

    ripple.style.width=`${size}px`;

    ripple.style.height=`${size}px`;

    ripple.style.left=`${event.clientX-rect.left-size/2}px`;

    ripple.style.top=`${event.clientY-rect.top-size/2}px`;

    button.appendChild(ripple);

    ripple.addEventListener("animationend",()=>{

        ripple.remove();

    });

}

/*==========================================================
                MAGNETIC BUTTONS
==========================================================*/

function initializeMagneticButtons(){

    document.querySelectorAll(".magnetic").forEach(button=>{

        button.addEventListener("mousemove",handleMagneticMove);

        button.addEventListener("mouseleave",resetMagnetic);

    });

}

function handleMagneticMove(event){

    const button=event.currentTarget;

    const rect=button.getBoundingClientRect();

    const x=event.clientX-rect.left-rect.width/2;

    const y=event.clientY-rect.top-rect.height/2;

    button.style.transform=

        `translate(${x*0.2}px,${y*0.2}px)`;

}

function resetMagnetic(event){

    event.currentTarget.style.transform="";

}

/*==========================================================
                BUTTON PRESS
==========================================================*/

function initializeButtonPress(){

    document.querySelectorAll(".btn").forEach(button=>{

        button.addEventListener("mousedown",()=>{

            button.style.transform="scale(.96)";

        });

        button.addEventListener("mouseup",()=>{

            button.style.transform="";

        });

        button.addEventListener("mouseleave",()=>{

            button.style.transform="";

        });

    });

}

/*==========================================================
                GLOW EFFECTS
==========================================================*/

function initializeGlowEffects(){

    document.querySelectorAll(".hover-glow").forEach(element=>{

        element.addEventListener("mouseenter",()=>{

            element.classList.add("glow");

        });

        element.addEventListener("mouseleave",()=>{

            element.classList.remove("glow");

        });

    });

}

/*==========================================================
                IMAGE HOVER
==========================================================*/

function initializeImageHover(){

    document.querySelectorAll(".product-image").forEach(image=>{

        image.addEventListener("mouseenter",()=>{

            image.classList.add("hover-scale");

        });

        image.addEventListener("mouseleave",()=>{

            image.classList.remove("hover-scale");

        });

    });

}

initializeImageHover();

/*==========================================================
                CURSOR POINTER
==========================================================*/

document.querySelectorAll(

    ".btn,.product-card,.category-card"

).forEach(element=>{

    element.addEventListener("mouseenter",()=>{

        document.body.classList.add("cursor-active");

    });

    element.addEventListener("mouseleave",()=>{

        document.body.classList.remove("cursor-active");

    });

});
/*==========================================================
                LOADER ANIMATIONS
==========================================================*/

function initializeLoaderAnimations(){

    const loader=document.querySelector(".loader");

    if(!loader){

        return;

    }

    window.addEventListener("load",()=>{

        loader.classList.add("loader-hide");

        setTimeout(()=>{

            loader.remove();

        },500);

    });

}

/*==========================================================
                PAGE TRANSITIONS
==========================================================*/

function initializePageTransitions(){

    document.querySelectorAll("a").forEach(link=>{

        const href=link.getAttribute("href");

        if(

            !href ||

            href.startsWith("#") ||

            href.startsWith("javascript:") ||

            link.target==="_blank"

        ){

            return;

        }

        link.addEventListener("click",event=>{

            event.preventDefault();

            document.body.classList.add("page-transition");

            setTimeout(()=>{

                window.location.href=href;

            },300);

        });

    });

}

/*==========================================================
                SKELETON LOADING
==========================================================*/

function showSkeleton(container){

    if(!container){

        return;

    }

    container.classList.add("skeleton");

}

function hideSkeleton(container){

    if(!container){

        return;

    }

    container.classList.remove("skeleton");

}

/*==========================================================
                LAZY ANIMATIONS
==========================================================*/

function initializeLazyAnimations(){

    const elements=document.querySelectorAll(

        "[data-lazy-animation]"

    );

    if(!elements.length){

        return;

    }

    const observer=new IntersectionObserver(

        entries=>{

            entries.forEach(entry=>{

                if(!entry.isIntersecting){

                    return;

                }

                const animation=

                    entry.target.dataset.lazyAnimation;

                entry.target.classList.add(animation);

                observer.unobserve(entry.target);

            });

        },

        {

            threshold:.2

        }

    );

    elements.forEach(element=>{

        observer.observe(element);

    });

}

/*==========================================================
                CONTENT REVEAL
==========================================================*/

function revealContent(selector){

    document.querySelectorAll(selector).forEach(element=>{

        element.classList.add("fade-in");

    });

}

/*==========================================================
                HIDE CONTENT
==========================================================*/

function hideContent(selector){

    document.querySelectorAll(selector).forEach(element=>{

        element.classList.remove("fade-in");

    });

}

/*==========================================================
                FADE SECTION
==========================================================*/

function fadeSection(section){

    if(!section){

        return;

    }

    section.classList.add("fade-in");

}

/*==========================================================
                INITIALIZE
==========================================================*/

initializeLoaderAnimations();

initializePageTransitions();

initializeLazyAnimations();
/*==========================================================
                MODAL ANIMATIONS
==========================================================*/

function animateModalOpen(modal){

    if(!modal){

        return;

    }

    modal.classList.remove("fade-out");

    modal.classList.add("fade-in");

    const content=modal.querySelector(".modal-content");

    if(content){

        content.classList.remove("zoom-out");

        content.classList.add("zoom-in");

    }

}

function animateModalClose(modal){

    if(!modal){

        return;

    }

    const content=modal.querySelector(".modal-content");

    if(content){

        content.classList.remove("zoom-in");

        content.classList.add("zoom-out");

    }

    modal.classList.remove("fade-in");

    modal.classList.add("fade-out");

}

/*==========================================================
                CART ANIMATIONS
==========================================================*/

function animateCartOpen(){

    const cart=document.querySelector(".mini-cart");

    if(!cart){

        return;

    }

    cart.classList.remove("slide-right");

    void cart.offsetWidth;

    cart.classList.add("slide-left");

}

function animateCartClose(){

    const cart=document.querySelector(".mini-cart");

    if(!cart){

        return;

    }

    cart.classList.remove("slide-left");

    cart.classList.add("slide-right");

}

/*==========================================================
                PRODUCT ADD EFFECT
==========================================================*/

function animateAddToCart(button){

    if(!button){

        return;

    }

    button.classList.add("pulse");

    setTimeout(()=>{

        button.classList.remove("pulse");

    },700);

}

/*==========================================================
                TOAST EFFECTS
==========================================================*/

function animateToast(toast){

    if(!toast){

        return;

    }

    toast.classList.remove("slide-right");

    void toast.offsetWidth;

    toast.classList.add("slide-left");

}

/*==========================================================
                BADGE ANIMATION
==========================================================*/

function animateCartBadge(){

    const badges=document.querySelectorAll(

        ".cart-count,.count"

    );

    badges.forEach(badge=>{

        badge.classList.remove("badge-pulse");

        void badge.offsetWidth;

        badge.classList.add("badge-pulse");

    });

}

/*==========================================================
                FAVORITE BUTTON
==========================================================*/

function animateFavorite(button){

    if(!button){

        return;

    }

    button.classList.remove("heartbeat");

    void button.offsetWidth;

    button.classList.add("heartbeat");

}

/*==========================================================
                SUCCESS EFFECT
==========================================================*/

function playSuccessAnimation(element){

    if(!element){

        return;

    }

    element.classList.remove("bounce-in");

    void element.offsetWidth;

    element.classList.add("bounce-in");

}

/*==========================================================
                ERROR EFFECT
==========================================================*/

function playErrorAnimation(element){

    if(!element){

        return;

    }

    element.classList.remove("shake");

    void element.offsetWidth;

    element.classList.add("shake");

}

/*==========================================================
                REMOVE ANIMATION
==========================================================*/

function animateRemove(element){

    if(!element){

        return;

    }

    element.classList.add("fade-out");

    setTimeout(()=>{

        element.remove();

    },300);

}
/*==========================================================
                PERFORMANCE
==========================================================*/

function optimizeAnimations(){

    document.querySelectorAll(

        ".floating,.pulse,.glow,.rotate-loop"

    ).forEach(element=>{

        element.style.willChange=

            "transform, opacity";

    });

}

/*==========================================================
                STOP ANIMATIONS
==========================================================*/

function stopAnimations(){

    document.querySelectorAll("[class]").forEach(element=>{

        element.style.animationPlayState="paused";

    });

}

/*==========================================================
                RESUME ANIMATIONS
==========================================================*/

function resumeAnimations(){

    document.querySelectorAll("[class]").forEach(element=>{

        element.style.animationPlayState="running";

    });

}

/*==========================================================
                PAGE VISIBILITY
==========================================================*/

document.addEventListener(

    "visibilitychange",

    ()=>{

        if(document.hidden){

            stopAnimations();

        }else{

            resumeAnimations();

        }

    }

);

/*==========================================================
                CLEANUP
==========================================================*/

function destroyAnimations(){

    AnimationState.observers.forEach(observer=>{

        observer.disconnect();

    });

    AnimationState.observers=[];

}

/*==========================================================
                WINDOW EVENTS
==========================================================*/

window.addEventListener(

    "beforeunload",

    destroyAnimations

);

/*==========================================================
                GLOBAL API
==========================================================*/

window.AnimationManager=AnimationManager;

window.AnimationState=AnimationState;

window.revealElement=revealElement;

window.replayAnimation=replayAnimation;

window.replayAllAnimations=replayAllAnimations;

window.animateCounter=animateCounter;

window.animateProgress=animateProgress;

window.animateModalOpen=animateModalOpen;

window.animateModalClose=animateModalClose;

window.animateCartOpen=animateCartOpen;

window.animateCartClose=animateCartClose;

window.animateAddToCart=animateAddToCart;

window.animateCartBadge=animateCartBadge;

window.animateFavorite=animateFavorite;

window.playSuccessAnimation=playSuccessAnimation;

window.playErrorAnimation=playErrorAnimation;

window.animateToast=animateToast;

/*==========================================================
                VERSION
==========================================================*/

console.group(

    "%cAnimations",

    "color:#9b6a43;font-size:15px;font-weight:bold"

);

console.log(

    "Version :",AnimationManager.version

);

console.log(

    "Enabled :",AnimationState.enabled

);

console.log(

    "Reduced Motion :",

    AnimationState.reducedMotion

);

console.groupEnd();

/*==========================================================
                START
==========================================================*/

window.addEventListener(

    "load",

    ()=>{

        optimizeAnimations();

        console.log(

            "Animations Ready"

        );

    }

);

/*==========================================================
                END OF ANIMATIONS.JS
==========================================================*/