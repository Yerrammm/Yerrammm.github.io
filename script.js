
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("show");

        const expanded = navLinks.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", String(expanded));

    });

}


// CLOSE MOBILE MENU AFTER CLICKING A LINK

const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (item) {

    item.addEventListener("click", function () {

        if (navLinks) {
            navLinks.classList.remove("show");
        }

        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "false");
        }

    });

});


// AUTOMATIC FOOTER YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// ACTIVE NAVIGATION LINK

const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");

function updateActiveLink() {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 160;

        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }

    });

    navItems.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateActiveLink);
updateActiveLink();


// PROFILE PHOTO ERROR CHECK

const profileImage = document.querySelector(".profile-image");

if (profileImage) {

    profileImage.addEventListener("error", function () {
        console.error("Photo not found. Check Assets/profile.jpeg");
    });

}


// RESUME FILE ERROR CHECK

const resumeLink = document.querySelector(".hero-buttons a[download]");

if (resumeLink) {

    resumeLink.addEventListener("click", function (event) {

        console.log("Resume download requested:", resumeLink.href);

    });

}
