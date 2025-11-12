// 1. Логика для Списка пользователей
const userForm = document.getElementById('userForm');
const usersList = document.getElementById('usersList');

userForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Останавливаем стандартную отправку формы

    // Получаем значения из полей ввода
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');

    const name = nameInput.value;
    const email = emailInput.value;
    const phone = phoneInput.value;

    // Создаем новый элемент списка <li>
    const listItem = document.createElement('li');
    listItem.textContent = `Имя: ${name} | Email: ${email} | Телефон: ${phone}`;

    // Добавляем <li> в <ul>
    usersList.appendChild(listItem);

    // Очищаем инпуты после отправки
    nameInput.value = '';
    emailInput.value = '';
    phoneInput.value = '';
});

// 2. Логика для Галереи картинок
const galleryForm = document.getElementById('galleryForm');
const gallery = document.getElementById('gallery');

galleryForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Останавливаем стандартную отправку формы

    const artFileInput = document.getElementById('artFile');
    const artNameInput = document.getElementById('artName');
    const artYearInput = document.getElementById('artYear');

    const file = artFileInput.files[0]; // Получаем выбранный файл
    const artName = artNameInput.value;
    const artYear = artYearInput.value;

    if (!file) {
        alert('Пожалуйста, выберите файл картины.');
        return;
    }

    // Используем FileReader для чтения файла и получения URL данных
    const reader = new FileReader();

    reader.onload = function(e) {
        // Создаем контейнер для элемента галереи
        const artPiece = document.createElement('div');
        artPiece.classList.add('art-piece');

        // Создаем элемент изображения
        const img = document.createElement('img');
        img.src = e.target.result; // URL данных изображения
        img.alt = artName;

        // Создаем информацию о картине
        const info = document.createElement('p');
        info.innerHTML = `**${artName}**<br>(${artYear} г.)`;
        info.style.fontWeight = 'bold'; // Добавляем жирный шрифт

        // Добавляем элементы в контейнер
        artPiece.appendChild(img);
        artPiece.appendChild(info);

        // Добавляем контейнер в галерею
        gallery.appendChild(artPiece);

        // Очищаем инпуты формы после успешного добавления
        galleryForm.reset(); // Сбрасывает все поля формы
    };

    // Читаем файл как URL данных (Base64)
    reader.readAsDataURL(file);
});