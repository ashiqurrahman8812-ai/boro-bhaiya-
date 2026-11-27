"use strict";

const translations = {
  bn: {
    pageTitle: "বিজ্ঞান বিভাগ | বাংলাদেশ নৌবাহিনী স্কুল ও কলেজ",
    pageDescription: "বাংলাদেশ নৌবাহিনী স্কুল ও কলেজের জীববিজ্ঞান ও রসায়ন বিভাগের পরিচিতি, শিক্ষকবৃন্দ ও শিক্ষাসম্পদ।",
    navigationLabel: "প্রধান নেভিগেশন",
    factsLabel: "বিভাগের মূল বিষয়",
    filtersLabel: "বিষয় অনুযায়ী শিক্ষক",
    menuOpen: "মেনু বন্ধ করুন",
    menuClosed: "মেনু খুলুন",
    searchEmpty: "কোনো শিক্ষক পাওয়া যায়নি। বানান বা বিভাগ বদলে আবার খুঁজুন।",
    teacherName: "শিক্ষকের নাম সংযোজন করুন",
    teacherRole: "শিক্ষক",
    teacherSubjectScience: "বিজ্ঞান বিভাগ",
    teacherSubjectBiology: "জীববিজ্ঞান",
    teacherSubjectChemistry: "রসায়ন",
    teacherPlaceholder: "যাচাইকৃত পরিচিতি যোগ হলে এখানে দেখানো হবে",
    teacherAlt: "শিক্ষকের নমুনা ছবি"
  },
  en: {
    pageTitle: "Science Departments | Bangladesh Navy School and College",
    pageDescription: "Discover the Biology and Chemistry departments, teachers, and learning resources at Bangladesh Navy School and College.",
    navigationLabel: "Main navigation",
    factsLabel: "Department highlights",
    filtersLabel: "Filter teachers by subject",
    menuOpen: "Close menu",
    menuClosed: "Open menu",
    searchEmpty: "No teachers found. Try another name or department.",
    teacherName: "Add teacher name",
    teacherRole: "Teacher",
    teacherSubjectScience: "Science Department",
    teacherSubjectBiology: "Biology",
    teacherSubjectChemistry: "Chemistry",
    teacherPlaceholder: "A verified profile will appear here when added",
    teacherAlt: "Sample teacher portrait"
  }
};

// Add verified teacher details here. Keep portrait files inside the image folder.
const teachers = [
  { name: "Altaf Hossian", subject: "science", role: "", photo: "image/altaf-hossian-placeholder.svg" },
  { name: "", subject: "chemistry", role: "", photo: "image/teacher-placeholder.svg" }
];

let language = localStorage.getItem("science-site-language") === "en" ? "en" : "bn";
let selectedFilter = "all";

const teacherGrid = document.querySelector("#teacher-grid");
const searchInput = document.querySelector("#teacher-search");
const languageButton = document.querySelector("#language-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function renderTeachers() {
  const query = searchInput.value.trim().toLocaleLowerCase(language === "bn" ? "bn-BD" : "en");
  const filtered = teachers.filter((teacher) => {
    const matchesSubject = selectedFilter === "all" || teacher.subject === selectedFilter;
    const searchableText = `${teacher.name} ${teacher.role}`.toLocaleLowerCase(language === "bn" ? "bn-BD" : "en");
    return matchesSubject && searchableText.includes(query);
  });

  if (!filtered.length) {
    teacherGrid.innerHTML = `<p class="empty-state">${translations[language].searchEmpty}</p>`;
    return;
  }

  teacherGrid.innerHTML = filtered.map((teacher) => {
    const subject = teacher.subject === "biology"
      ? translations[language].teacherSubjectBiology
      : teacher.subject === "chemistry"
        ? translations[language].teacherSubjectChemistry
        : translations[language].teacherSubjectScience;
    const name = teacher.name || translations[language].teacherName;
    const role = teacher.role || translations[language].teacherRole;
    const profileNote = teacher.name ? role : translations[language].teacherPlaceholder;
    const placeholderClass = teacher.name ? "" : "teacher-placeholder";

    return `<article class="teacher-card">
      <div class="teacher-photo">
        <img src="${escapeHTML(teacher.photo)}" alt="${translations[language].teacherAlt}">
        <span class="teacher-subject">${subject}</span>
      </div>
      <div class="teacher-info">
        <h3>${escapeHTML(name)}</h3>
        <p class="${placeholderClass}">${escapeHTML(profileNote)}</p>
      </div>
    </article>`;
  }).join("");
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  document.title = translations[language].pageTitle;
  document.querySelector("#page-description").content = translations[language].pageDescription;
  localStorage.setItem("science-site-language", language);

  document.querySelectorAll("[data-bn][data-en]").forEach((element) => {
    element.innerHTML = element.dataset[language];
  });
  document.querySelectorAll("[data-placeholder-bn][data-placeholder-en]").forEach((element) => {
    element.placeholder = element.dataset[language === "bn" ? "placeholderBn" : "placeholderEn"];
    element.setAttribute("aria-label", element.placeholder);
  });
  document.querySelectorAll("[data-alt-bn][data-alt-en]").forEach((element) => {
    element.alt = element.dataset[language === "bn" ? "altBn" : "altEn"];
  });

  languageButton.textContent = language === "bn" ? "English" : "বাংলা";
  languageButton.setAttribute("aria-label", language === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন");
  navigation.setAttribute("aria-label", translations[language].navigationLabel);
  document.querySelector("#quick-facts").setAttribute("aria-label", translations[language].factsLabel);
  document.querySelector("#teacher-filters").setAttribute("aria-label", translations[language].filtersLabel);
  menuToggle.setAttribute("aria-label", navigation.classList.contains("open")
    ? translations[language].menuOpen
    : translations[language].menuClosed);
  renderTeachers();
}

languageButton.addEventListener("click", () => {
  setLanguage(language === "bn" ? "en" : "bn");
});

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen
    ? translations[language].menuOpen
    : translations[language].menuClosed);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", translations[language].menuClosed);
  });
});

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    selectedFilter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((filterButton) => {
      const active = filterButton === button;
      filterButton.classList.toggle("active", active);
      filterButton.setAttribute("aria-pressed", String(active));
    });
    renderTeachers();
  });
});

searchInput.addEventListener("input", renderTeachers);
document.querySelector("#current-year").textContent = String(new Date().getFullYear());
document.querySelectorAll(".filter-button").forEach((button) => {
  button.setAttribute("aria-pressed", String(button.classList.contains("active")));
});

setLanguage(language);
