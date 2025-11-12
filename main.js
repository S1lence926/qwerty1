// Задание 1: Информация о пользователе
function showUserInfo() {
    const infoDiv = document.getElementById('userInfo');
    
    const userInfo = `
        <h3>Информация о вашей системе:</h3>
        <ul>
            <li><strong>Браузер:</strong> ${navigator.userAgent.split(') ')[0].split('(')[1]}</li>
            <li><strong>Язык:</strong> ${navigator.language}</li>
            <li><strong>Платформа:</strong> ${navigator.platform}</li>
            <li><strong>Онлайн:</strong> ${navigator.onLine ? 'Да' : 'Нет'}</li>
            <li><strong>Размер экрана:</strong> ${screen.width} x ${screen.height}</li>
            <li><strong>Доступный размер:</strong> ${screen.availWidth} x ${screen.availHeight}</li>
            <li><strong>Размер окна:</strong> ${window.innerWidth} x ${window.innerHeight}</li>
            <li><strong>URL:</strong> ${location.href}</li>
        </ul>
    `;
    
    infoDiv.innerHTML = userInfo;
}

// Задание 2: Проверка интернета
function updateConnectionStatus() {
    const statusDiv = document.getElementById('connectionStatus');
    if (navigator.onLine) {
        statusDiv.innerHTML = '<span class="online">✅ Статус: Онлайн</span>';
        statusDiv.style.color = 'green';
    } else {
        statusDiv.innerHTML = '<span class="offline">❌ Статус: Офлайн</span>';
        statusDiv.style.color = 'red';
    }
}

function checkConnection() {
    updateConnectionStatus();
}

// Слушаем события изменения соединения
window.addEventListener('online', updateConnectionStatus);
window.addEventListener('offline', updateConnectionStatus);

// Инициализация при загрузке
updateConnectionStatus();

// Задание 3: Таймер с перезагрузкой
let timerInterval;
let timeLeft = 10;

function startTimer() {
    stopTimer(); // Останавливаем предыдущий таймер
    timeLeft = 10;
    updateTimerDisplay();
    
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            alert("Время вышло! Страница перезагружается...");
            location.reload();
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function updateTimerDisplay() {
    document.getElementById('timer').textContent = timeLeft;
}

// Задание 4: Мини-навигация
function goBack() {
    if (history.length > 1) {
        history.back();
    } else {
        alert("Нельзя вернуться назад - это первая страница в истории");
    }
}

function goForward() {
    history.forward();
}

function reloadPage() {
    location.reload();
}

function goToGoogle() {
    location.href = "https://google.com";
}

// Дополнительно: Приветственное сообщение
window.onload = function() {
    const userName = prompt("Добро пожаловать! Как вас зовут?", "Гость");
    if (userName) {
        alert(`Привет, ${userName}! Изучаем BOM вместе!`);
    }
};