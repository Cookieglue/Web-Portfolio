const projectDetails = {
    beekeeping: {
        title: "Beekeeping",
        paragraphs: [
            "A collection of moments from keeping bees, from watching activity around the hive to handling the seasonal routine. The small details are often the most interesting part.",
            "These photographs document the ongoing work and the changing character of the apiary over time."
        ],
        assets: [
            { src: "resources/projects/Beekeeping/beesICON.gif", caption: "The Beekeeping project icon." },
            { src: "resources/projects/Beekeeping/beez.webp", caption: "Activity around the hive." },
            { src: "resources/projects/Beekeeping/honey.jpeg", caption: "A closer look at the honey and the work behind it." }
        ]
    },
    cpu: {
        title: "Eight-bit Breadboard CPU",
        paragraphs: [
            "This breadboard CPU is a hands-on way to explore computer architecture. Its eight-bit datapath brings registers, memory, a program counter, and control logic into a physical form that can be followed wire by wire.",
            "The design includes an eight-bit address bus, 16 bytes each of RAM and ROM, and an ALU for addition, subtraction, and bitwise AND/OR. An eight-instruction set keeps the machine compact while still showing how a program moves through hardware.",
            "The images show the build from different angles and stages, capturing the dense wiring and gradual process of turning logic into a working computer."
        ],
        features: [
            "8-bit data and address buses",
            "16 bytes of RAM and 16 bytes of ROM",
            "ALU with arithmetic and bitwise operations",
            "Eight-instruction control set"
        ],
        assets: [
            { src: "resources/projects/CPU/cpu_ICON.gif", caption: "The CPU project icon." },
            { src: "resources/projects/CPU/cpuOutside.jpeg", caption: "The CPU build from outside the breadboard layout." },
            { src: "resources/projects/CPU/staticCPU.jpeg", caption: "A still view of the assembled CPU." }
        ]
    },
    hackumass: {
        title: "HackUMass Hardware Sorter",
        paragraphs: [
            "A HackUMass project centered on a small hardware-sorting build. The work brought together a physical mechanism, a compact layout, and the usual cycle of testing and adjustment.",
            "The two views show the project from different sides and offer a sense of how its parts fit together."
        ],
        assets: [
            { src: "resources/projects/HackUmass/hardwareSorter.jpeg", caption: "The sorter assembly." },
            { src: "resources/projects/HackUmass/hardwareSorterSide.jpeg", caption: "A side view of the build." }
        ]
    },
    hikes: {
        title: "Hikes",
        paragraphs: [
            "A growing collection of hikes and outdoor days, saved here as a record of places explored and trails taken.",
            "The photographs are a few snapshots from along the way: views, pauses, and the feeling of being out for the day."
        ],
        assets: [
            { src: "resources/projects/Hikes/hikes_ICON.jpeg", caption: "The Hikes project icon." },
            { src: "resources/projects/Hikes/hike.jpeg", caption: "A view from the trail." },
            { src: "resources/projects/Hikes/mariFree.jpeg", caption: "A pause during an outdoor day." },
            { src: "resources/projects/Hikes/rages.jpeg", caption: "Another moment from the collection." }
        ]
    },
    "home-server": {
        title: "Home Server",
        paragraphs: [
            "An ongoing look at building and maintaining a home server. The project is a practical space for exploring hardware, setup choices, and the small decisions that make a system useful day to day.",
            "The current photo records one view of the machine as the setup develops."
        ],
        assets: [
            { src: "resources/projects/HomeServer/IMAG0204.JPG.jpeg", caption: "A snapshot of the home-server setup." }
        ]
    },
    "magnetic-core-memory": {
        title: "Magnetic Core Memory",
        paragraphs: [
            "Magnetic-core memory became a practical form of computer RAM in the 1950s and remained widely used until semiconductor memory took over. Each bit is stored as the magnetic direction of a tiny ferrite ring, or core. X and Y currents select a core to read or write, giving early computers compact, reliable random-access memory that retained its contents without power.",
            "Apollo's Guidance Computer used two related technologies for different jobs: erasable magnetic-core memory held working data, while core-rope memory stored the fixed flight software. In rope memory, program instructions were encoded by wiring through or around an array of cores. The rope was read-only in normal operation, making it a dependable way to carry the program aboard the spacecraft.",
            "Women workers at Raytheon, often called rope-memory seamstresses, painstakingly wove the fine wires through the cores according to the program design. Their dexterity, consistency, and close attention to each connection were essential: the pattern of those wires physically represented instructions that the Apollo computer would later read. Their skilled production work was a crucial part of making the guidance system real.",
            "My module is designed for use with my 8-bit CPU. It holds 256 bytes across eight layers of 256 bits each. Every layer uses X-Y drive lines and a combined sense/inhibit line, bringing the core-memory principles into a small, hands-on system that can connect directly to the processor.",
            "The photos show stages of the build, from testing individual cores to weaving and assembling the memory layers."
        ],
        assets: [
            { src: "resources/projects/MagneticCoreMemory/mcr_ICON.jpeg", caption: "The Magnetic Core Memory project icon." },
            { src: "resources/projects/MagneticCoreMemory/coretest.jpeg", caption: "An early core test." },
            { src: "resources/projects/MagneticCoreMemory/currenpeak.jpeg", caption: "A measurement from the memory experiments." },
            { src: "resources/projects/MagneticCoreMemory/mcr.jpeg", caption: "A view of the magnetic-core memory." },
            { src: "resources/projects/MagneticCoreMemory/mcrWeave.jpeg", caption: "The woven structure of the core array." }
        ]
    },
    "motorola-razr": {
        title: "Motorola Razr Hacks",
        paragraphs: [
            "I spent a lot of time experimenting with my Motorola Razr V3 and its compatibility with T-Mobile's 2G network in the United States. I wanted to keep using a favorite early-2000s phone, and shared what I learned for other people interested in vintage mobile devices.",
            "I used Windows XP virtual machines to edit configuration flags on the phone, exploring whether they could limit identifying telemetry during GSMT network registration. The project also involved researching legacy GSM coverage and troubleshooting SIM and network compatibility. The exact signaling behavior was not fully understood, results varied between devices, and my testing was limited to two Razrs. Using mobile data or sending images could cause the SIM to lose service.",
            "This experiment depended on T-Mobile's 2G network. T-Mobile has since shut down its 2G service, so this method no longer works. This page is a record of a past compatibility project, not a current setup guide."
        ],
        assets: [
            { src: "resources/projects/MotorollaRazrHacks/razr_ICON.jpeg", caption: "The Motorola Razr project icon." },
            { src: "resources/projects/MotorollaRazrHacks/razr.jpeg", caption: "The Motorola Razr used in the experiments." },
            { src: "resources/projects/MotorollaRazrHacks/razrss.jpg", caption: "A closer look at the device." }
        ]
    },
    "nixie-clock": {
        title: "Nixie Clock",
        paragraphs: [
            "A Nixie clock combines display hardware, a high-voltage supply, and a carefully laid-out circuit board. This project follows those pieces as they move from design work toward a finished clock.",
            "The boost-converter and PCB-layout images capture separate parts of the electronics, while the photographs show the display and assembly from a few angles.",
            "The layout is still a work in progress, so this page can grow alongside the design and build."
        ],
        assets: [
            { src: "resources/projects/NixieClock/NixieBoostConv.png", caption: "The boost-converter design." },
            { src: "resources/projects/NixieClock/NixiePCBLayout_WIP.png", caption: "A work-in-progress PCB layout." },
            { src: "resources/projects/NixieClock/nixie.jpeg", caption: "The Nixie display and clock assembly." },
            { src: "resources/projects/NixieClock/nixie4.jpeg", caption: "Another view of the clock." }
        ]
    },
    "rc-plane": {
        title: "RC Plane",
        paragraphs: [
            "An RC plane build that brings together airframe structure, control surfaces, and small mechanical linkages. The project develops through fitting, checking movement, and adjusting parts until they work together.",
            "The photos show the airframe, a wing joint, and actuator details. A short clip captures one of the moving mechanisms in action.",
            "The build is an ongoing exercise in balancing light construction with reliable control."
        ],
        assets: [
            { src: "resources/projects/RCPlane/20260616_210646_preview.jpeg", caption: "A preview from the RC plane project." },
            { src: "resources/projects/RCPlane/plane.jpeg", caption: "The plane during assembly." },
            { src: "resources/projects/RCPlane/plane1wingjoint.jpeg", caption: "A detail of the wing joint." },
            { src: "resources/projects/RCPlane/planeactuator.jpeg", caption: "The actuator mechanism." },
            { src: "resources/projects/RCPlane/plane_aeleronmove.mp4", poster: "resources/projects/RCPlane/plane.jpeg", type: "video", caption: "A short test of the aileron movement." }
        ]
    },
    "rf-reflector": {
        title: "X-Band RF Reflector",
        paragraphs: [
            "Conducted as part of Professor Kwon's research at UMass Amherst, this project is an X-band reflector made from an array of 32 patch antennas tuned to 8 GHz. Each antenna can be connected to selectable impedances using a 2-bit configuration.",
            "By choosing impedance states across the array, the reflected wave can be directed toward different angles. The idea is similar to a Wi-Fi repeater in its goal of improving coverage, but instead of receiving and retransmitting a signal, this surface redirects the incoming wave. It is an exploration of a reflector-based approach for future Wi-Fi at higher frequencies.",
            "Building the array was a hands-on part of the research: the PCB was painstakingly hand-soldered and uses blind vias. The layout and build photos show both the electrical design and the physical work needed to bring the array together."
        ],
        assets: [
            { src: "resources/projects/RF-Reflector/XBand_ICON.png", caption: "The X-Band RF Reflector project icon." },
            { src: "resources/projects/RF-Reflector/IMG_20260821_132733_546.jpg", caption: "The reflector during the build." },
            { src: "resources/projects/RF-Reflector/XbandRFLayout.png", caption: "The X-band reflector layout." }
        ]
    },
    woodworking: {
        title: "Woodworking",
        paragraphs: [
            "A collection of woodworking projects that turn practical ideas into objects made by hand. Each build brings its own mix of measurements, material choices, and small finishing decisions.",
            "The gallery includes a box, a lap desk, and other shop snapshots from the process."
        ],
        assets: [
            { src: "resources/projects/Woodworking/woodworking.jpg", caption: "A woodworking project in progress." },
            { src: "resources/projects/Woodworking/palletewoodbox.jpeg", caption: "A box made from pallet wood." },
            { src: "resources/projects/Woodworking/chargerside.jpg", caption: "A side view of a charging station." },
            { src: "resources/projects/Woodworking/lapdesk.jpeg", caption: "A handmade lap desk." }
        ]
    }
};

const projectId = new URLSearchParams(window.location.search).get("project");
const project = projectDetails[projectId];
const title = document.getElementById("project_title");
const description = document.getElementById("project_description");
const features = document.getElementById("project_features");
const gallery = document.getElementById("project_gallery");

if (project) {
    document.title = project.title + " | Projects";
    title.textContent = project.title;
    project.paragraphs.forEach(function(text) {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        description.appendChild(paragraph);
    });

    (project.features || []).forEach(function(text) {
        const item = document.createElement("li");
        item.textContent = text;
        features.appendChild(item);
    });
    features.hidden = !project.features;

    project.assets.forEach(function(asset) {
        const figure = document.createElement("figure");
        let media;
        if (asset.type === "video") {
            media = document.createElement("video");
            media.controls = true;
            media.preload = "metadata";
            media.poster = asset.poster;
        } else {
            media = document.createElement("img");
            media.loading = "lazy";
            media.alt = asset.caption;
        }
        media.src = asset.src;
        const caption = document.createElement("figcaption");
        caption.textContent = asset.caption;
        figure.append(media, caption);
        gallery.appendChild(figure);
    });
} else {
    document.title = "Project not found | Projects";
    title.textContent = "Project not found";
    description.textContent = "Choose a project from the projects page to view its details.";
    gallery.remove();
}