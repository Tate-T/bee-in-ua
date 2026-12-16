
document.addEventListener("DOMContentLoaded", () => {

    const languageButtons = document.querySelectorAll(".lang-btn");

    // Определяем текущий язык
    function getCurrentLanguage() {
        const htmlLang = document.documentElement.lang;

        if (htmlLang === "ru") {
            return "ru";
        }

        return window.location.pathname.includes("/ru/") ||
            window.location.pathname.endsWith("-ru.html")
            ? "ru"
            : "ua";
    }

    // Определяем базовую папку сайта
    function getBasePath() {
        let path = window.location.pathname;

        if (path.includes("/ru/")) {
            path = path.replace("/ru/", "/");
        }

        return path.substring(0, path.lastIndexOf("/") + 1);
    }

    // Получаем название текущей страницы
    function getCurrentPage() {
        let filename = window.location.pathname.split("/").pop();

        if (!filename) {
            return "index";
        }

        filename = filename.replace(".html", "");
        filename = filename.replace(/-ru$/, "");

        return filename || "index";
    }

    // Формируем адрес страницы
    function getLanguageUrl(language, page) {
        const basePath = getBasePath();

        if (language === "ru") {
            return basePath + "ru/" + page + "-ru.html";
        }

        return basePath + page + ".html";
    }

    // Переводим текст элементов
    function translateHeader() {
        const currentLanguage = getCurrentLanguage();

        document.querySelectorAll("[data-ua][data-ru]").forEach(element => {
            element.textContent = element.dataset[currentLanguage];
        });

        // Переводим атрибуты
        const burgerButton = document.querySelector(".burger-btn");

        if (burgerButton) {
            burgerButton.setAttribute(
                "aria-label",
                currentLanguage === "ru" ? "Открыть меню" : "Відкрити меню"
            );
        }

        const englishButton = document.querySelector('[data-lang="en"]');

        if (englishButton) {
            englishButton.title = currentLanguage === "ru"
                ? "Английская версия ещё не готова"
                : "Англійська версія ще не готова";
        }
    }

    // Подсвечиваем активный язык
    function updateActiveLanguage() {
        const currentLanguage = getCurrentLanguage();

        languageButtons.forEach(button => {
            const buttonLanguage = button.dataset.lang;

            button.classList.toggle(
                "active",
                buttonLanguage === currentLanguage
            );

            button.setAttribute(
                "aria-pressed",
                buttonLanguage === currentLanguage ? "true" : "false"
            );
        });
    }

    // Обновляем ссылки меню
    function updateNavigationLinks() {
        const currentLanguage = getCurrentLanguage();

        document.querySelectorAll("[data-page]").forEach(link => {
            const page = link.dataset.page;

            link.href = getLanguageUrl(currentLanguage, page);
        });
    }

    // Переключение языка
    languageButtons.forEach(button => {
        button.addEventListener("click", () => {

            const selectedLanguage = button.dataset.lang;

            if (selectedLanguage === "en") {
                return;
            }

            const currentLanguage = getCurrentLanguage();

            if (selectedLanguage === currentLanguage) {
                return;
            }

            const currentPage = getCurrentPage();

            window.location.href = getLanguageUrl(
                selectedLanguage,
                currentPage
            );
        });
    });

    // Запуск
    translateHeader();
    updateActiveLanguage();
    updateNavigationLinks();

});
