
const headerTranslations = {
    ua: {
        home: "Головна",
        prices: "Ціни",
        sms: "SMS-команди",
        articles: "Статті",
        demo: "Демо",
        contacts: "Контакти",
        login: "Увійти",
        register: "Зареєструватися"
    },

    ru: {
        home: "Главная",
        prices: "Цены",
        sms: "SMS-команды",
        articles: "Статьи",
        demo: "Демо",
        contacts: "Контакты",
        login: "Войти",
        register: "Зарегистрироваться"
    }
};

const headerPages = {
    index: {
        ua: "index.html",
        ru: "index-ru.html"
    },
    price: {
        ua: "price.html",
        ru: "price-ru.html"
    },
    sms: {
        ua: "sms.html",
        ru: "sms-ru.html"
    },
    articles: {
        ua: "articles.html",
        ru: "articles-ru.html"
    },
    demo: {
        ua: "demo.html",
        ru: "demo-ru.html"
    },
    contacts: {
        ua: "contacts.html",
        ru: "contacts-ru.html"
    },
    cabinet: {
        ua: "cabinet.html",
        ru: "cabinet-ru.html"
    },
    register: {
        ua: "register.html",
        ru: "register-ru.html"
    }
};

// Определяем язык по атрибуту lang в HTML
function getHeaderLanguage() {
    const pageLanguage = document.documentElement.lang.toLowerCase();

    return pageLanguage.startsWith("ru") ? "ru" : "ua";
}

// Определяем, находится ли пользователь в папке ru
function isRussianDirectory() {
    return window.location.pathname.toLowerCase().includes("/ru/");
}

// Получаем название текущей страницы
function getCurrentPage() {
    const fileName = window.location.pathname.split("/").pop();

    for (const [page, paths] of Object.entries(headerPages)) {
        if (
            fileName === paths.ua ||
            fileName === paths.ru
        ) {
            return page;
        }
    }

    return "index";
}

// Формируем правильную ссылку на страницу
function getPageUrl(page, language) {
    const pageData = headerPages[page];

    if (!pageData) {
        return language === "ru"
            ? (isRussianDirectory() ? "./index-ru.html" : "./ru/index-ru.html")
            : (isRussianDirectory() ? "../index.html" : "./index.html");
    }

    const fileName = pageData[language];

    if (language === "ru") {
        return isRussianDirectory()
            ? `./${fileName}`
            : `./ru/${fileName}`;
    }

    return isRussianDirectory()
        ? `../${fileName}`
        : `./${fileName}`;
}

function initHeaderLanguage() {
    const header = document.querySelector(".main-header");

    if (!header) return;

    const language = getHeaderLanguage();
    const translations = headerTranslations[language];

    // Перевод текста хедера
    header.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (translations[key]) {
            element.textContent = translations[key];
        }
    });

    // Обновление ссылок меню
    header.querySelectorAll("[data-page]").forEach(element => {
        const page = element.dataset.page;

        element.href = getPageUrl(page, language);
    });

    // Путь к логотипу
    const logo = header.querySelector(".heder-logo");

    if (logo) {
        logo.src = isRussianDirectory()
            ? "../img/fon/logo-beehappy.svg"
            : "./img/fon/logo-beehappy.svg";
    }

    // Активная кнопка языка
    header.querySelectorAll(".lang-btn").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.lang === language
        );
    });

    // Переключение языка
    header.querySelectorAll(".lang-btn").forEach(button => {
        button.addEventListener("click", () => {
            const selectedLanguage = button.dataset.lang;

            if (selectedLanguage === "en") return;

            const currentPage = getCurrentPage();

            window.location.href = getPageUrl(
                currentPage,
                selectedLanguage
            );
        });
    });
}

// Ожидаем загрузки header.html через partial
const headerObserver = new MutationObserver(() => {
    const header = document.querySelector(".main-header");

    if (header && !header.dataset.languageInitialized) {
        header.dataset.languageInitialized = "true";
        initHeaderLanguage();
        headerObserver.disconnect();
    }
});

headerObserver.observe(document.documentElement, {
    childList: true,
    subtree: true
});

// Если хедер уже загружен
const existingHeader = document.querySelector(".main-header");

if (existingHeader) {
    existingHeader.dataset.languageInitialized = "true";
    initHeaderLanguage();
    headerObserver.disconnect();
}
