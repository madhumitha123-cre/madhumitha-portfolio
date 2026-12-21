/* =========================================================
   MADHUMITHA PORTFOLIO JAVASCRIPT
========================================================= */

/* =========================================================
   LOADING SCREEN
========================================================= */

(function () {

    const loader = document.getElementById("loader");
    const startTime = Date.now();
    // the enchanted dark loader plays a little longer than the clean light one
    const minimumTime =
        document.documentElement.getAttribute("data-theme") === "dark" ? 1700 : 1700;

    function hideLoader() {
        if (!loader || loader.classList.contains("hide")) {
            return;
        }
        const wait = Math.max(0, minimumTime - (Date.now() - startTime));
        setTimeout(function () {
            loader.classList.add("hide");
            document.body.classList.remove("is-loading");
        }, wait);
    }

    if (document.readyState === "complete") {
        hideLoader();
    } else {
        window.addEventListener("load", hideLoader);
    }

    // Safety: never keep the loader longer than 6 seconds
    setTimeout(hideLoader, 6000);

})();


document.addEventListener("DOMContentLoaded", function () {

    // CHANGE THIS: 91 + your 10-digit number, digits only
    const whatsappNumber = "916379528077";


    /* =====================================================
       LIGHT / DARK MODE BUTTON
    ===================================================== */

    const themeToggle = document.getElementById("themeToggle");
    const metaTheme = document.getElementById("metaTheme");

    function setTheme(theme, save) {

        document.documentElement.setAttribute("data-theme", theme);
        document.getElementById("theme-dark").disabled = theme !== "dark";
        document.getElementById("theme-light").disabled = theme === "dark";

        if (metaTheme) {
            metaTheme.setAttribute("content", theme === "dark" ? "#080c27" : "#ffffff");
        }

        if (themeToggle) {
            themeToggle.setAttribute(
                "aria-label",
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            );
        }

        if (save) {
            try { localStorage.setItem("theme", theme); } catch (e) {}
        }

        window.dispatchEvent(new Event("themechange"));

    }

    // sync the button and browser colour with the theme chosen before paint
    setTheme(document.documentElement.getAttribute("data-theme") || "light", false);

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            const next =
                document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
            setTheme(next, true);
        });
    }


    /* =====================================================
       STARS AND FIREFLIES
    ===================================================== */

    const magicLayer = document.getElementById("magicLayer");

    if (magicLayer && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

        for (let i = 0; i < 70; i++) {
            const star = document.createElement("span");
            star.className = "star";
            star.style.left = Math.random() * 100 + "%";
            star.style.top = Math.random() * 100 + "%";
            star.style.animationDelay = (Math.random() * 4) + "s";
            star.style.animationDuration = (2 + Math.random() * 3) + "s";
            magicLayer.appendChild(star);
        }

        for (let i = 0; i < 18; i++) {
            const fly = document.createElement("span");
            fly.className = "firefly";
            fly.style.left = Math.random() * 100 + "%";
            fly.style.setProperty("--drift", (Math.random() * 120 - 60) + "px");
            fly.style.animationDuration = (9 + Math.random() * 12) + "s";
            fly.style.animationDelay = (Math.random() * 10) + "s";
            magicLayer.appendChild(fly);
        }

    }


    /* =====================================================
       MOBILE MENU
    ===================================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (menuToggle && navMenu) {

        const icon = menuToggle.querySelector("i");

        function setMenu(open) {
            navMenu.classList.toggle("show", open);
            icon.classList.toggle("fa-xmark", open);
            icon.classList.toggle("fa-bars", !open);
        }

        menuToggle.addEventListener("click", function () {
            setMenu(!navMenu.classList.contains("show"));
        });

        navLinks.forEach(function (link) {
            link.addEventListener("click", function () {
                setMenu(false);
            });
        });

    }


    /* =====================================================
       ACTIVE NAVIGATION
    ===================================================== */

    const sections = document.querySelectorAll("section[id]");

    // The butterfly (below) sets this so it can follow the section you scroll to
    let butterflyGo = null;
    let lastSection = "";

    function updateActiveNavigation() {

        let currentSection = "home";

        sections.forEach(function (section) {

            const top = section.offsetTop - 220;

            if (window.scrollY >= top &&
                window.scrollY < top + section.offsetHeight) {
                currentSection = section.id;
            }

        });

        navLinks.forEach(function (link) {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + currentSection
            );
        });

        if (currentSection !== lastSection) {
            lastSection = currentSection;
            if (butterflyGo) {
                butterflyGo(currentSection);
            }
        }

    }

    window.addEventListener("scroll", updateActiveNavigation);
    updateActiveNavigation();


    /* =====================================================
       PROJECT IMAGES AND BEHANCE LINKS
    ===================================================== */

    const behanceProfile =
        "https://www.behance.net/madhumithar14";

    // Replace behanceProfile with each project's own link if you have it
    const projects = {
        cropzone: { image: "images/cropzone.jpg", link: behanceProfile },
        nalam:    { image: "images/nalam.jpg",    link: behanceProfile },
        cookies:  { image: "images/cookies.jpg",  link: behanceProfile },
        posters:  { image: "images/posters.jpg",  link: behanceProfile },
        social:   { image: "images/social.jpg",   link: behanceProfile },
        website:  { image: "images/website.jpg",  link: behanceProfile }
    };

    document.querySelectorAll(".project-card").forEach(function (card) {

        const project = projects[card.getAttribute("data-project")];

        if (!project) {
            return;
        }

        // Add the image; if the file is missing, the icon stays
        const image = document.createElement("img");
        image.className = "project-photo";
        image.alt = card.querySelector("h3").textContent.trim();
        image.onerror = function () { image.remove(); };
        image.src = project.image;
        card.querySelector(".project-image").appendChild(image);

        // Open Behance on click or Enter key
        function openBehance() {
            window.open(project.link, "_blank", "noopener");
        }

        card.setAttribute("tabindex", "0");
        card.setAttribute("role", "link");
        card.addEventListener("click", openBehance);
        card.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                openBehance();
            }
        });

    });


    /* =====================================================
       CONTACT FORM - SEND VIA WHATSAPP
    ===================================================== */

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const subject = document.getElementById("subject").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !subject || !message) {
                alert("Please fill all the fields.");
                return;
            }

            const text =
                "Hi Madhumitha!\n\n" +
                "Name: " + name + "\n" +
                "Email: " + email + "\n" +
                "Subject: " + subject + "\n\n" +
                "Message:\n" + message;

            window.open(
                "https://wa.me/" + whatsappNumber +
                "?text=" + encodeURIComponent(text),
                "_blank",
                "noopener"
            );

        });

    }


    /* =====================================================
       FLYING BUTTERFLY
       Flutters on the hero page, then flies to a new spot
       every time you scroll into another section (About, Skills...).
    ===================================================== */

    const butterfly = document.getElementById("butterfly");

    if (butterfly) {

        const reduceMotion =
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        // Where the butterfly rests in each section (fraction of the screen)
        const spots = {
            home:    { x: 0.60, y: 0.30 },
            about:   { x: 0.88, y: 0.30 },
            skills:  { x: 0.07, y: 0.32 },
            works:   { x: 0.90, y: 0.30 },
            resume:  { x: 0.50, y: 0.28 },
            contact: { x: 0.415, y: 0.45 }
        };

        let base = { x: -200, y: window.innerHeight * 0.6 };  // resting spot
        let shown = { x: base.x, y: base.y };                 // what is drawn
        let flight = null;
        let facing = 1;
        let tilt = 0;
        let lastTrail = 0;
        let driftAmount = 0;
        let currentId = "home";
        let started = false;

        function butterflySize() {
            return butterfly.offsetWidth || 120;
        }

        function spotFor(id) {
            const spot = spots[id] || spots.home;
            const size = butterflySize();
            const narrow = window.innerWidth < 650;

            if (narrow) {
                // on phones, rest near the screen edge so it does not cover the text
                return {
                    x: spot.x > 0.5 ? window.innerWidth - size - 6 : 6,
                    y: (id === "home" ? 0.18 : spot.y) * window.innerHeight
                };
            }

            return {
                x: Math.min(
                    Math.max(8, spot.x * window.innerWidth - size / 2),
                    window.innerWidth - size - 8
                ),
                y: spot.y * window.innerHeight - size / 2
            };
        }

        function easeInOut(t) {
            return t < 0.5
                ? 4 * t * t * t
                : 1 - Math.pow(-2 * t + 2, 3) / 2;
        }

        function flyTo(id, duration) {

            currentId = id;
            const dest = spotFor(id);

            if (reduceMotion) {
                base = dest;
                shown = { x: dest.x, y: dest.y };
                draw();
                return;
            }

            const from = { x: shown.x, y: shown.y };

            // a curved path: the butterfly swoops up and around
            const ctrl = {
                x: (from.x + dest.x) / 2 + (Math.random() - 0.5) * 260,
                y: Math.min(from.y, dest.y) - 90 - Math.random() * 110
            };

            const distance = Math.hypot(dest.x - from.x, dest.y - from.y);

            flight = {
                from: from,
                ctrl: ctrl,
                dest: dest,
                start: performance.now(),
                duration: duration || Math.min(2600, 1300 + distance * 0.9)
            };

            butterfly.classList.add("flying");
        }

        function draw() {
            butterfly.style.transform =
                "translate3d(" + shown.x + "px," + shown.y + "px,0) " +
                "rotate(" + tilt + "deg) scaleX(" + facing + ")";
        }

        function addTrail(x, y) {
            const dot = document.createElement("span");
            dot.className = "bf-dust";
            dot.style.left = (x + butterflySize() * 0.5 + (Math.random() * 30 - 15)) + "px";
            dot.style.top = (y + butterflySize() * 0.6 + (Math.random() * 30 - 15)) + "px";
            document.body.appendChild(dot);
            setTimeout(function () { dot.remove(); }, 1000);
        }

        function frame(now) {

            // the butterfly belongs to dark mode only
            if (document.documentElement.getAttribute("data-theme") !== "dark") {
                requestAnimationFrame(frame);
                return;
            }

            if (flight) {

                const t = Math.min(1, (now - flight.start) / flight.duration);
                const e = easeInOut(t);
                const u = 1 - e;

                // quadratic bezier curve
                const x = u * u * flight.from.x + 2 * u * e * flight.ctrl.x + e * e * flight.dest.x;
                const y = u * u * flight.from.y + 2 * u * e * flight.ctrl.y + e * e * flight.dest.y;

                const dx = x - shown.x;

                if (Math.abs(dx) > 0.4) {
                    // face the way it is flying and lean into the turn
                    facing = dx > 0 ? -1 : 1;
                    tilt += ((dx > 0 ? 12 : -12) - tilt) * 0.08;
                }

                shown = { x: x, y: y };

                if (now - lastTrail > 55) {
                    lastTrail = now;
                    addTrail(x, y);
                }

                if (t >= 1) {
                    flight = null;
                    base = spotFor(currentId);
                    driftAmount = 0;          // start the resting sway softly
                    butterfly.classList.remove("flying");
                }

            } else {

                // resting: drift gently in the air
                driftAmount += ((reduceMotion ? 0 : 1) - driftAmount) * 0.03;
                shown = {
                    x: base.x + Math.sin(now / 900) * 16 * driftAmount,
                    y: base.y + Math.cos(now / 650) * 12 * driftAmount
                };
                tilt += (Math.sin(now / 1100) * 6 - tilt) * 0.05;
            }

            draw();
            requestAnimationFrame(frame);
        }

        function startButterfly() {
            if (started) { return; }
            started = true;
            butterfly.classList.add("show");
            flyTo(lastSection || "home", 2800);   // fly in from the left edge
        }

        // keep the butterfly landed correctly after the flight ends or the window resizes
        window.addEventListener("resize", function () {
            base = spotFor(currentId);
            if (!flight) { shown = { x: base.x, y: base.y }; }
        });

        butterflyGo = function (id) {
            if (!started) { lastSection = id; return; }
            flyTo(id);
        };

        // start flying once the loading screen is gone (dark mode only)
        let startPending = false;

        function maybeStartButterfly() {
            if (started || startPending) { return; }
            return;
            if (document.body.classList.contains("is-loading")) { return; }
            startPending = true;
            setTimeout(function () {
                startPending = false;
                startButterfly();
            }, 400);
        }

        window.addEventListener("themechange", maybeStartButterfly);

        new MutationObserver(maybeStartButterfly)
            .observe(document.body, { attributes: true, attributeFilter: ["class"] });

        maybeStartButterfly();

        requestAnimationFrame(frame);
    }


    /* =====================================================
       YEAR
    ===================================================== */

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* =====================================================
       SMOOTH NAVIGATION
    ===================================================== */

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (targetId.length <= 1) {
                return;
            }

            const target = document.querySelector(targetId);

            if (!target) {
                return;
            }

            event.preventDefault();

            const navbar = document.querySelector(".navbar");
            const navbarHeight = navbar ? navbar.offsetHeight : 0;

            window.scrollTo({
                top: target.getBoundingClientRect().top +
                     window.scrollY - navbarHeight - 35,
                behavior: "smooth"
            });

        });

    });


    /* =====================================================
       REVEAL ANIMATION
    ===================================================== */

    const animatedElements = document.querySelectorAll(
        ".section-heading, .about-grid, .skill-card, " +
        ".project-card, .resume-grid, .contact-grid"
    );

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }

        });

    }, { threshold: 0.12 });

    animatedElements.forEach(function (element) {
        element.style.opacity = "0";
        element.style.transform = "translateY(25px)";
        element.style.transition = "opacity 0.7s ease, transform 0.7s ease";
        observer.observe(element);
    });

});
