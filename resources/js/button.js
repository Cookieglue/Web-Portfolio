// Get references to the buttons
let homeButton = document.getElementById("home_button");
let projectsButton = document.getElementById("projects_button");
let resumeButton = document.getElementById("resume_button");

// Add onclick event listeners
homeButton.addEventListener("click", function() {
    window.location.href = "index.html"; 
});

projectsButton.addEventListener("click", function() {
    window.location.href = "projects.html";
});

resumeButton.addEventListener("click", function() {
    window.location.href = "resources/misc/resume.pdf";
});

const themeButton = document.getElementById("theme_button");
const themeLabel = document.getElementById("theme_label");
const mainImage = document.getElementById("mainImage");
const themes = ["honeybee", "water", "grass"];
const themeNames = {
    honeybee: "Bee",
    water: "Water",
    grass: "Grass"
};
const themeImages = {
    honeybee: "resources/images/mariMainPage.png",
    water: "resources/images/mariMainPage_ocean.png",
    grass: "resources/images/mariMainPage_forest.png"
};
let currenttheme = localStorage.getItem("portfolio-theme");

if (!themes.includes(currenttheme)) {
    currenttheme = "water";
}

function settheme(theme) {
    currenttheme = theme;
    document.documentElement.dataset.theme = theme;
    themeLabel.textContent = "Theme: " + themeNames[theme];
    localStorage.setItem("portfolio-theme", theme);
    if (mainImage) {
        mainImage.onerror = function() {
            mainImage.onerror = null;
            mainImage.src = themeImages.honeybee;
        };
        mainImage.src = themeImages[theme];
    }
    document.dispatchEvent(new Event("themechange"));
}

settheme(currenttheme);
themeButton.addEventListener("click", function() {
    const nexttheme = (themes.indexOf(currenttheme) + 1) % themes.length;
    settheme(themes[nexttheme]);
});
themeButton.addEventListener("keydown", function(event) {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        themeButton.click();
    }
});

