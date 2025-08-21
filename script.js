/* =========================
   Tobi Portfolio – JS
   - Mobile menu toggle
   - Toggle open/close icons
   - Set active nav for current page
   - Auto year
   ========================= */

// Grab shared elements (exist on all pages)
const htmlEl = document.documentElement;
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const openIcon = document.getElementById("open-icon");
const closeIcon = document.getElementById("close-icon");

// ----- Mobile menu toggle -----
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
    mobileMenu.classList.toggle("open");

    // Toggle icons
    if (openIcon && closeIcon) {
      openIcon.classList.toggle("hidden");
      closeIcon.classList.toggle("hidden");
    }
  });

  // Close menu when clicking a link (UX)
  mobileMenu.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      mobileMenu.classList.remove("open");

      // Reset icons back to hamburger
      if (openIcon && closeIcon) {
        openIcon.classList.remove("hidden");
        closeIcon.classList.add("hidden");
      }
    });
  });
}

// ----- Active nav link by page -----
const path = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-link").forEach(link => {
  const href = link.getAttribute("href");
  if (href === path) link.classList.add("active");
});

// ----- Auto year in footer -----
const yearSpan = document.getElementById("year");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();
