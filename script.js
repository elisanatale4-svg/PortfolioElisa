
/* =====================================
   ARCHIVENES — INTERACTIVE FASHION ARCHIVE
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const desktop = window.matchMedia("(pointer: fine)").matches;


    /* =================================
       01 — CUSTOM CURSOR
    ================================= */

    const dot = document.querySelector(".cursor-dot");
    const outline = document.querySelector(".cursor-outline");

    if (dot && outline && desktop) {

        let mouseX = 0;
        let mouseY = 0;
        let circleX = 0;
        let circleY = 0;

        document.addEventListener("mousemove", (e) => {

            mouseX = e.clientX;
            mouseY = e.clientY;

            dot.style.left = mouseX + "px";
            dot.style.top = mouseY + "px";

            document.body.classList.add("cursor-active");

        });

        function animateCursor() {

            circleX += (mouseX - circleX) * 0.13;
            circleY += (mouseY - circleY) * 0.13;

            outline.style.left = circleX + "px";
            outline.style.top = circleY + "px";

            requestAnimationFrame(animateCursor);

        }

        animateCursor();

        document.querySelectorAll("a, .project-card, .hero-polaroid").forEach(item => {

            item.addEventListener("mouseenter", () => {
                outline.classList.add("hover");
            });

            item.addEventListener("mouseleave", () => {
                outline.classList.remove("hover");
            });

        });

    }


    /* =================================
       02 — POLAROID 3D MOVEMENT
    ================================= */

    const polaroid = document.querySelector(".hero-polaroid");
    const hero = document.querySelector(".hero");

    if (polaroid && hero && desktop) {

        hero.addEventListener("mousemove", (e) => {

            const rect = hero.getBoundingClientRect();

            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            polaroid.style.transform =
                `translate(${x * 22}px, ${y * 18}px) rotate(${-7 + x * 7}deg)`;

        });

        hero.addEventListener("mouseleave", () => {

            polaroid.style.transform =
                "translate(0, 0) rotate(-7deg)";

        });

    }


    /* =================================
       03 — FLOATING ARCHIVE ELEMENTS
    ================================= */

   
/* =================================
   03 — FLOATING ARCHIVE ELEMENTS
================================= */

const floatingElements = document.querySelectorAll(
    ".contact-sheet, .polaroid-secondary"
);

if (desktop && hero) {

    hero.addEventListener("mousemove", (e) => {

        const rect = hero.getBoundingClientRect();

        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        floatingElements.forEach((element, index) => {

            const depth = (index + 1) * 14;

            element.style.translate =
                `${x * depth}px ${y * depth}px`;

        });

    });

    hero.addEventListener("mouseleave", () => {

        floatingElements.forEach(element => {
            element.style.translate = "0 0";
        });

    });

}



    /* =================================
       04 — DRAGGABLE HORIZONTAL GALLERY
    ================================= */

    const track = document.querySelector("#projectTrack");

    if (track) {

        let isDown = false;
        let startX = 0;
        let startScroll = 0;

        track.addEventListener("pointerdown", (e) => {

            if (e.target.closest("a")) return;

            isDown = true;
            startX = e.clientX;
            startScroll = track.scrollLeft;

            track.classList.add("dragging");

            track.setPointerCapture(e.pointerId);

        });

        track.addEventListener("pointermove", (e) => {

            if (!isDown) return;

            const distance = e.clientX - startX;

            track.scrollLeft = startScroll - distance;

        });

        function stopDragging() {

            isDown = false;
            track.classList.remove("dragging");

        }

        track.addEventListener("pointerup", stopDragging);
        track.addEventListener("pointercancel", stopDragging);
        track.addEventListener("lostpointercapture", stopDragging);

    }


    /* =================================
       05 — PROJECT CARD REVEAL
    ================================= */

    const cards = document.querySelectorAll(".project-card");

    const cardObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.animate(
                    [
                        {
                            opacity: 0,
                            transform: "translateY(35px)"
                        },
                        {
                            opacity: 1,
                            transform: "translateY(0)"
                        }
                    ],
                    {
                        duration: 750,
                        easing: "cubic-bezier(.2,.8,.2,1)",
                        fill: "both"
                    }
                );

                cardObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    cards.forEach(card => cardObserver.observe(card));


    /* =================================
       06 — SECTION REVEAL
    ================================= */

    const sections = document.querySelectorAll(
        ".archive-intro, .about-section, .contact-section"
    );

    const sectionObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.animate(
                    [
                        {
                            opacity: 0,
                            transform: "translateY(40px)"
                        },
                        {
                            opacity: 1,
                            transform: "translateY(0)"
                        }
                    ],
                    {
                        duration: 900,
                        easing: "ease-out",
                        fill: "both"
                    }
                );

                sectionObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    sections.forEach(section => sectionObserver.observe(section));


    /* =================================
       07 — NAVIGATION
    ================================= */

    const navigationLinks = document.querySelectorAll(".navigation a");

    navigationLinks.forEach(link => {

        link.addEventListener("click", () => {

            navigationLinks.forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");

        });

    });


    /* =================================
       08 — CONSOLE
    ================================= */

    console.log("ARCHIVENES — FASHION ARCHIVE ACTIVATED");

});

/* =========================================
   ARCHIVENES — INTERACTIVE PHOTO ARCHIVE
========================================= */

const archivePhotos = document.querySelectorAll(".archive-photo");
const archiveHero = document.querySelector(".hero");

if (archiveHero && window.matchMedia("(pointer: fine)").matches) {

    archiveHero.addEventListener("mousemove", (event) => {

        const rect = archiveHero.getBoundingClientRect();

        const mouseX = (event.clientX - rect.left) / rect.width - 0.5;
        const mouseY = (event.clientY - rect.top) / rect.height - 0.5;

        archivePhotos.forEach((photo, index) => {

            const depth = (index + 1) * 5;

            photo.style.setProperty(
                "--move-x",
                `${mouseX * depth}px`
            );

            photo.style.setProperty(
                "--move-y",
                `${mouseY * depth}px`
            );

        });

    });

    archiveHero.addEventListener("mouseleave", () => {

        archivePhotos.forEach((photo) => {
            photo.style.setProperty("--move-x", "0px");
            photo.style.setProperty("--move-y", "0px");
        });

    });

}
