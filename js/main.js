// ===== DOM =====
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("section[id]");
const htmlTag = document.documentElement;
const themeButton = document.querySelector("#theme-toggle-button");
const filterButtons = document.querySelectorAll(".portfolio-filter");
const portfolioItems = document.querySelectorAll(".portfolio-item");
const activeClasses = ["bg-linear-to-r", "from-primary", "to-secondary", "text-white"];
const inactiveClasses = ["bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300"];
const carousel = document.querySelector("#testimonials-carousel");
const testimonialCards = document.querySelectorAll(".testimonial-card");
const nextButton = document.querySelector("#next-testimonial");
const prevButton = document.querySelector("#prev-testimonial");
const indicators = document.querySelectorAll(".carousel-indicator");
let currentIndex = 0;
const settingsToggle = document.getElementById("settings-toggle");
const settingsSidebar = document.getElementById("settings-sidebar");
const closeSettingsBtn = document.getElementById("close-settings");
const fontOptions = document.querySelectorAll(".font-option");
const colorsGrid = document.getElementById("theme-colors-grid");
const resetSettingsBtn = document.getElementById("reset-settings");
const scrollToTopBtn = document.getElementById("scroll-to-top");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const navLinksMenu = document.querySelector(".nav-links");
const selectWrappers = document.querySelectorAll(".custom-select-wrapper");

// ===== Events =====
window.addEventListener("scroll", setActiveLink);

themeButton.addEventListener("click", toggleTheme);

for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    filterProjects(filterButtons[i]);
  });
}
nextButton.addEventListener("click", showNext);
prevButton.addEventListener("click", showPrev);

for (let i = 0; i < indicators.length; i++) {
  indicators[i].addEventListener("click", function () {
    currentIndex = i;
    updateCarousel();
  });
}

window.addEventListener("resize", function () {
  currentIndex = 0;
  updateCarousel();
});

settingsToggle.addEventListener("click", openSettingsSidebar);
closeSettingsBtn.addEventListener("click", closeSettingsSidebar);
resetSettingsBtn.addEventListener("click", resetThemeSettings);
scrollToTopBtn.addEventListener("click", scrollPageToTop);
window.addEventListener("scroll", toggleScrollToTopButton);
mobileMenuBtn.addEventListener("click", toggleMobileMenu);

for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", closeMobileMenu);
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeSettingsSidebar();
  }
});

for (var i = 0; i < fontOptions.length; i++) {
  fontOptions[i].addEventListener("click", function () {
    applyFont(this.dataset.font);
  });
}

colorsGrid.addEventListener("click", function (event) {
  var swatch = event.target.closest(".color-swatch");
  if (!swatch) return;
  applyThemeColor(swatch.dataset.primary, swatch.dataset.secondary, swatch.dataset.accent);
});

for (let i = 0; i < selectWrappers.length; i++) {
  const wrapper = selectWrappers[i];
  const select = wrapper.querySelector(".custom-select");
  const options = wrapper.querySelectorAll(".custom-option");

  select.addEventListener("click", function () {
    toggleSelect(wrapper);
  });

  select.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleSelect(wrapper);
    } else if (event.key === "Escape") {
      closeSelect(wrapper);
    }
  });

  for (let j = 0; j < options.length; j++) {
    options[j].addEventListener("click", function () {
      chooseOption(wrapper, options[j]);
    });
  }
}

document.addEventListener("click", function (event) {
  if (!event.target.closest(".custom-select-wrapper")) {
    closeAllSelects();
  }
});

// ===== Functions =====
function setActiveLink() {
  let currentId = "";

  for (let i = 0; i < sections.length; i++) {
    if (window.scrollY >= sections[i].offsetTop - 120) {
      currentId = sections[i].id;
    }
  }

  for (let i = 0; i < navLinks.length; i++) {
    navLinks[i].classList.remove("active");

    if (navLinks[i].getAttribute("href") === "#" + currentId) {
      navLinks[i].classList.add("active");
    }
  }
}

function toggleTheme() {
  htmlTag.classList.toggle("dark");

  if (htmlTag.classList.contains("dark")) {
    themeButton.setAttribute("aria-pressed", "true");
  } else {
    themeButton.setAttribute("aria-pressed", "false");
  }
}
function setButtonStyle(button, isActive) {
  const toRemove = isActive ? inactiveClasses : activeClasses;
  const toAdd = isActive ? activeClasses : inactiveClasses;

  for (let i = 0; i < toRemove.length; i++) {
    button.classList.remove(toRemove[i]);
  }
  for (let i = 0; i < toAdd.length; i++) {
    button.classList.add(toAdd[i]);
  }

  button.setAttribute("aria-pressed", isActive);
}

function filterProjects(clickedButton) {
  const filter = clickedButton.dataset.filter;

  for (let i = 0; i < filterButtons.length; i++) {
    setButtonStyle(filterButtons[i], false);
  }
  setButtonStyle(clickedButton, true);

  for (let i = 0; i < portfolioItems.length; i++) {
    const category = portfolioItems[i].dataset.category;

    if (filter === "all" || filter === category) {
      portfolioItems[i].classList.remove("hidden");
    } else {
      portfolioItems[i].classList.add("hidden");
    }
  }
}
function getCardsPerView() {
  if (window.innerWidth >= 1024) {
    return 3;
  } else if (window.innerWidth >= 640) {
    return 2;
  } else {
    return 1;
  }
}

function getLastIndex() {
  return testimonialCards.length - getCardsPerView();
}

function showNext() {
  if (currentIndex >= getLastIndex()) {
    currentIndex = 0;
  } else {
    currentIndex++;
  }
  updateCarousel();
}

function showPrev() {
  if (currentIndex <= 0) {
    currentIndex = getLastIndex();
  } else {
    currentIndex--;
  }
  updateCarousel();
}

function updateCarousel() {
  const step = 100 / getCardsPerView();
  carousel.style.transform = "translateX(" + currentIndex * step + "%)";

  for (let i = 0; i < indicators.length; i++) {
    if (i === currentIndex) {
      indicators[i].classList.remove("bg-slate-400", "dark:bg-slate-600");
      indicators[i].classList.add("bg-accent");
      indicators[i].setAttribute("aria-selected", "true");
    } else {
      indicators[i].classList.remove("bg-accent");
      indicators[i].classList.add("bg-slate-400", "dark:bg-slate-600");
      indicators[i].setAttribute("aria-selected", "false");
    }
  }
}

var colorPalettes = [
  { name: "الافتراضي", primary: "#6366f1", secondary: "#8b5cf6", accent: "#ec4899" },
  { name: "بنفسجي", primary: "#7c3aed", secondary: "#a855f7", accent: "#ec4899" },
  { name: "أزرق", primary: "#2563eb", secondary: "#38bdf8", accent: "#06b6d4" },
  { name: "أخضر", primary: "#059669", secondary: "#10b981", accent: "#14b8a6" },
  { name: "أحمر", primary: "#e11d48", secondary: "#f43f5e", accent: "#fb923c" },
  { name: "برتقالي", primary: "#d97706", secondary: "#f59e0b", accent: "#facc15" },
  { name: "تركواز", primary: "#0d9488", secondary: "#14b8a6", accent: "#22d3ee" },
  { name: "رمادي", primary: "#334155", secondary: "#475569", accent: "#64748b" },
];

function openSettingsSidebar() {
  settingsSidebar.classList.remove("translate-x-full");
  settingsSidebar.setAttribute("aria-hidden", "false");
  settingsToggle.setAttribute("aria-expanded", "true");
}

function closeSettingsSidebar() {
  settingsSidebar.classList.add("translate-x-full");
  settingsSidebar.setAttribute("aria-hidden", "true");
  settingsToggle.setAttribute("aria-expanded", "false");
}
function applyFont(fontName) {
  document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
  document.body.classList.add("font-" + fontName);

  for (var i = 0; i < fontOptions.length; i++) {
    var option = fontOptions[i];
    if (option.dataset.font === fontName) {
      option.classList.add("active", "border-primary", "bg-primary/10");
      option.classList.remove("border-slate-200", "dark:border-slate-700");
      option.setAttribute("aria-checked", "true");
    } else {
      option.classList.remove("active", "border-primary", "bg-primary/10");
      option.classList.add("border-slate-200", "dark:border-slate-700");
      option.setAttribute("aria-checked", "false");
    }
  }
}

function applyThemeColor(primary, secondary, accent) {
  document.documentElement.style.setProperty("--color-primary", primary);
  document.documentElement.style.setProperty("--color-secondary", secondary);
  document.documentElement.style.setProperty("--color-accent", accent);
  markActiveSwatch(primary);
}

function markActiveSwatch(primary) {
  for (var i = 0; i < colorsGrid.children.length; i++) {
    var swatch = colorsGrid.children[i];
    var icon = swatch.querySelector("i");
    if (swatch.dataset.primary === primary) {
      swatch.classList.add("border-white");
      swatch.classList.remove("border-slate-200", "dark:border-slate-700");
      icon.classList.remove("hidden");
    } else {
      swatch.classList.remove("border-white");
      swatch.classList.add("border-slate-200", "dark:border-slate-700");
      icon.classList.add("hidden");
    }
  }
}

function buildColorPalette() {
  for (var i = 0; i < colorPalettes.length; i++) {
    var palette = colorPalettes[i];
    var button = document.createElement("button");
    button.type = "button";
    button.className =
      "color-swatch h-12 w-12 rounded-full border-2 border-slate-200 dark:border-slate-700 flex items-center justify-center transition-all";
    button.style.background = "linear-gradient(135deg, " + palette.primary + ", " + palette.accent + ")";
    button.dataset.primary = palette.primary;
    button.dataset.secondary = palette.secondary;
    button.dataset.accent = palette.accent;
    button.setAttribute("aria-label", palette.name);
    button.title = palette.name;

    var checkIcon = document.createElement("i");
    checkIcon.className = "fa-solid fa-check text-white text-sm hidden";
    button.appendChild(checkIcon);

    colorsGrid.appendChild(button);
  }
}

function resetThemeSettings() {
  applyThemeColor("#6366f1", "#8b5cf6", "#ec4899");
  applyFont("tajawal");
}

function initThemeSettings() {
  buildColorPalette();
  applyFont("tajawal");
  markActiveSwatch("#6366f1");
}

function toggleMobileMenu() {
  navLinksMenu.classList.toggle("active");

  if (navLinksMenu.classList.contains("active")) {
    mobileMenuBtn.setAttribute("aria-expanded", "true");
  } else {
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  }
}

function closeMobileMenu() {
  navLinksMenu.classList.remove("active");
  mobileMenuBtn.setAttribute("aria-expanded", "false");
}

function toggleScrollToTopButton() {
  if (window.scrollY > 400) {
    scrollToTopBtn.classList.remove("opacity-0", "invisible");
    scrollToTopBtn.classList.add("opacity-100", "visible");
  } else {
    scrollToTopBtn.classList.remove("opacity-100", "visible");
    scrollToTopBtn.classList.add("opacity-0", "invisible");
  }
}

function scrollPageToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleSelect(wrapper) {
  const optionsBox = wrapper.querySelector(".custom-options");

  if (optionsBox.classList.contains("hidden")) {
    openSelect(wrapper);
  } else {
    closeSelect(wrapper);
  }
}

function openSelect(wrapper) {
  closeAllSelects();

  const select = wrapper.querySelector(".custom-select");
  const optionsBox = wrapper.querySelector(".custom-options");
  const arrow = select.querySelector("i");

  optionsBox.classList.remove("hidden");
  select.setAttribute("aria-expanded", "true");
  arrow.classList.add("rotate-180");
}

function closeSelect(wrapper) {
  const select = wrapper.querySelector(".custom-select");
  const optionsBox = wrapper.querySelector(".custom-options");
  const arrow = select.querySelector("i");

  optionsBox.classList.add("hidden");
  select.setAttribute("aria-expanded", "false");
  arrow.classList.remove("rotate-180");
}

function closeAllSelects() {
  for (let i = 0; i < selectWrappers.length; i++) {
    closeSelect(selectWrappers[i]);
  }
}
function chooseOption(wrapper, option) {
  const select = wrapper.querySelector(".custom-select");
  const selectedText = select.querySelector(".selected-text");
  const options = wrapper.querySelectorAll(".custom-option");

  selectedText.textContent = option.dataset.value;
  selectedText.classList.remove("text-slate-500", "dark:text-slate-400");
  selectedText.classList.add("text-slate-800", "dark:text-white");

  select.dataset.value = option.dataset.value;

  for (let i = 0; i < options.length; i++) {
    options[i].classList.remove("bg-primary/20", "bg-secondary/20");
    options[i].setAttribute("aria-selected", "false");
  }

  if (option.className.indexOf("hover:bg-secondary/20") > -1) {
    option.classList.add("bg-secondary/20");
  } else {
    option.classList.add("bg-primary/20");
  }

  option.setAttribute("aria-selected", "true");

  closeSelect(wrapper);
}

//!___________________________________
setActiveLink();
initThemeSettings();
