const projectPages = {
    core: "magnetic-core-memory",
    cpu: "cpu",
    hackumass: "hackumass",
    bees: "beekeeping",
    woodworking: "woodworking",
    "rf-reflector": "rf-reflector",
    "nixie-clock": "nixie-clock",
    "rc-plane": "rc-plane",
    "home-server": "home-server",
    "motorola-razr": "motorola-razr",
    hikes: "hikes"
};

const externalProjects = {
    "website-code": "https://github.com/Cookieglue/Web-Portfolio",
    "shader-toy": "https://www.shadertoy.com/user/maripoza",
    "pumpkins-accelerated": "https://modrinth.com/mod/more-pumpkins!",
    multiply: "https://www.khanacademy.org/computer-programming/circle-multiplication-table-circle-tangent-lines/4605957046845440",
    rbct: "https://marii3.itch.io/rbct"
};

document.querySelectorAll("#hex-grid .hexGrow > div").forEach(function(project) {
    project.parentElement.addEventListener("click", function() {
        if (projectPages[project.id]) {
            window.location.href = "project.html?project=" + encodeURIComponent(projectPages[project.id]);
        } else if (externalProjects[project.id]) {
            window.location.href = externalProjects[project.id];
        }
    });
});