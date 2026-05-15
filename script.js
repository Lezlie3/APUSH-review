// INTRO CLICK HANDLER
document.addEventListener("click", () => {
    if (document.body.classList.contains("intro")) {
        document.body.classList.remove("intro");

        const grid = document.querySelector(".grid");
        grid.classList.remove("hidden");
    }
}, { once: true });





// DROPDOWN ANIMATION HANDLER
document.querySelectorAll(".topic-title").forEach(title => {
    title.addEventListener("click", e => {
        e.stopPropagation(); // prevents re-triggering intro

        const details = title.nextElementSibling;
        details.classList.toggle("open");
    });
});

const settingsBtn = document.getElementById("settings-btn");
const navBtn = document.getElementById("navigate-btn");
const settingsMenu = document.getElementById("settings-menu");
const navMenu = document.getElementById("nav-menu");

settingsBtn.addEventListener("click", () => {
  settingsMenu.classList.toggle("show");
  navMenu.classList.remove("show");
});

navBtn.addEventListener("click", () => {
  navMenu.classList.toggle("show");
  settingsMenu.classList.remove("show");
});

document.addEventListener("click", e => {
  if (!e.target.closest(".menu-wrapper")) {
    settingsMenu.classList.remove("show");
    navMenu.classList.remove("show");
  }
});

const expandAllBtn = document.getElementById("expand-all");
const multiToggle = document.getElementById("toggle-multi");

/* HELPERS */
function getAllTopics() {
  return Array.from(document.querySelectorAll(".topic-details"));
}

function areAllExpanded() {
  return getAllTopics().every(t => t.classList.contains("open"));
}

function areAllCollapsed() {
  return getAllTopics().every(t => !t.classList.contains("open"));
}

function updateExpandButtonLabel() {
  if (areAllExpanded()) {
    expandAllBtn.textContent = "Compress All";
  } else {
    expandAllBtn.textContent = "Expand All";
  }
}

/* EXPAND / COMPRESS BUTTON CLICK */
expandAllBtn.addEventListener("click", () => {
  const topics = getAllTopics();

  // Always allow multiple opens when using Expand All
  multiToggle.checked = true;
  allowMultipleOpen = true;

  if (!areAllExpanded()) {
    topics.forEach(t => t.classList.add("open"));
  } else {
    topics.forEach(t => t.classList.remove("open"));
  }

  updateExpandButtonLabel();
});

/* WATCH FOR MANUAL USER INTERACTION */
document.querySelectorAll(".topic-title").forEach(title => {
  title.addEventListener("click", () => {
    // Allow animation/state to settle first
    setTimeout(updateExpandButtonLabel, 50);
  });
});