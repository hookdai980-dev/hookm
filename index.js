
const menuToggle = document.querySelector(".menutoggle");
const navMenu = document.querySelector("#primaryNavigation");

if (menuToggle && navMenu) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    navMenu.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute(
      "aria-label",
      isExpanded ? "Open navigation menu" : "Close navigation menu",
    );
    navMenu.classList.toggle("is-open", !isExpanded);
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

//  contact js
const enquiryForm = document.querySelector("#enquiryForm");

if (enquiryForm) {
  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(enquiryForm);
    const subject = `Website enquiry — ${formData.get("business") || formData.get("name")}`;
    const body = [
      `Name: ${formData.get("name")}`,
      `Business: ${formData.get("business") || "Not provided"}`,
      `Email: ${formData.get("email")}`,
      `Phone: ${formData.get("phone") || "Not provided"}`,
      `Industry: ${formData.get("industry")}`,
      `Package: ${formData.get("package")}`,
      `Current social media: ${formData.get("social") || "Not provided"}`,
      "",
      "What help is needed:",
      formData.get("message"),
    ].join("\n");

    window.location.href = `mailto:hookdsocialmedia@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
