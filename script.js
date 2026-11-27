
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. MOBILE NAVIGATION
    // ==========================================

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const navigationLinks = document.querySelectorAll(".nav-links a");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {
            const isExpanded =
                menuToggle.getAttribute("aria-expanded") === "true";

            menuToggle.setAttribute("aria-expanded", String(!isExpanded));
            navLinks.classList.toggle("open");
        });

        navigationLinks.forEach(link => {
            link.addEventListener("click", () => {
                menuToggle.setAttribute("aria-expanded", "false");
                navLinks.classList.remove("open");
            });
        });

        document.addEventListener("click", event => {
            if (
                !menuToggle.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {
                menuToggle.setAttribute("aria-expanded", "false");
                navLinks.classList.remove("open");
            }
        });
    }


    // ==========================================
    // 2. SCROLL REVEAL ANIMATIONS
    // ==========================================

    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    // ==========================================
    // 3. SCROLL-FOLLOWING VERTICAL DOT
    // ==========================================

    const progressLine =
        document.querySelector(".scroll-progress-line");

    const progressDot =
        document.querySelector(".scroll-progress-dot");

    let scrollTicking = false;

    function updateScrollIndicator() {

        const scrollableHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const scrollProgress = scrollableHeight > 0
            ? window.scrollY / scrollableHeight
            : 0;

        const clampedProgress =
            Math.max(0, Math.min(1, scrollProgress));

        if (progressLine) {
            progressLine.style.height =
                `${clampedProgress * 100}%`;
        }

        if (progressDot) {
            progressDot.style.top =
                `${clampedProgress * 100}%`;
        }

        scrollTicking = false;
    }

    window.addEventListener("scroll", () => {
        if (!scrollTicking) {
            window.requestAnimationFrame(updateScrollIndicator);
            scrollTicking = true;
        }
    }, { passive: true });

    window.addEventListener("resize", updateScrollIndicator);

    updateScrollIndicator();


    // ==========================================
    // 4. ACTIVE NAVIGATION SECTION
    // ==========================================

    const sections = document.querySelectorAll(
        "#introduction, #experience, #skills, #projects, #contact"
    );

    const sectionObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {

                    const currentId = entry.target.id;

                    navigationLinks.forEach(link => {
                        const isActive =
                            link.getAttribute("href") === `#${currentId}`;

                        link.classList.toggle("active", isActive);
                    });
                }
            });
        },
        {
            rootMargin: "-30% 0px -60% 0px",
            threshold: 0
        }
    );

    sections.forEach(section => {
        sectionObserver.observe(section);
    });


    // ==========================================
    // 5. FOOTER CURRENT YEAR
    // ==========================================

    const currentYear = document.getElementById("current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // ==========================================
    // 6. CLOSE MOBILE MENU ON ESCAPE
    // ==========================================

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && menuToggle && navLinks) {
            menuToggle.setAttribute("aria-expanded", "false");
            navLinks.classList.remove("open");
            menuToggle.focus();
        }
    });

});
