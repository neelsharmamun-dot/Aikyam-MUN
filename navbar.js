/* =====================================
   AIKYAM MUN 2026
   NAVBAR
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");
    const header = document.querySelector("header");
    const navItems = document.querySelectorAll(".nav-links a");

    /* =============================
       Mobile Menu Toggle
    ============================= */

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", () => {

            navLinks.classList.toggle("active");

            const icon = menuBtn.querySelector("i");

            if (icon) {

                icon.classList.toggle("fa-bars");
                icon.classList.toggle("fa-xmark");

            }

        });

    }

    /* =============================
       Close Mobile Menu
    ============================= */

    navItems.forEach(link => {

        link.addEventListener("click", () => {

            if (navLinks) {

                navLinks.classList.remove("active");

            }

            const icon = menuBtn ? menuBtn.querySelector("i") : null;

            if (icon) {

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            }

        });

    });

    /* =============================
       Sticky Navbar
    ============================= */

    window.addEventListener("scroll", () => {

        if (!header) return;

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    });

    /* =============================
       Active Page Highlight
    ============================= */

    const currentPage = window.location.pathname.split("/").pop();

    navItems.forEach(link => {

        const href = link.getAttribute("href");

        if (!href) return;

        if (
            href.endsWith(currentPage) ||
            (currentPage === "" && href.includes("index.html"))
        ) {

            link.classList.add("active");

        } else {

            link.classList.remove("active");

        }

    });

});