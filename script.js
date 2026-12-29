const navbar = document.querySelector(".navbar");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("section[id]");


// =================================
// MOBILE MENU
// =================================

menuToggle.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});


// CLOSE MENU AFTER CLICK

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    });

});


// ACTIVE NAVIGATION ON SCROLL

function updateNavigation() {

    navbar.classList.toggle(
        "scrolled",
        window.scrollY > 30
    );

    let currentSection = "home";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 160;

        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }

    });

    navLinks.forEach(link => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + currentSection
        );

    });

}

window.addEventListener("scroll", updateNavigation);

updateNavigation();


// PLACEHOLDER SOCIAL LINKS

document.querySelectorAll("[data-placeholder]").forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

        alert("Add your actual profile URL in index.html.");

    });

});


// =================================
// ABOUT SECTION SCROLL ANIMATION
// =================================

const aboutElements = document.querySelectorAll(
    ".about-photo, .about-information, .about-card"
);

if (
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {

    const aboutObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.1
        }
    );

    aboutElements.forEach((element, index) => {

        element.classList.add("about-reveal");

        element.style.transitionDelay =
            `${(index % 3) * 100}ms`;

        aboutObserver.observe(element);

    });

}


// =================================
// SKILLS SECTION ANIMATION
// =================================

const skillSection = document.querySelector("#skills");

const skillBars = document.querySelectorAll(
    ".skills-section .progress-fill"
);

const skillCards = document.querySelectorAll(
    ".skills-intro, .core-skill-card, .tool-card, .other-skill-row"
);

const reduceSkillMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// PROGRESS BAR ANIMATION

function animateSkillBars() {

    skillBars.forEach(bar => {

        bar.style.width = bar.dataset.width;

    });

}


// SCROLL OBSERVER

if (
    "IntersectionObserver" in window &&
    !reduceSkillMotion
) {

    const skillBarObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.querySelectorAll(
                        ".progress-fill"
                    ).forEach(bar => {

                        bar.style.width = bar.dataset.width;

                    });

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.25
        }
    );


    document.querySelectorAll(".core-skill-card")
        .forEach(card => {

            skillBarObserver.observe(card);

        });


    // CARD REVEAL ANIMATION

    const skillRevealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.1
        }
    );


    skillCards.forEach((card, index) => {

        card.classList.add("skills-reveal");

        card.style.transitionDelay =
            `${(index % 6) * 70}ms`;

        skillRevealObserver.observe(card);

    });

} else {

    animateSkillBars();

}


// =================================
// PROJECTS DATA — UPDATED
// =================================

const portfolioProjects = [

    {
        title: "DineSmart",

        description:
            "A smart dining platform concept for digital menus, restaurant ordering and an improved dining experience.",

        image: "assets/projects/dine-smart.png",

        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],

        categories: ["web"],

        github: "https://github.com/ganeshg2404/DineSmart",

        demo: "https://dinesmart-production-987b63c0.up.railway.app/"
    },

    {
        title: "Uprevix",

        description:
            "A skill-sharing platform concept where users can connect, exchange knowledge and learn from each other.",

        image: "assets/projects/uprevix.png",

        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],

        categories: ["web"],

        github: "https://github.com/ganeshg2404/Uprevix?utm_source=chatgpt.com",

        demo: "https://ganeshg2404.github.io/Uprevix/?utm_source=chatgpt.com"
    },

    {
        title: "Hello AI – AI Chatbot",

        description:
            "An AI-powered conversational web application currently in development.",

        image: "assets/projects/helloAI.png",

        technologies: [
            "React",
            "TypeScript",
            "In Development"
        ],

        categories: ["web"],

        github: "",

        demo: ""
    }

];


// =================================
// GENERATE PROJECT CARDS
// =================================

const projectsGrid = document.querySelector("#projectsGrid");

const projectFilterButtons = document.querySelectorAll(
    ".project-filters .filter-btn"
);


function projectLinkAttributes(url) {

    if (url) {

        return `href="${url}"
                target="_blank"
                rel="noopener noreferrer"`;

    }

    return `href="#"
            aria-disabled="true"
            data-unavailable="true"`;

}


function displayProjects(category = "all") {

    const filteredProjects = portfolioProjects.filter(project => {

        return category === "all" ||
               project.categories.includes(category);

    });


    if (filteredProjects.length === 0) {

        projectsGrid.innerHTML = `
            <div class="project-empty">
                No projects available in this category yet.
            </div>
        `;

        return;

    }


    projectsGrid.innerHTML = filteredProjects.map(
        (project, index) => `

        <article class="project-card"
                 style="animation-delay: ${index * 65}ms">

            <div class="project-image">

                <img
                    src="${project.image}"
                    alt="${project.title} preview"
                    loading="lazy"
                >

            </div>

            <div class="project-info">

                <div class="project-title-row">

                    <h3>${project.title}</h3>

                    <a
                        class="project-open"
                        ${projectLinkAttributes(project.demo)}
                        aria-label="Open ${project.title}"
                    >

                        <i class="fa-solid fa-arrow-up-right-from-square"></i>

                    </a>

                </div>

                <p class="project-description">

                    ${project.description}

                </p>

                <div class="project-tech">

                    ${project.technologies.map(tech => `

                        <span class="tech-tag">
                            ${tech}
                        </span>

                    `).join("")}

                </div>

                <div class="project-buttons">

                    <a
                        class="project-github"
                        ${projectLinkAttributes(project.github)}
                    >

                        <i class="fa-brands fa-github"></i>

                        GitHub

                    </a>

                    <a
                        class="project-demo"
                        ${projectLinkAttributes(project.demo)}
                    >

                        <i class="fa-solid fa-arrow-up-right-from-square"></i>

                        Live Demo

                    </a>

                </div>

            </div>

        </article>

    `).join("");

}


// =================================
// CATEGORY FILTERS
// =================================

projectFilterButtons.forEach(button => {

    button.addEventListener("click", () => {

        projectFilterButtons.forEach(btn => {

            btn.classList.remove("active");

            btn.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");

        displayProjects(button.dataset.filter);

    });

    button.setAttribute(
        "aria-pressed",
        button.classList.contains("active")
    );

});


// =================================
// HANDLE UNAVAILABLE PROJECT LINKS
// =================================

projectsGrid.addEventListener("click", event => {

    const unavailableLink = event.target.closest(
        "[data-unavailable]"
    );

    if (unavailableLink) {

        event.preventDefault();

        alert("Project link will be available soon.");

    }

});


// DISPLAY ALL PROJECTS

displayProjects();


// =================================
// CERTIFICATIONS DATA
// =================================

const portfolioCertificates = [

    {
        id: 1,

        title: "Python Certification",

        issuer: "IBM",

        category: "development",

        categoryName: "Development",

        logoType: "ibm",

        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",

        date: "",

        credentialId: "",

        image: "assets/certificates/ibm-python.png",

        verify: ""
    },

    {
        id: 2,

        title: "IT Specialist - JavaScript",

        issuer: "Certiport",

        category: "development",

        categoryName: "Development",

        logoType: "javascript",

        logo: "",

        date: "29 April,2025",

        credentialId: "",

        image: "assets/certificates/js certificate.pdf",

        verify: "https://www.certiport.com/Portal/Pages/CredentialVerification.aspx?code=mJT4-uTnz"
    },

    {
        id: 3,

        title: "AWS Certification",

        issuer: "Amazon Web Services",

        category: "cloud",

        categoryName: "Cloud",

        logoType: "aws",

        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",

        date: "19 September,2026",

        credentialId: "",

        image: "assets/certificates/AWS.pdf",

        verify: "https://www.credly.com/badges/7eae731e-e3dc-4daa-8c54-ef17e55a0273/print"
    }

];


// =================================
// SELECT ELEMENTS
// =================================

const certificationsGrid = document.querySelector(
    "#certificationsGrid"
);

const certFilterButtons = document.querySelectorAll(
    ".certification-filters .cert-filter"
);

const certificateModal = document.querySelector(
    "#certificateModal"
);

const certificateModalTitle = document.querySelector(
    "#certificateModalTitle"
);

const certificatePreviewImage = document.querySelector(
    "#certificatePreviewImage"
);

const certificatePreviewMessage = document.querySelector(
    "#certificatePreviewMessage"
);

const certificateDownload = document.querySelector(
    "#certificateDownload"
);

const certificateVerify = document.querySelector(
    "#certificateVerify"
);

const closeCertificate = document.querySelector(
    "#closeCertificate"
);


// =================================
// GENERATE CERTIFICATE CARDS
// =================================

function displayCertificates(category = "all") {

    const filteredCertificates =
        portfolioCertificates.filter(certificate => {

            return category === "all" ||
                   certificate.category === category;

        });


    certificationsGrid.innerHTML =
        filteredCertificates.map((certificate, index) => `

        <article class="certification-card"
                 style="animation-delay: ${index * 100}ms">

            <span class="cert-category">

                ${certificate.categoryName}

            </span>

            <div class="certification-main">

                <div class="certification-logo ${certificate.logoType}">

                    ${certificate.logoType === "javascript"

                        ? `<span>JS</span>`

                        : `<img
                            src="${certificate.logo}"
                            alt="${certificate.issuer} technology logo"
                           >`

                    }

                </div>

                <div class="certification-details">

                    <h3>${certificate.title}</h3>

                    <p class="cert-issuer">
                        ${certificate.issuer}
                    </p>

                    <div class="cert-meta">

                        <p>
                            <i class="fa-regular fa-calendar"></i>

                            ${certificate.date
                                ? "Issued: " + certificate.date
                                : "Issue date: To be added"
                            }
                        </p>

                        <p>
                            <i class="fa-regular fa-id-card"></i>

                            ${certificate.credentialId
                                ? "Credential ID: " + certificate.credentialId
                                : "Credential details"
                            }
                        </p>

                    </div>

                </div>

            </div>

            <button class="view-certificate"
                    data-certificate-id="${certificate.id}">

                View Certificate

                <i class="fa-solid fa-arrow-up-right-from-square"></i>

            </button>

        </article>

    `).join("");

}


// =================================
// CERTIFICATE CATEGORY FILTERS
// =================================

certFilterButtons.forEach(button => {

    button.setAttribute(
        "aria-pressed",
        button.classList.contains("active")
    );

    button.addEventListener("click", () => {

        certFilterButtons.forEach(btn => {

            btn.classList.remove("active");

            btn.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");

        displayCertificates(button.dataset.category);

    });

});


// =================================
// OPEN CERTIFICATE PREVIEW
// =================================

function openCertificatePreview(certificateId) {

    const certificate = portfolioCertificates.find(
        item => item.id === certificateId
    );

    if (!certificate) return;


    certificateModalTitle.textContent =
        certificate.title;


    // RESET PREVIOUS PREVIEW

    certificatePreviewImage.hidden = true;

    certificateDownload.hidden = true;

    certificatePreviewMessage.hidden = false;

    certificatePreviewMessage.textContent =
        "Loading certificate...";


    // LOAD CERTIFICATE IMAGE

    certificatePreviewImage.onload = () => {

        certificatePreviewImage.hidden = false;

        certificatePreviewMessage.hidden = true;

        certificateDownload.href = certificate.image;

        certificateDownload.hidden = false;

    };


    // IF CERTIFICATE IMAGE IS MISSING

    certificatePreviewImage.onerror = () => {

        certificatePreviewImage.hidden = true;

        certificateDownload.hidden = true;

        certificatePreviewMessage.hidden = false;

        certificatePreviewMessage.textContent =
            "Certificate preview will be available soon.";

    };


    certificatePreviewImage.src = certificate.image;

    certificatePreviewImage.alt =
        certificate.title + " certificate";


    // VERIFICATION LINK

    if (certificate.verify) {

        certificateVerify.href = certificate.verify;

        certificateVerify.hidden = false;

    } else {

        certificateVerify.removeAttribute("href");

        certificateVerify.hidden = true;

    }


    if (!certificateModal.open) {

        certificateModal.showModal();

    }

}


// =================================
// CERTIFICATE BUTTON CLICK
// =================================

certificationsGrid.addEventListener("click", event => {

    const button = event.target.closest(
        ".view-certificate"
    );

    if (!button) return;

    const certificateId = Number(
        button.dataset.certificateId
    );

    openCertificatePreview(certificateId);

});


// =================================
// CLOSE CERTIFICATE MODAL
// =================================

closeCertificate.addEventListener("click", () => {

    certificateModal.close();

});


// CLOSE WHEN CLICKING OUTSIDE

certificateModal.addEventListener("click", event => {

    if (event.target !== certificateModal) return;

    const rect = certificateModal.getBoundingClientRect();

    const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

    if (outside) {

        certificateModal.close();

    }

});


// =================================
// DISPLAY ALL CERTIFICATES
// =================================

displayCertificates();


// =================================
// CONTACT FORM
// =================================

const portfolioContactForm =
    document.querySelector("#contactForm");

const portfolioContactStatus =
    document.querySelector("#contactStatus");

const portfolioContactEmail = "ganeshganguly2424@gmail.com";

portfolioContactForm.addEventListener("submit", event => {

    event.preventDefault();

    const formData = new FormData(portfolioContactForm);

    const name = formData.get("name").trim();

    const email = formData.get("email").trim();

    const subject = formData.get("subject").trim();

    const message = formData.get("message").trim();

    if (!name || !email || !subject || !message) {

        portfolioContactStatus.textContent =
            "Please fill in all fields.";

        return;

    }

    const emailBody =
        `Name: ${name}\n` +
        `Email: ${email}\n\n` +
        `Message:\n${message}`;

    const mailLink =
        `mailto:${portfolioContactEmail}` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(emailBody)}`;

    window.location.href = mailLink;

    portfolioContactStatus.textContent =
        "Complete sending your message in your email application.";

});