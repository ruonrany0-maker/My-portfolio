document.addEventListener("DOMContentLoaded", () => {
    // 1. Navbar scroll glass effect + Active link highlight
    const menuBox = document.querySelector(".menu-box");
    const navLinks = document.querySelectorAll(".menu a");
    const sections = document.querySelectorAll("#home, #about, #projects, #skill, #contact");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 40) {
            menuBox.classList.add("scrolled");
        } else {
            menuBox.classList.remove("scrolled");
        }

        let current = "home";
        sections.forEach((section) => {
            const top = section.offsetTop - 160;
            if (window.scrollY >= top) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
        });
    });

    // 2. Hero & Header Buttons
    const exploreBtn = document.querySelector(".btn-explor-project");
    if (exploreBtn) {
        exploreBtn.addEventListener("click", () => {
            document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
        });
    }

    const cvButtons = document.querySelectorAll(".cv, .btn-button");
    cvButtons.forEach((btn) => {
        const text = btn.textContent.toLowerCase();
        if (text.includes("print") || text.includes("resume") || text.includes("cv")) {
            btn.addEventListener("click", () => window.print());
        } else if (text.includes("contact")) {
            btn.addEventListener("click", () => {
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            });
        }
    });

    // Back to Top & Printable CV in Footer
    document.querySelectorAll(".txt-footer p").forEach((item) => {
        item.addEventListener("click", () => {
            if (item.textContent.includes("Top")) {
                window.scrollTo({ top: 0, behavior: "smooth" });
            } else if (item.textContent.includes("CV")) {
                window.print();
            }
        });
    });

    // 3. Skills Domain Tabs Filter
    const skillTabs = document.querySelectorAll(".skill .nav-link");
    const skillCols = document.querySelectorAll("#row-skill .col-6, #row-skill .col-12");

    if (skillTabs.length) {
        skillTabs[0].classList.add("active");

        skillTabs.forEach((tab) => {
            tab.addEventListener("click", (e) => {
                e.preventDefault();
                skillTabs.forEach((t) => t.classList.remove("active"));
                tab.classList.add("active");

                const selected = tab.textContent.trim().toLowerCase();

                skillCols.forEach((col) => {
                    const title = col.querySelector(".topic-skill h4")?.textContent.trim().toLowerCase() || "";
                    const show = selected === "all domains" || title.includes(selected) || selected.includes(title);
                    col.style.display = show ? "flex" : "none";
                });
            });
        });
    }

    // 4. Copy to Clipboard for Contact Cards
    const contactBoxes = document.querySelectorAll(".box-contact");
    contactBoxes.forEach((box) => {
        const copyIcon = box.querySelector(".fa-copy");
        const valueEl = box.querySelector(".respon h5");
        if (!copyIcon || !valueEl) return;

        copyIcon.addEventListener("click", async () => {
            const text = valueEl.textContent.trim();
            try {
                await navigator.clipboard.writeText(text);
                copyIcon.classList.remove("fa-copy");
                copyIcon.classList.add("fa-check");
                showToast(`Copied: ${text}`);

                setTimeout(() => {
                    copyIcon.classList.remove("fa-check");
                    copyIcon.classList.add("fa-copy");
                }, 1500);
            } catch {
                showToast("Unable to copy automatically.");
            }
        });
    });

    // 5. Project "View Details" Modal
    const projectButtons = document.querySelectorAll(".view-page");
    projectButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const card = btn.closest(".col");
            const title = card?.querySelector(".Box-txt h5")?.textContent.trim() || "Project";
            const desc = card?.querySelector(".Box-txt p")?.textContent.trim() || "";
            const tags = Array.from(card?.querySelectorAll(".Box-click span") || [])
                .map((s) => s.textContent.trim());

            openProjectModal(title, desc, tags);
        });
    });

    // 6. Contact Form Instant Confirmation
    const contactForm = document.querySelector("#contact form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const nameInput = contactForm.querySelector('input[type="text"]');
            const emailInput = contactForm.querySelector('input[type="email"]');
            const msgInput = contactForm.querySelector("textarea");

            const senderName = nameInput?.value.trim() || "there";
            showToast(`Thanks, ${senderName}! Your message has been received.`);
            contactForm.reset();
        });
    }

    // 7. Smooth Scroll Reveal Animations
    const revealTargets = document.querySelectorAll(".about-me, .projects .col, .box-skill, .box-contact, #contact form");
    revealTargets.forEach((el) => el.classList.add("reveal-item"));

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    revealTargets.forEach((el) => observer.observe(el));

    // Helper: Toast Notification
    function showToast(message) {
        const existing = document.querySelector(".portfolio-toast");
        if (existing) existing.remove();

        const toast = document.createElement("div");
        toast.className = "portfolio-toast";
        toast.textContent = message;
        document.body.appendChild(toast);

        requestAnimationFrame(() => toast.classList.add("show"));
        setTimeout(() => {
            toast.classList.remove("show");
            setTimeout(() => toast.remove(), 300);
        }, 2600);
    }

    // Helper: Dynamic Project Modal
    function openProjectModal(title, desc, tags) {
        const oldModal = document.querySelector(".project-modal-overlay");
        if (oldModal) oldModal.remove();

        const overlay = document.createElement("div");
        overlay.className = "project-modal-overlay";
        overlay.innerHTML = `
            <div class="project-modal">
                <button class="modal-close" aria-label="Close">&times;</button>
                <h3>${title}</h3>
                <p>${desc}</p>
                <div class="modal-tags">
                    ${tags.map((t) => `<span>${t}</span>`).join("")}
                </div>
            </div>
        `;

        document.body.appendChild(overlay);
        requestAnimationFrame(() => overlay.classList.add("show"));

        const closeModal = () => {
            overlay.classList.remove("show");
            setTimeout(() => overlay.remove(), 250);
        };

        overlay.querySelector(".modal-close").addEventListener("click", closeModal);
        overlay.addEventListener("click", (e) => {
            if (e.target === overlay) closeModal();
        });
    }
});