
// MOBILE NAVIGATION

var menuBtn = document.querySelector("#menuBtn");
var navLinks = document.querySelector("#navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("show");

});


// CLOSE MENU AFTER CLICKING A LINK

var allLinks = document.querySelectorAll(".nav-links a");

allLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

    });

});


// AUTOMATIC FOOTER YEAR

var year = document.querySelector("#year");

year.textContent = new Date().getFullYear();


// CONTACT FORM

var contactForm = document.querySelector("#contactForm");

var formMessage = document.querySelector("#formMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    var name = document.querySelector("#name").value;

    var email = document.querySelector("#email").value;

    var message = document.querySelector("#message").value;

    var subject = encodeURIComponent("Portfolio message from " + name);

    var body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    formMessage.textContent = "Opening your email application...";

    window.location.href =
        "mailto:khadijakhurram714@gmail.com" +
        "?subject=" + subject +
        "&body=" + body;

});


// ACTIVE NAVIGATION LINK

var sections = document.querySelectorAll("section");

window.addEventListener("scroll", function () {

    var currentSection = "";

    sections.forEach(function (section) {

        var sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    allLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});
