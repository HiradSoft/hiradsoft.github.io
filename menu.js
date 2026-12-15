document.addEventListener("DOMContentLoaded", function () {
    const headerPlaceholder = document.getElementById("main-menu");
    if (!headerPlaceholder) return;

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    const menuItems = [
        { title: "صفحه اصلی", url: "index.html" },
        { title: "امکانات", url: "features.html" },
        { title: "سوالات متداول", url: "faq.html" },
        { title: "راهنما و مقالات", url: "blog.html" },
        { title: "تماس با ما", url: "contact.html" }
    ];

    let linksHTML = "";
    menuItems.forEach(item => {
        const isActive = (currentPage === item.url) ? 'class="active"' : '';
        linksHTML += `<a href="${item.url}" ${isActive}>${item.title}</a>\n`;
    });

    headerPlaceholder.innerHTML = `
        <nav>
            <div class="brand">هیراد سافت <span>HiradSoft</span></div>
            <div class="nav-links">
                ${linksHTML}
            </div>
            <a href="contact.html" class="nav-btn">دریافت نسخه دمو</a>
        </nav>
    `;
});
