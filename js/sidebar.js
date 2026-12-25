const header = document.querySelector("header");
const sidebar = document.querySelector("aside");
const footer = document.querySelector("footer");

function setSidebarHeight() {
    const headerHeight = header.offsetHeight;
    const footerTop = footer.getBoundingClientRect().top;
    const occupiedHeight = Math.max(
        0,
        window.innerHeight - footerTop
    );
    var availableHeight = window.innerHeight - headerHeight - occupiedHeight;
    if (availableHeight < 0) {
        availableHeight = 0;
    }

    sidebar.style.top = `${headerHeight}px`;
    sidebar.style.height = `${availableHeight}px`;
}

window.addEventListener("resize", setSidebarHeight);
window.addEventListener("load", setSidebarHeight)
window.addEventListener("scroll", setSidebarHeight)