

document.addEventListener("DOMContentLoaded", async function () {
    const currentPath = window.location.pathname;
    const currentPage = currentPath.split("/").pop() || "index.html";

    // ۱. مقالات قبلی سایت
    const staticArticles = [
        {
            title: "راهنمای انتخاب بهترین نرم‌افزار مدیریت کلینیک کاردرمانی و گفتاردرمانی",
            summary: "بررسی مهم‌ترین معیارهای انتخاب نرم‌افزار مراکز توانبخشی، مقایسه سیستم‌های آنلاین و آفلاین و نوبت‌دهی هوشمند.",
            url: "/blog.html",
            image: "/i3.jpg",
            category: "راهنمای مدیریت"
        },
        {
            title: "روش هوشمند محاسبه سهم درمانگران و صدور فاکتور بیمه در کلینیک",
            summary: "نحوه محاسبه خودکار پورسانت درمانگران، مدیریت بدهکاران و صدور فوری گواهی درمان برای بیمه‌های تکمیلی.",
            url: "/article-accounting.html",
            image: "/i2.jpg",
            category: "حسابداری و مالی"
        },
        {
            title: "مزایای پرونده الکترونیک کودکان در کلینیک‌های گفتاردرمانی و کاردرمانی",
            summary: "جایگزینی پرونده‌های کاغذی با سیستم دیجیتال، ثبت گزارش پیشرفت جلسات و دسترسی سریع درمانگران به سوابق.",
            url: "/article-records.html",
            image: "/i4.jpg",
            category: "پرونده الکترونیک"
        }
    ];

    // دریافت خودکار مقالات جدید ساخته‌شده در پنل ادمین
    let dynamicArticles = [];
    try {
        const res = await fetch("/posts.json");
        if (res.ok) {
            const posts = await res.json();
            dynamicArticles = posts.map(p => ({
                title: p.title,
                summary: p.description || "",
                url: p.url,
                image: p.image || "/i1.jpg",
                category: p.category || "مقالات تخصصی"
            }));
        }
    } catch (e) {}

    const articlesList = [...dynamicArticles, ...staticArticles];

    // ۲. استایل منو، فوتر و کارت‌های مقالات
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
        .articles-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 24px;
            margin-top: 30px;
        }
        .article-card {
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 10px 25px -10px rgba(0,0,0,0.06);
            transition: 0.25s;
            display: flex;
            flex-direction: column;
        }
        .article-card:hover {
            transform: translateY(-5px);
            border-color: #93c5fd;
        }
        .article-card img {
            width: 100%;
            height: 190px;
            object-fit: cover;
        }
        .article-card-body {
            padding: 22px;
            display: flex;
            flex-direction: column;
            flex-grow: 1;
        }
        .article-card-tag {
            align-self: flex-start;
            background: #eff6ff;
            color: #2563eb;
            font-size: 12px;
            font-weight: 700;
            padding: 3px 10px;
            border-radius: 6px;
            margin-bottom: 10px;
        }
        .article-card h3 {
            font-size: 17px;
            font-weight: 800;
            color: #1e3a8a;
            margin-bottom: 10px;
            line-height: 1.5;
        }
        .article-card p {
            font-size: 14px;
            color: #475569;
            margin-bottom: 18px;
            flex-grow: 1;
        }
        .article-card a {
            display: inline-block;
            text-align: center;
            background: #2563eb;
            color: #fff;
            padding: 10px 16px;
            border-radius: 8px;
            text-decoration: none;
            font-size: 14px;
            font-weight: 700;
        }
        .article-card a:hover { background: #1e3a8a; }
    `;
    document.head.appendChild(style);

    // ۳. بارگذاری منوی بالای صفحه
    const headerPlaceholder = document.getElementById("main-menu");
    if (headerPlaceholder) {
        const menuItems = [
            { title: "صفحه اصلی", url: "/index.html" },
            { title: "امکانات", url: "/features.html" },
            { title: "سوالات متداول", url: "/faq.html" },
            { title: "راهنما و مقالات", url: "/articles.html" },
             { title: " محاسبه‌گر حق الزحمه درمانگرآنلاین", url: "/calculator.html" },
                    { title: "صدور گواهی بیمه آنلاین", url: "/certificate.html" },

            { title: "تماس با ما", url: "/contact.html" }
        ];

        const isArticlePage = articlesList.some(a => a.url === currentPath || a.url === "/" + currentPage);

        let linksHTML = "";
        menuItems.forEach(item => {
            const isActive = (currentPath === item.url || "/" + currentPage === item.url || (item.url === "/articles.html" && isArticlePage)) ? 'class="active"' : '';
            linksHTML += `<a href="${item.url}" ${isActive}>${item.title}</a>\n`;
        });

        headerPlaceholder.innerHTML = `
            <nav>
                <div class="brand">هیراد سافت <span>HiradSoft</span></div>
                <div class="nav-links">
                    ${linksHTML}
                </div>
                <a href="/contact.html" class="nav-btn">دریافت نسخه دمو</a>
            </nav>
        `;
    }

    // ۴. پر کردن خودکار صفحه فهرست مقالات (articles.html)
    const articlesContainer = document.getElementById("articles-list-container");
    if (articlesContainer) {
        let cardsHTML = '<div class="articles-grid">';
        articlesList.forEach(article => {
            cardsHTML += `
                <div class="article-card">
                    <img src="${article.image}" alt="${article.title}">
                    <div class="article-card-body">
                        <span class="article-card-tag">${article.category}</span>
                        <h3>${article.title}</h3>
                        <p>${article.summary}</p>
                        <a href="${article.url}">مطالعه کامل مقاله</a>
                    </div>
                </div>
            `;
        });
        cardsHTML += '</div>';
        articlesContainer.innerHTML = cardsHTML;
    }

    // ۵. پر کردن خودکار باکس "سایر مقالات" در انتهای هر مقاله
    const relatedContainer = document.getElementById("related-articles");
    if (relatedContainer) {
        const otherArticles = articlesList.filter(a => a.url !== currentPath && a.url !== "/" + currentPage);
        if (otherArticles.length > 0) {
            let relatedHTML = `
                <div style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 20px 24px; border-radius: 14px; margin-top: 30px;">
                    <p style="margin-bottom: 10px; font-weight: 800; color: #1e3a8a; font-size: 16px;">مطالعه سایر مقالات تخصصی هیراد سافت:</p>
            `;
            otherArticles.forEach(art => {
                relatedHTML += `<a href="${art.url}" style="display: block; color: #2563eb; font-weight: 700; text-decoration: none; font-size: 14px; margin-bottom: 8px;">← ${art.title}</a>`;
            });
            relatedHTML += '</div>';
            relatedContainer.innerHTML = relatedHTML;
        }
    }

    // ۶. بارگذاری فوتر پایین صفحه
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
        const floatStyle = document.createElement("style");
    floatStyle.innerHTML = `
        .hs-float-wrap { position: fixed; bottom: 22px; left: 22px; z-index: 9999; font-family: 'Vazirmatn', Tahoma, sans-serif; direction: rtl; }
        .hs-float-btn { background: linear-gradient(135deg, #b91c1c, #ef4444); color: #fff; border: none; padding: 12px 20px; border-radius: 50px; font-family: inherit; font-size: 14px; font-weight: 800; cursor: pointer; box-shadow: 0 8px 25px rgba(239, 68, 68, 0.38); display: flex; align-items: center; gap: 8px; transition: 0.2s; }
        .hs-float-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(239, 68, 68, 0.5); }
        .hs-float-menu { display: none; flex-direction: column; gap: 8px; background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 12px; margin-bottom: 12px; box-shadow: 0 12px 30px rgba(0,0,0,0.12); min-width: 215px; }
        .hs-float-menu.open { display: flex; }
        .hs-float-item { display: flex; align-items: center; justify-content: space-between; text-decoration: none; color: #0f172a; font-size: 13px; font-weight: 700; padding: 9px 12px; border-radius: 10px; background: #f8fafc; transition: 0.2s; }
        .hs-float-item:hover { background: #eff6ff; color: #2563eb; }
        .hs-badge-bale { background: #00b894; color: #fff; padding: 2px 7px; border-radius: 6px; font-size: 11px; }
        .hs-badge-wa { background: #25d366; color: #fff; padding: 2px 7px; border-radius: 6px; font-size: 11px; }
        .hs-badge-tel { background: #2563eb; color: #fff; padding: 2px 7px; border-radius: 6px; font-size: 11px; }
        @media print { .hs-float-wrap { display: none !important; } }
    `;
    document.head.appendChild(floatStyle);

    const floatWrap = document.createElement("div");
    floatWrap.className = "hs-float-wrap";
    floatWrap.innerHTML = `
        <div class="hs-float-menu" id="hsFloatMenu">
         <a href="https://ble.ir" target="_blank" rel="noopener" class="hs-float-item">

                <span>پیام در پیام‌رسان بله</span>
                 <span class="hs-badge-bale">@Hiradsoft</span>
            </a>
            <a href="https://wa.me" target="_blank" rel="noopener" class="hs-float-item">
                <span>گفتگو در واتساپ</span>
                <span class="hs-badge-wa">واتساپ</span>
            </a>
            <a href="tel:09124205641" class="hs-float-item">
                <span>تماس تلفنی مستقیم</span>
                <span class="hs-badge-tel">۰۹۱۲۴۲۰۵۶۴۱</span>
            </a>
        </div>
        <button type="button" class="hs-float-btn" id="hsFloatToggle">
            <span>💬 مشاوره و دریافت دمو</span>
        </button>
    `;
    document.body.appendChild(floatWrap);

    document.getElementById("hsFloatToggle").addEventListener("click", function() {
        document.getElementById("hsFloatMenu").classList.toggle("open");

            // ۸. کد آمارگیر اختصاصی گوگل آنالیتیکس (با حذف خودکار بازدیدهای مدیر)
    if (window.location.search.includes("admin=1")) {
        localStorage.setItem("hs_is_admin", "true");
        alert("حالت مدیر فعال شد: از این پس بازدیدهای این مرورگر در آمار گوگل ثبت نمی‌شود.");
    }

    if (localStorage.getItem("hs_is_admin") !== "true") {
        const gaScript = document.createElement("script");
        gaScript.async = true;
        gaScript.src = "https://www.googletagmanager.com" + "/gtag/js?id=G-EDMZ0JR4W6";
        document.head.appendChild(gaScript);

        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-EDMZ0JR4W6');
    }

});
 });
