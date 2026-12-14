const sidebar = document.querySelector("#sidebar");
const sidebarToggle = document.querySelector("#sidebarToggle");
const dropdownToggle = document.querySelector("#dropdownToggle");
const dropdownMenu = document.querySelector("#dropdownMenu");

function toggleSidebar() {
    sidebar.classList.toggle("hidden");
}

// Dropdown function
function toggleDropdown() {
    dropdownMenu.classList.toggle("hidden");
}