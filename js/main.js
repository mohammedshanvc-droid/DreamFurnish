
document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");
    const header = document.querySelector(".site-header");

    const closeMenu = () => {
        if (!menuToggle || !navMenu) return;

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        const icon = menuToggle.querySelector("span");

        if (icon) {
            icon.textContent = "☰";
        }

        document.body.classList.remove("no-scroll");
    };

    const openMenu = () => {
        if (!menuToggle || !navMenu) return;

        navMenu.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");

        const icon = menuToggle.querySelector("span");

        if (icon) {
            icon.textContent = "✕";
        }

        document.body.classList.add("no-scroll");
    };


    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navMenu.classList.contains("active");

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }

        });


        navLinks.forEach(link => {

            link.addEventListener("click", () => {
                closeMenu();
            });

        });


        document.addEventListener("click", event => {

            const clickedInsideMenu = navMenu.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
                closeMenu();
            }

        });


        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });


        window.addEventListener("resize", () => {

            if (window.innerWidth > 950) {
                closeMenu();
            }

        });

    }


    const sections = [
        {
            id: "home",
            link: "#home"
        },
        {
            id: "about",
            link: "#about"
        },
        {
            id: "footer",
            link: "#footer"
        }
    ].map(item => {

        return {
            element: document.getElementById(item.id),
            navLink: document.querySelector(
                `.nav-link[href="${item.link}"]`
            )
        };

    }).filter(item => item.element && item.navLink);


    const updateActiveLink = () => {

        if (sections.length === 0) return;

        const activationPoint =
            window.scrollY +
            (header ? header.offsetHeight : 0) +
            120;

        let activeSection = sections[0];

        sections.forEach(section => {

            const sectionTop =
                section.element.getBoundingClientRect().top +
                window.scrollY;

            if (sectionTop <= activationPoint) {
                activeSection = section;
            }

        });


        navLinks.forEach(link => {
            link.classList.remove("active");
        });

        activeSection.navLink.classList.add("active");

    };


    window.addEventListener("scroll", updateActiveLink, {
        passive: true
    });

    updateActiveLink();

});
