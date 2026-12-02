// 1. Приветствие в консоли (проверка, что JS работает)
console.log("Сайт ГУМРФ загружен! Привет, проверяющий!");

// 2. Подсветка текущего пункта меню
const currentPage = window.location.pathname.split("/").pop();
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
    }
});

// 3. СООБЩЕНИЕ ПРИ КЛИКЕ НА КНОПКУ "ПОДАТЬ ЗАЯВЛЕНИЕ" (ИСПРАВЛЕНО!)
const applyBtn = document.querySelector(".btn");
if (applyBtn) {
    applyBtn.addEventListener("click", function(event) {
        // ПОЯВЛЯЕТСЯ ВСПЛЫВАЮЩЕЕ ОКНО!
        alert("Спасибо! Вы будете перенаправлены на страницу подачи заявления.");
        
        // Сообщение в консоли тоже остаётся
        console.log("Переход на страницу подачи заявления");
        
        // ССЫЛКА БУДЕТ РАБОТАТЬ (не отменяем переход)
        // event.preventDefault() - НЕ используем, чтобы переход произошёл
    });
}

// 4. Предупреждение при отправке формы (если есть своя форма)
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        const name = document.getElementById("name").value;
        if (name.trim() === "") {
            alert("Пожалуйста, введите имя!");
            event.preventDefault(); // отменяем отправку
        } else {
            alert("Спасибо! Форма отправлена.");
        }
    });
}