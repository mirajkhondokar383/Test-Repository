const header = document.querySelector("header");
const sidebar = document.querySelector("aside");

function setSidebarHeight() {
    const headerHeight = header.offsetHeight;
    const availableHeight = window.innerHeight - headerHeight;

    sidebar.style.top = `${headerHeight}px`;
    sidebar.style.height = `${availableHeight}px`;
}

//window.addEventListener("resize", setSidebarHeight);
//window.addEventListener("load", setSidebarHeight)