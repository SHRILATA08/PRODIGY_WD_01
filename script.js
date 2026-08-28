```javascript
const navbar = document.getElementById("navbar");

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

const links = document.querySelectorAll(".nav-links a");


/* ================= SCROLL EFFECT ================= */

window.addEventListener("scroll", function () {

    if (window.scrollY > 60) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }


    /* Change active menu according to section */

    let currentSection = "";

    document.querySelectorAll("section").forEach(section => {

        const sectionTop = section.offsetTop - 200;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });


    links.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

});


/* ================= MOBILE MENU ================= */

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("show");

});


/* Close menu after clicking */

links.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

    });

});
```
