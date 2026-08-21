
document.addEventListener("DOMContentLoaded", () => {
    const heroExploreButton = document.getElementById("heroExploreButton");
    const historySection = document.getElementById("historySection");

    heroExploreButton?.addEventListener("click", () => {
        historySection?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
});


document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("cocButton");
    const gif = document.getElementById("cocGif");

    const thuyButton = document.getElementById("thuyButton");
    const thuyGif = document.getElementById("thuyGif");

    if (!button || !gif || !thuyButton || !thuyGif) {
        console.error("Missing required elements:", { button, gif, thuyButton, thuyGif });
        return;
    }

   function playGif(targetGif, src, duration = 5000) {
    targetGif.src = `${src}?t=${Date.now()}`;
    targetGif.classList.add("show");

    setTimeout(() => {
        targetGif.classList.remove("show");
    }, duration);
}

    button.addEventListener("click", () => {
        playGif(gif, "animations/coc.gif");
    });

    thuyButton.addEventListener("click", () => {
        playGif(thuyGif, "animations/thuy-trieu.gif", 8000);
    });
});



document.addEventListener("DOMContentLoaded", () => {

    const slider = document.getElementById("interactiveSlider");
    const tide = document.querySelector(".thuy-trieu-interactive-frame");
    const thuyen = document.getElementById("thuyen1");
    const animationDescription = document.querySelector(".animation-description1");
    const animationSentences = animationDescription?.querySelectorAll(".animation-sentence");

    if (!slider || !tide || !thuyen || !animationDescription || !animationSentences?.length) return;

    const minTop = 220;
    const maxTop = 707;
    const sliderStyles = getComputedStyle(slider);
    const defaultTop = parseFloat(sliderStyles.top);
    const defaultRight = parseFloat(sliderStyles.right);
    const shiftRatio = 0.2;
    const gifStartOffset = 30;
    let sentenceTimer;

    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

    function resetAnimationDescription() {
        clearInterval(sentenceTimer);
        animationSentences.forEach((sentence) => sentence.classList.remove("show"));
    }

    function playAnimationDescription() {
        resetAnimationDescription();

        let sentenceIndex = 0;
        animationSentences[sentenceIndex].classList.add("show");
        sentenceTimer = setInterval(() => {
            sentenceIndex += 1;

            if (sentenceIndex >= animationSentences.length) {
                animationSentences[sentenceIndex - 1].classList.remove("show");
                clearInterval(sentenceTimer);
                return;
            }

            animationSentences[sentenceIndex - 1].classList.remove("show");
            animationSentences[sentenceIndex].classList.add("show");
        }, 4000);
    }

    function updateTideFromSlider(topValue) {
        const delta = topValue - defaultTop;
        const shift = delta * shiftRatio + gifStartOffset;
        tide.style.transform = `translateY(${shift}px)`;
    }

    function updateThuyen(topValue) {
        const isAtMin = topValue === minTop;

        if (isAtMin && !wasAtMin) {
            thuyen.src = `${thuyen.dataset.src}?t=${Date.now()}`;
            thuyen.classList.add("show");
            animationDescription.classList.add("show");
            playAnimationDescription();
        } else if (!isAtMin) {
            thuyen.classList.remove("show");
            thuyen.removeAttribute("src");
            animationDescription.classList.remove("show");
            resetAnimationDescription();
        }

        wasAtMin = isAtMin;
    }

    function setSliderPosition(topValue) {
        const clampedTop = clamp(topValue, minTop, maxTop);
        slider.style.top = clampedTop + "px";
        slider.style.right = defaultRight + "px";
        slider.style.left = "auto";
        updateTideFromSlider(clampedTop);
        updateThuyen(clampedTop);
    }

    slider.style.top = defaultTop + "px";
    slider.style.right = defaultRight + "px";
    slider.style.left = "auto";
    updateTideFromSlider(defaultTop);

    let dragging = false;
    let startY = 0;
    let startTop = defaultTop;
    let wasAtMin = false;

    slider.addEventListener("pointerdown", (event) => {
        dragging = true;
        startY = event.clientY;
        startTop = slider.offsetTop || defaultTop;
        slider.setPointerCapture?.(event.pointerId);
        event.preventDefault();
    });

    document.addEventListener("pointermove", (event) => {
        if (!dragging) return;

        const movement = event.clientY - startY;
        const newTop = clamp(startTop + movement, minTop, maxTop);
        setSliderPosition(newTop);
    });

    document.addEventListener("pointerup", () => {
        dragging = false;
    });

    document.addEventListener("pointercancel", () => {
        dragging = false;
    });

    document.addEventListener("mouseleave", () => {
        dragging = false;
    });

});

const header = document.querySelector("header");
const hero = document.querySelector(".hero-section");
const navLinks = document.querySelectorAll("nav a[href^='#']");
const sections = document.querySelectorAll("section[id]");

function updateActiveNavLink() {
    const marker = window.scrollY + header.offsetHeight + 40;
    let activeSectionId = sections[0]?.id;

    sections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;

        if (sectionTop <= marker) {
            activeSectionId = section.id;
        }
    });

    navLinks.forEach((link) => {
        link.classList.toggle("active", link.hash === `#${activeSectionId}`);
    });
}

window.addEventListener("scroll", () => {

    const heroBottom = hero.offsetTop + hero.offsetHeight;
    const transitionStart = heroBottom - header.offsetHeight - 500;

    if (window.scrollY >= transitionStart) {
        header.classList.add("small-nav");
    } else {
        header.classList.remove("small-nav");
    }

    updateActiveNavLink();
});

updateActiveNavLink();