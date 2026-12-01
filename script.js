
/* =========================================
   HUDA SYUHADA - PERSONAL WEBSITE
   SHARED JAVASCRIPT
   UPDATED VERSION 2026
========================================= */


/* =========================================
   1. INTERACTIVE HERO PHOTO
========================================= */

const heroPhoto = document.getElementById("heroPhoto");
const photoHint = document.getElementById("photoHint");

if (heroPhoto) {
    heroPhoto.addEventListener("click", function () {
        const isRevealed = heroPhoto.classList.toggle("is-revealed");

        heroPhoto.setAttribute("aria-pressed", String(isRevealed));

        if (photoHint) {
            photoHint.textContent = isRevealed
                ? "CLICK AGAIN TO RETURN ↙"
                : "CLICK MY PHOTO TO REVEAL MY NAME ↗";
        }
    });
}


/* =========================================
   2. DIGITAL CLOCK & DATE
========================================= */

function updateClock() {
    const clock = document.getElementById("digitalClock");
    const date = document.getElementById("currentDate");

    const now = new Date();

    if (clock) {
        clock.textContent = now.toLocaleTimeString("en-MY", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
        });
    }

    if (date) {
        date.textContent = now.toLocaleDateString("en-MY", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    }
}

updateClock();

if (
    document.getElementById("digitalClock") ||
    document.getElementById("currentDate")
) {
    setInterval(updateClock, 1000);
}


/* =========================================
   3. GREETING MESSAGE
========================================= */

function updateGreeting() {
    const greeting = document.getElementById("greeting");

    if (!greeting) return;

    const hour = new Date().getHours();

    if (hour >= 5 && hour < 12) {
        greeting.textContent = "Good morning, welcome!";
    } else if (hour >= 12 && hour < 18) {
        greeting.textContent = "Good afternoon, welcome!";
    } else {
        greeting.textContent = "Good evening, welcome!";
    }
}

updateGreeting();


/* =========================================
   4. SHARED SCROLL REVEAL
========================================= */

const revealElements = document.querySelectorAll(
    ".reveal, .social-section, .letter-section, .final-section"
);

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    entry.target.classList.add("show-reveal");

                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });

} else {
    revealElements.forEach(function (element) {
        element.classList.add("active");
        element.classList.add("show-reveal");
    });
}


/* =========================================
   5. SHARED MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");

    menuToggle.addEventListener("click", function () {
        const isOpen = navigation.classList.toggle("show");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    });

    navigation.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navigation.classList.remove("show");

            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
        });
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            navigation.classList.remove("show");

            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
        }
    });
}


/* =========================================
   6. SHARED BACKGROUND MUSIC
========================================= */

(function () {

    const MUSIC_STATE = "hudaMusicPlaying";
    const MUSIC_TIME = "hudaMusicTime";

    const backgroundMusic =
        document.getElementById("backgroundMusic");

    const musicButton =
        document.getElementById("musicButton");

    if (!backgroundMusic || !musicButton) return;

    function updateMusicButton(isPlaying) {
        musicButton.textContent = isPlaying
            ? "♫ Music On"
            : "♫ Play Music";

        musicButton.setAttribute(
            "aria-label",
            isPlaying
                ? "Pause background music"
                : "Play background music"
        );

        musicButton.setAttribute(
            "aria-pressed",
            String(isPlaying)
        );
    }

    function saveMusicPosition() {
        if (
            !Number.isFinite(backgroundMusic.currentTime) ||
            backgroundMusic.readyState === 0
        ) return;

        try {
            sessionStorage.setItem(
                MUSIC_TIME,
                String(backgroundMusic.currentTime)
            );
        } catch (error) {
            console.log("Music position could not be saved.");
        }
    }

    function saveMusicStatus(isPlaying) {
        try {
            sessionStorage.setItem(
                MUSIC_STATE,
                isPlaying ? "true" : "false"
            );
        } catch (error) {
            console.log("Music status could not be saved.");
        }
    }

    let shouldResumeMusic = false;
    let savedTime = 0;

    try {
        shouldResumeMusic =
            sessionStorage.getItem(MUSIC_STATE) === "true";

        savedTime = Number(
            sessionStorage.getItem(MUSIC_TIME) || 0
        );
    } catch (error) {
        console.log("Previous music settings unavailable.");
    }

    let musicRestored = false;

    function restoreMusic() {
        if (musicRestored || backgroundMusic.readyState < 1) return;

        musicRestored = true;

        if (
            Number.isFinite(savedTime) &&
            savedTime >= 0 &&
            Number.isFinite(backgroundMusic.duration) &&
            backgroundMusic.duration > 0
        ) {
            backgroundMusic.currentTime =
                savedTime % backgroundMusic.duration;
        }

        if (shouldResumeMusic) {
            backgroundMusic.play()
                .then(function () {
                    updateMusicButton(true);
                })
                .catch(function () {
                    updateMusicButton(false);
                });
        } else {
            updateMusicButton(false);
        }
    }

    backgroundMusic.addEventListener(
        "loadedmetadata",
        restoreMusic,
        { once: true }
    );

    if (backgroundMusic.readyState >= 1) {
        restoreMusic();
    }

    musicButton.addEventListener("click", async function () {

        if (backgroundMusic.paused) {
            try {
                await backgroundMusic.play();

                saveMusicStatus(true);
                updateMusicButton(true);

            } catch (error) {
                updateMusicButton(false);
                console.log("Music could not be played:", error);
            }

        } else {
            backgroundMusic.pause();

            saveMusicStatus(false);
            saveMusicPosition();

            updateMusicButton(false);
        }
    });

    backgroundMusic.addEventListener("timeupdate", saveMusicPosition);

    backgroundMusic.addEventListener("play", function () {
        saveMusicStatus(true);
        updateMusicButton(true);
    });

    backgroundMusic.addEventListener("pause", function () {
        updateMusicButton(false);
    });

    backgroundMusic.addEventListener("ended", function () {
        saveMusicStatus(false);
        saveMusicPosition();
        updateMusicButton(false);
    });

    backgroundMusic.addEventListener("error", function () {
        saveMusicStatus(false);
        updateMusicButton(false);
        console.log("Background music could not be loaded.");
    });

    window.addEventListener("pagehide", saveMusicPosition);

    updateMusicButton(
        shouldResumeMusic && !backgroundMusic.paused
    );

})();


/* =========================================
   7. PINK HEART CURSOR
========================================= */

const canUseCustomCursor =
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canUseCustomCursor) {

    document.documentElement.classList.add(
        "has-custom-heart-cursor"
    );

    const heartCursor = document.createElement("div");

    heartCursor.className = "custom-heart-cursor";
    heartCursor.textContent = "♥";
    heartCursor.setAttribute("aria-hidden", "true");

    document.body.appendChild(heartCursor);

    heartCursor.style.position = "fixed";
    heartCursor.style.zIndex = "2147483647";
    heartCursor.style.pointerEvents = "none";

    let lastTrailTime = 0;
    const trailInterval = 250;

    document.addEventListener("pointermove", function (event) {

        heartCursor.style.left = event.clientX + "px";
        heartCursor.style.top = event.clientY + "px";

        heartCursor.classList.add("visible");

        const currentTime = Date.now();

        if (currentTime - lastTrailTime > trailInterval) {

            const trail = document.createElement("span");

            trail.className = "cursor-trail";
            trail.textContent = "♥";

            trail.style.left = event.clientX + "px";
            trail.style.top = event.clientY + "px";

            trail.setAttribute("aria-hidden", "true");

            document.body.appendChild(trail);

            setTimeout(function () {
                trail.remove();
            }, 800);

            lastTrailTime = currentTime;
        }

    }, { passive: true });

    window.addEventListener("blur", function () {
        heartCursor.classList.remove("visible");
    });

    document.documentElement.addEventListener(
        "pointerleave",
        function () {
            heartCursor.classList.remove("visible");
        }
    );

    document.addEventListener("pointerover", function (event) {

        const target = event.target;

        if (
            target instanceof Element &&
            target.closest("a, button, input, textarea, select, [role='button']")
        ) {
            heartCursor.classList.add("hovering");
        }

    });

    document.addEventListener("pointerout", function (event) {

        const target = event.target;

        if (
            target instanceof Element &&
            target.closest("a, button, input, textarea, select, [role='button']")
        ) {
            const next = event.relatedTarget;

            if (
                next instanceof Element &&
                next.closest("a, button, input, textarea, select, [role='button']")
            ) return;

            heartCursor.classList.remove("hovering");
        }

    });

    document.addEventListener("click", function (event) {

        const heartSymbols = ["♥", "♡", "✧"];

        for (let i = 0; i < 4; i++) {

            const heart = document.createElement("span");

            heart.className = "click-heart";

            heart.textContent = heartSymbols[
                Math.floor(Math.random() * heartSymbols.length)
            ];

            heart.style.left = event.clientX + "px";
            heart.style.top = event.clientY + "px";

            heart.style.setProperty(
                "--move-x",
                (Math.random() - 0.5) * 80 + "px"
            );

            heart.style.setProperty(
                "--move-y",
                (Math.random() - 0.5) * 80 + "px"
            );

            heart.setAttribute("aria-hidden", "true");

            document.body.appendChild(heart);

            setTimeout(function () {
                heart.remove();
            }, 800);
        }
    });
}


/* =========================================
   8. FEATURED PAGE - FUTURE LETTER
   OPEN / CLOSE / FLIP BACK
========================================= */

(function () {

    const futureCard = document.getElementById("futureCard");
    const futureLetter = document.getElementById("futureLetter");

    const openButton = document.getElementById("openFutureLetter");
    const closeButton = document.getElementById("closeFutureLetter");
    const flipBackButton = document.getElementById("closeFutureLetterBack");

    const letterContainer = document.querySelector(
        ".future-letter-container"
    );

    if (
        !futureCard ||
        !futureLetter ||
        !openButton ||
        !letterContainer
    ) {
        return;
    }

    function openLetter() {
        letterContainer.classList.add("is-open");

        openButton.setAttribute("aria-expanded", "true");

        futureLetter.setAttribute("aria-hidden", "false");
    }

    function closeLetter() {
        letterContainer.classList.remove("is-open");

        openButton.setAttribute("aria-expanded", "false");

        futureLetter.setAttribute("aria-hidden", "true");
    }

    openButton.setAttribute("aria-expanded", "false");
    futureLetter.setAttribute("aria-hidden", "true");

    openButton.addEventListener("click", openLetter);

    if (closeButton) {
        closeButton.addEventListener("click", closeLetter);
    }

    if (flipBackButton) {
        flipBackButton.addEventListener("click", closeLetter);
    }

    document.addEventListener("keydown", function (event) {
        if (
            event.key === "Escape" &&
            letterContainer.classList.contains("is-open")
        ) {
            closeLetter();
        }
    });

})();


/* =========================================
   9. CONTACT PAGE - INTERACTIVE ENVELOPE
========================================= */

const envelope = document.getElementById("envelope");
const envelopeButton = document.getElementById("envelopeButton");
const envelopeHint = document.getElementById("envelopeHint");

if (envelope && envelopeButton && envelopeHint) {

    envelopeButton.setAttribute("aria-expanded", "false");

    envelopeButton.addEventListener("click", function () {

        const isOpen = envelope.classList.toggle("is-open");

        envelopeButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        envelopeButton.innerHTML = isOpen
            ? 'CLOSE MY LITTLE NOTE <span>↙</span>'
            : 'OPEN MY LITTLE NOTE <span>↗</span>';

        envelopeHint.textContent = isOpen
            ? "Hope this little note made you smile ♡"
            : "A little surprise is waiting for you.";
    });
}


/* =========================================
   10. GLOBAL FONT SIZE CONTROL
   ALL WEBSITE PAGES
========================================= */

(function () {

    const STORAGE_KEY = "hudaWebsiteFontScale";

    const DEFAULT_SCALE = 1;
    const MIN_SCALE = 0.8;
    const MAX_SCALE = 1.4;
    const SCALE_STEP = 0.1;

    let currentScale = DEFAULT_SCALE;

    try {
        const savedScale = localStorage.getItem(STORAGE_KEY);

        if (savedScale !== null) {
            const parsedScale = Number(savedScale);

            if (
                Number.isFinite(parsedScale) &&
                parsedScale >= MIN_SCALE &&
                parsedScale <= MAX_SCALE
            ) {
                currentScale = parsedScale;
            }
        }
    } catch (error) {
        console.log("Font size preference could not be loaded.");
    }


    /* CREATE CONTROLS */

    const fontControls = document.createElement("div");

    fontControls.className = "font-size-controls";

    fontControls.innerHTML = `
        <button type="button"
            class="font-size-decrease"
            aria-label="Decrease text size"
            title="Decrease text size">A−</button>

        <span class="font-size-value"
            aria-live="polite">100%</span>

        <button type="button"
            class="font-size-increase"
            aria-label="Increase text size"
            title="Increase text size">A+</button>

        <button type="button"
            class="font-size-reset"
            aria-label="Reset text size"
            title="Reset text size">RESET</button>
    `;

    document.body.appendChild(fontControls);

    const decreaseButton =
        fontControls.querySelector(".font-size-decrease");

    const increaseButton =
        fontControls.querySelector(".font-size-increase");

    const resetButton =
        fontControls.querySelector(".font-size-reset");

    const fontValue =
        fontControls.querySelector(".font-size-value");


    /* APPLY SCALE TO PAGE CONTENT ONLY */

    const excludedSelectors = [
        ".site-header",
        ".font-size-controls",
        ".music-button",
        ".custom-heart-cursor",
        ".cursor-trail",
        ".click-heart"
    ].join(",");

    const textElements = Array.from(
        document.body.querySelectorAll(
            "h1, h2, h3, h4, h5, h6, p, a, li, label, button, span, " +
            "small, strong, em, blockquote, figcaption, td, th"
        )
    ).filter(function (element) {

        if (element.closest(excludedSelectors)) return false;

        if (element.children.length > 0) return false;

        return true;
    });


    /* SAVE ORIGINAL FONT SIZES */

    const originalFontSizes = new Map();

    textElements.forEach(function (element) {

        const computedSize = parseFloat(
            window.getComputedStyle(element).fontSize
        );

        if (Number.isFinite(computedSize)) {
            originalFontSizes.set(element, computedSize);
        }
    });


    /* APPLY FONT SIZE */

    function applyFontSize() {

        originalFontSizes.forEach(function (originalSize, element) {

            if (!element.isConnected) return;

            element.style.setProperty(
                "font-size",
                (originalSize * currentScale) + "px",
                "important"
            );
        });

        fontValue.textContent =
            Math.round(currentScale * 100) + "%";

        decreaseButton.disabled =
            currentScale <= MIN_SCALE;

        increaseButton.disabled =
            currentScale >= MAX_SCALE;

        try {
            localStorage.setItem(
                STORAGE_KEY,
                currentScale.toFixed(1)
            );
        } catch (error) {
            console.log("Font size preference could not be saved.");
        }
    }


    /* DECREASE */

    decreaseButton.addEventListener("click", function () {

        currentScale = Math.max(
            MIN_SCALE,
            Math.round((currentScale - SCALE_STEP) * 10) / 10
        );

        applyFontSize();
    });


    /* INCREASE */

    increaseButton.addEventListener("click", function () {

        currentScale = Math.min(
            MAX_SCALE,
            Math.round((currentScale + SCALE_STEP) * 10) / 10
        );

        applyFontSize();
    });


    /* RESET */

    resetButton.addEventListener("click", function () {

        currentScale = DEFAULT_SCALE;

        applyFontSize();
    });


    /* INITIALISE */

    applyFontSize();

})();
