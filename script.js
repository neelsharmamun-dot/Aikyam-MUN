/* =====================================
   AIKYAM MUN 2026
   MAIN SCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       Scroll Reveal Animation
    ===================================== */

    const revealElements = document.querySelectorAll(

        ".fade-up, .fade-left, .fade-right, .zoom-in"

    );

    const revealObserver = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.style.visibility = "visible";

                    entry.target.style.animationPlayState = "running";

                }

            });

        },

        {

            threshold: 0.15

        }

    );

    revealElements.forEach((element) => {

        element.style.visibility = "hidden";

        element.style.animationPlayState = "paused";

        revealObserver.observe(element);

    });

    /* =====================================
       Smooth Anchor Scroll
    ===================================== */

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        });

    });

});
/* ================================================= */
/* SECRETARIAT - EXPANDABLE CARDS */
/* ================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const expandableCards = document.querySelectorAll(".expandable");

    expandableCards.forEach(card => {

        card.addEventListener("click", (e) => {

            // Prevent clicks on social links from toggling the card
            if (e.target.closest(".member-social")) {
                return;
            }

            const wasActive = card.classList.contains("active");

            // Close all other cards
            expandableCards.forEach(c => {
                c.classList.remove("active");
            });

            // Open the clicked card if it wasn't already open
            if (!wasActive) {
                card.classList.add("active");

                setTimeout(() => {
                    card.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });
                }, 200);
            }

        });

    });

});