
async function loadNavbar() {
    const navbarContainer = document.getElementById("navbar");

    if (!navbarContainer) return;

    try {
        const response = await fetch("componenta/navbar.html");

        if (!response.ok) {
            throw new Error("Could not load navbar");
        }

        const html = await response.text();

        navbarContainer.innerHTML = html;

        // Initialise mobile menu AFTER loading navbar
        const menuBtn = document.getElementById("menuBtn");
        const mobileMenu = document.getElementById("mobileMenu");

        if (menuBtn && mobileMenu) {
            menuBtn.addEventListener("click", () => {
                const isHidden = mobileMenu.classList.toggle("hidden");

                menuBtn.setAttribute(
                    "aria-expanded",
                    String(!isHidden)
                );
            });
        }

        // Highlight the currently active page
        const currentPage =
            window.location.pathname.split("/").pop() || "index.html";

        navbarContainer.querySelectorAll("a[href]").forEach(link => {
            const href = link.getAttribute("href");

            if (href === currentPage ||
                (currentPage === "index.html" && href === "main.html")) {
                link.classList.add("text-blue-600", "font-semibold");
            }
        });

    } catch (error) {
        console.error("Navbar loading error:", error);
    }
}

document.addEventListener("DOMContentLoaded", loadNavbar);
