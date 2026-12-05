
// =====================================
// 1. MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close menu after selecting a section

document.querySelectorAll(".nav-link").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// =====================================
// 2. AUTOMATIC COPYRIGHT YEAR
// =====================================

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();


// =====================================
// 3. ACTIVE NAVIGATION
// =====================================

const sections = document.querySelectorAll("main section");

const navigationLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    navigationLinks.forEach(function (link) {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

});


/* ==========================================
   WORKING DARK AND LIGHT MODE
========================================== */

(() => {

    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-icon");
    const themeLabel = document.getElementById("theme-label");

    // Stop if the button is missing
    if (!themeToggle || !themeIcon || !themeLabel) {
        console.error("Theme button elements not found in index.html");
        return;
    }

    const html = document.documentElement;

    // Get saved theme
    let savedTheme = localStorage.getItem("portfolio-theme") || "dark";

    // Apply saved theme
    html.setAttribute("data-theme", savedTheme);

    // Update button appearance
    function updateThemeButton() {

        const currentTheme = html.getAttribute("data-theme");

        if (currentTheme === "dark") {
            themeIcon.textContent = "☾";
            themeLabel.textContent = "Dark";
        } else {
            themeIcon.textContent = "☀";
            themeLabel.textContent = "Light";
        }

    }

    updateThemeButton();

    // Switch theme when clicked
    themeToggle.addEventListener("click", () => {

        const currentTheme = html.getAttribute("data-theme");

        const newTheme =
            currentTheme === "dark" ? "light" : "dark";

        html.setAttribute("data-theme", newTheme);

        localStorage.setItem("portfolio-theme", newTheme);

        updateThemeButton();

    });

})();

/* ==========================================
   ACADEMIC PROJECT IMAGE PREVIEW
========================================== */

const imagePreviewModal =
    document.getElementById("imagePreviewModal");

const expandedImage =
    document.getElementById("expandedImage");

const expandedImageTitle =
    document.getElementById("expandedImageTitle");


function openImagePreview(element) {

    const image = element.querySelector("img");

    expandedImage.src = image.src;
    expandedImage.alt = image.alt;
    expandedImageTitle.textContent = image.alt;

    imagePreviewModal.showModal();

    document.body.style.overflow = "hidden";
}


function closeImagePreview() {

    imagePreviewModal.close();

}


imagePreviewModal.addEventListener("close", function () {

    document.body.style.overflow = "";

});


/* CLOSE WHEN CLICKING OUTSIDE THE IMAGE */

imagePreviewModal.addEventListener("click", function (event) {

    if (event.target === imagePreviewModal) {

        closeImagePreview();

    }

});


/* KEYBOARD SUPPORT */

document.querySelectorAll(".expandable-preview")
    .forEach(function (preview) {

        preview.addEventListener("keydown", function (event) {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();
                openImagePreview(preview);

            }

        });

    });

    /* ==========================================
   ACADEMIC PROJECT - AUTOMATIC SLIDESHOW
========================================== */

document.querySelectorAll(".project-slideshow")
    .forEach(function (slideshow) {

        const slides =
            slideshow.querySelectorAll(".project-slide");

        const dots =
            slideshow.querySelectorAll(".slide-dot");

        const prevButton =
            slideshow.querySelector(".slide-prev");

        const nextButton =
            slideshow.querySelector(".slide-next");

        const expandButton =
            slideshow.querySelector(".slideshow-expand");

        let currentSlide = 0;
        let slideTimer;


        /* DISPLAY CURRENT SLIDE */

        function showSlide(index) {

            currentSlide =
                (index + slides.length) % slides.length;

            slides.forEach(function (slide, i) {

                slide.classList.toggle(
                    "active", i === currentSlide
                );

            });

            dots.forEach(function (dot, i) {

                dot.classList.toggle(
                    "active", i === currentSlide
                );

            });

        }


        /* AUTOMATIC SLIDESHOW */

        function startSlideshow() {

            clearInterval(slideTimer);

            slideTimer = setInterval(function () {

                const modal =
                    document.getElementById("imagePreviewModal");

                if (!modal || !modal.open) {

                    showSlide(currentSlide + 1);

                }

            }, 4000);

        }


        /* PREVIOUS PICTURE */

        prevButton.addEventListener("click", function () {

            showSlide(currentSlide - 1);
            startSlideshow();

        });


        /* NEXT PICTURE */

        nextButton.addEventListener("click", function () {

            showSlide(currentSlide + 1);
            startSlideshow();

        });


        /* DOT NAVIGATION */

        dots.forEach(function (dot, index) {

            dot.addEventListener("click", function () {

                showSlide(index);
                startSlideshow();

            });

        });


        /* EXPAND CURRENT PICTURE */

        expandButton.addEventListener("click", function () {

            openImagePreview(slides[currentSlide]);

        });


        /* PAUSE WHEN HOVERING */

        slideshow.addEventListener("mouseenter", function () {

            clearInterval(slideTimer);

        });

        slideshow.addEventListener("mouseleave", function () {

            startSlideshow();

        });


        /* INITIALIZE */

        showSlide(0);
        startSlideshow();

    });