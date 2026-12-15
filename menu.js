document.addEventListener("DOMContentLoaded", function () {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    // ۱. ساخت استایل اختصاصی و ملایم برای منوی بالا و فوتر پایین
    const style = document.createElement("style");
    style.innerHTML = `
        #main-menu nav {
            background: linear-gradient(180deg, #eef4ff 0%, #f8fafc 100%) !important;
            border-bottom: 2px solid #cbd5e1 !important;
            box-shadow: 0 4px 15px -5px rgba(30, 58, 138, 0.08);
        }
        #main-footer footer {
            background: linear-gradient(180deg, #f1f5f9 0%, #e2e8f0 100%) !important;
            border-top: 2px solid #cbd5e1 !important;
            color: #334155 !important;
            font-weight: 500;
            padding: 28px 20px !important;
        }
    `;
    document.head.appendChild(style);

    // ۲. بارگذاری منوی بالای صفحه
    const headerPlaceholder = document.getElementById("main-menu");
    if (headerPlaceholder) {
        const menuItems = [
            { title: "صفحه ی اصلی", url: "index.html" },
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
    }

    // ۳. بارگذاری فوتر پایین صفحه
    const footerPlaceholder = document.getElementById("main-footer");
    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = `
            <footer>
                <div style="max-width: 900px; margin: 0 auto;">
                    <p style="margin-bottom: 6px; font-weight: 700; color: #1e3a8a;">گروه نرم‌افزاری هیراد سافت (HiradSoft)</p>
                    <p style="font-size: 13px;">تمامی حقوق مادی و معنوی این نرم‌افزار محفوظ است | پشتیبانی و دریافت دمو: 09124205641</p>
                </div>
            </footer>
        `;
    }
});
