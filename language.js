const languageButtons = document.querySelectorAll("[data-language]");
const navigationLinks = document.querySelectorAll(".navbar a[href^='#']");
const sectionNavigation = {
    home: "#home",
    profile: "#home",
    interests: "#home",
    skills: "#skills",
    education: "#skills",
    activities: "#skills",
    projects: "#projects",
    contact: "#contact"
};

const applyLanguage = (language) => {
    document.documentElement.lang = language;

    document.querySelectorAll("[data-th][data-en]").forEach((element) => {
        element.textContent = element.dataset[language];
    });

    document.querySelectorAll("[data-th-aria-label][data-en-aria-label]").forEach((element) => {
        element.setAttribute("aria-label", element.dataset[`${language}AriaLabel`]);
    });

    document.querySelectorAll("[data-th-alt][data-en-alt]").forEach((element) => {
        element.alt = element.dataset[`${language}Alt`];
    });

    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = description.dataset[language];

    document.title = language === "th"
        ? "นฤสรณ์ วิจิตร | Portfolio"
        : "Naruesorn Wichit | Portfolio";

    languageButtons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });
};

languageButtons.forEach((button) => {
    button.addEventListener("click", () => applyLanguage(button.dataset.language));
});

navigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navigationLinks.forEach((navigationLink) => navigationLink.removeAttribute("aria-current"));
        link.setAttribute("aria-current", "location");
    });
});

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
        const visibleSections = entries
            .filter((entry) => entry.isIntersecting)
            .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top);
        const currentSection = visibleSections[0];

        if (!currentSection) return;

        const currentLink = document.querySelector(
            `.navbar a[href="${sectionNavigation[currentSection.target.id]}"]`
        );
        if (!currentLink) return;

        navigationLinks.forEach((link) => link.removeAttribute("aria-current"));
        currentLink.setAttribute("aria-current", "location");
    }, {
        rootMargin: "-15% 0px -70% 0px",
        threshold: 0
    });

    document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));
}

applyLanguage(document.documentElement.lang === "en" ? "en" : "th");
