(() => {
  "use strict";

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector("#nav-links");

  if (menuToggle && navLinks) {
    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
      navLinks.classList.remove("is-open");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
      navLinks.classList.toggle("is-open", !isOpen);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  const form = document.querySelector("#support-form");
  const whatsappNumber = "919652289673";

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!form.reportValidity()) {
        return;
      }

      const formData = new FormData(form);
      const supportType = formData.get("supportType").toString();
      const openingMessage = supportType.startsWith("DevOps job support")
        ? "Hi DevOpsPing, I'm looking for 1-on-1 DevOps job support."
        : `Hi DevOpsPing, I need help with ${supportType.toLowerCase()}.`;
      const message = [
        openingMessage,
        "",
        `Name: ${formData.get("name").toString().trim()}`,
        `Country / time zone: ${formData.get("region").toString()}`,
        `Support needed: ${supportType}`,
        `Cloud / tools: ${formData.get("stack").toString().trim()}`,
        `Issue summary: ${formData.get("issue").toString().trim()}`
      ].join("\n");
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      const chatLink = document.createElement("a");
      chatLink.href = whatsappUrl;
      chatLink.target = "_blank";
      chatLink.rel = "noopener noreferrer";
      chatLink.setAttribute("aria-hidden", "true");
      chatLink.tabIndex = -1;
      chatLink.style.position = "fixed";
      chatLink.style.left = "-10000px";
      document.body.append(chatLink);
      chatLink.click();
      chatLink.remove();
    });
  }
})();
