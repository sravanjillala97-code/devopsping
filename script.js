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

  const floatingWhatsapp = document.querySelector(".floating-whatsapp");
  const heroVisual = document.querySelector(".hero-visual");
  const requestForm = document.querySelector(".request-form");
  const footerBottom = document.querySelector(".footer-bottom");
  const floatingOverlapTargets = [heroVisual, requestForm].filter(Boolean);
  const mobileViewport = window.matchMedia("(max-width: 760px)");

  if (floatingWhatsapp && floatingOverlapTargets.length) {
    let updateScheduled = false;
    const updateFloatingWhatsapp = () => {
      if (updateScheduled) {
        return;
      }

      updateScheduled = true;
      window.requestAnimationFrame(() => {
        updateScheduled = false;
        const buttonBounds = floatingWhatsapp.getBoundingClientRect();
        const overlaps = (target) => {
          const targetBounds = target.getBoundingClientRect();
          return buttonBounds.left < targetBounds.right
            && buttonBounds.right > targetBounds.left
            && buttonBounds.top < targetBounds.bottom
            && buttonBounds.bottom > targetBounds.top;
        };
        const overlapsContent = (footerBottom && overlaps(footerBottom))
          || (mobileViewport.matches && floatingOverlapTargets.some(overlaps));
        floatingWhatsapp.classList.toggle("is-obscured", overlapsContent);
      });
    };

    window.addEventListener("scroll", updateFloatingWhatsapp, { passive: true });
    window.addEventListener("resize", updateFloatingWhatsapp);
    updateFloatingWhatsapp();
  }

  const form = document.querySelector("#support-form");
  const whatsappNumber = "919652289673";

  if (form) {
    const emailLink = form.querySelector("#email-support");
    const updateEmailLink = () => {
      if (!emailLink) {
        return;
      }

      const formData = new FormData(form);
      const fieldValue = (name) => {
        const value = formData.get(name);
        return value === null ? "" : value.toString().trim();
      };
      const supportType = fieldValue("supportType");
      const details = [
        ["Name", fieldValue("name")],
        ["Country / time zone", fieldValue("region")],
        ["Support needed", supportType],
        ["Cloud / tools", fieldValue("stack")],
        ["Issue summary", fieldValue("issue")]
      ]
        .filter(([, value]) => value)
        .map(([label, value]) => `${label}: ${value}`)
        .join("\n");
      const subject = supportType
        ? `DevOps support request: ${supportType}`
        : "DevOps support request";
      emailLink.href = `mailto:hello@devopsping.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(details)}`;
    };

    form.addEventListener("input", updateEmailLink);
    form.addEventListener("change", updateEmailLink);
    updateEmailLink();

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
