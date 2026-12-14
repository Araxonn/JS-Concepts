const sidebar = document.querySelector("#sidebar");
const sidebarToggle = document.querySelector("#sidebarToggle");
const dropdownToggle = document.querySelector("#dropdownToggle");
const dropdownMenu = document.querySelector("#dropdownMenu");

function closeDropdown() {
  dropdownMenu.classList.add("hidden");
  dropdownToggle.setAttribute("aria-expanded", "false");
  document.querySelector("#dropdownIcon").classList.remove("rotate-180");
}

sidebarToggle.addEventListener("click", () => {
  const isHidden = sidebar.classList.toggle("hidden");
  sidebarToggle.setAttribute("aria-expanded", String(!isHidden));
  sidebarToggle.setAttribute(
    "aria-label",
    isHidden ? "Show sidebar" : "Hide sidebar",
  );

  if (isHidden) {
    closeDropdown();
  }
});

dropdownToggle.addEventListener("click", () => {
  const isOpen = dropdownMenu.classList.toggle("hidden") === false;
  dropdownToggle.setAttribute("aria-expanded", String(isOpen));
  document
    .querySelector("#dropdownIcon")
    .classList.toggle("rotate-180", isOpen);
});

dropdownMenu.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    closeDropdown();
  }
});

document.addEventListener("click", (event) => {
  if (
    !dropdownToggle.contains(event.target) &&
    !dropdownMenu.contains(event.target)
  ) {
    closeDropdown();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeDropdown();
  }
});
