const sidebar = document.querySelector("#sidebar");
const sidebarToggle = document.querySelector("#sidebarToggle");
const dropdownToggle = document.querySelector("#dropdownToggle");
const dropdownMenu = document.querySelector("#dropdownMenu");

sidebarToggle.addEventListener('click' , ()=>{
    sidebar.classList.toggle('hidden')
})

dropdownToggle.addEventListener('click' , ()=>{
    dropdownMenu.classList.toggle('hidden')
})