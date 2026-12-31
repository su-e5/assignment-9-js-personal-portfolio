// ^ Write your JavaScript code here


// 1. Dark / Light Mode


var themeBtn = document.getElementById("theme-toggle-button");

if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        document.documentElement.classList.toggle("dark");
    });
}



// 2. Portfolio Filter


var filterButtons = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        var selectedFilter = button.getAttribute("data-filter");

        portfolioItems.forEach(function (item) {

            var itemCategory = item.getAttribute("data-category");

            if (selectedFilter === "all" || selectedFilter === itemCategory) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }

        });

    });
});


// 3. Scroll To Top


var scrollTopBtn = document.getElementById("scroll-to-top");

window.addEventListener("scroll", function () {

    if (scrollTopBtn) {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.remove("opacity-0", "invisible");
        } else {
            scrollTopBtn.classList.add("opacity-0", "invisible");
        }
    }

});

if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}



// 4. Settings Sidebar


var settingsToggle = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettings = document.getElementById("close-settings");

if (settingsToggle && settingsSidebar) {
    settingsToggle.addEventListener("click", function () {
        settingsSidebar.classList.toggle("translate-x-full");
        settingsSidebar.classList.toggle("translate-x-0");
    });
}

if (closeSettings && settingsSidebar) {
    closeSettings.addEventListener("click", function () {
        settingsSidebar.classList.add("translate-x-full");
        settingsSidebar.classList.remove("translate-x-0");
    });
}


// 5. Change Font


var fontOptions = document.querySelectorAll(".font-option");

fontOptions.forEach(function (option) {

    option.addEventListener("click", function () {

        var selectedFont = option.getAttribute("data-font");

        document.body.classList.remove(
            "font-alexandria",
            "font-tajawal",
            "font-cairo"
        );

        document.body.classList.add("font-" + selectedFont);

    });

});



// 6. Active Navbar on Scroll


var sections = document.querySelectorAll("main section");
var navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {

    var currentSection = "";

    sections.forEach(function (section) {

        var sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 150) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});



// 7. Reset Settings


var resetSettings = document.getElementById("reset-settings");

if (resetSettings) {

    resetSettings.addEventListener("click", function () {

        document.body.classList.remove(
            "font-alexandria",
            "font-cairo"
        );

        document.body.classList.add("font-tajawal");

    });

}