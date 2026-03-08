const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const startBtn = document.getElementById('startBtn');

// Настройки канваса
canvas.width = 500;
canvas.height = 300;

// Для мобильных устройств подстраиваем ширину
if (window.innerWidth < 550) {
    canvas.width = window.innerWidth - 60; // отступы
}

let score = 0;
let gameRunning = false;
let items = [];
let basket = { x: canvas.width / 2, y: canvas.height - 30, width: 60, height: 20 };
let animationId;

// Цветы и сердечки
const emojis = ['🌸', '🌷', '🌹', '🌻', '💖'];

class Item {
    constructor() {
        this.x = Math.random() * (canvas.width - 30);
        this.y = -30;
        this.speed = Math.random() * 2 + 1; // Скорость падения
        this.size = Math.random() * 10 + 20; // Размер
        this.emoji = emojis[Math.floor(Math.random() * emojis.length)];
    }

    update() {
        this.y += this.speed;
    }

    draw() {
        ctx.font = `${this.size}px Arial`;
        ctx.fillText(this.emoji, this.x, this.y);
    }
}

function drawBasket() {
    ctx.fillStyle = '#8d6e63'; // Коричневая корзинка
    ctx.fillRect(basket.x - basket.width / 2, basket.y, basket.width, basket.height);
    ctx.fillStyle = '#5d4037';
    ctx.font = "20px Arial";
    ctx.fillText("🧺", basket.x - 15, basket.y + 20);
}

function updateGame() {
    if (!gameRunning) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Спавн новых цветов (шанс 2% каждый кадр)
    if (Math.random() < 0.03) {
        items.push(new Item());
    }

    // Обновление и отрисовка предметов
    for (let i = 0; i < items.length; i++) {
        items[i].update();
        items[i].draw();

        // Проверка столкновения с корзинкой
        if (
            items[i].y > basket.y &&
            items[i].y < basket.y + basket.height &&
            items[i].x > basket.x - basket.width / 2 &&
            items[i].x < basket.x + basket.width / 2
        ) {
            // Поймали!
            score++;
            scoreElement.innerText = score;
            items.splice(i, 1);
            i--;
            createConfetti(basket.x, basket.y);
        } 
        // Улетел за экран
        else if (items[i].y > canvas.height) {
            items.splice(i, 1);
            i--;
        }
    }

    drawBasket();
    animationId = requestAnimationFrame(updateGame);
}

// Управление мышкой и тачем
function moveBasket(clientX) {
    const rect = canvas.getBoundingClientRect();
    let relativeX = clientX - rect.left;
    
    if (relativeX > 0 && relativeX < canvas.width) {
        basket.x = relativeX;
    }
}

canvas.addEventListener('mousemove', (e) => {
    if (gameRunning) moveBasket(e.clientX);
});

canvas.addEventListener('touchmove', (e) => {
    if (gameRunning) {
        e.preventDefault(); // Блокируем скролл
        moveBasket(e.touches[0].clientX);
    }
}, { passive: false });

// Простой эффект конфетти при поимке
function createConfetti(x, y) {
    ctx.fillStyle = `hsl(${Math.random() * 360}, 100%, 50%)`;
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
}

function startGame() {
    if (gameRunning) return;
    gameRunning = true;
    score = 0;
    scoreElement.innerText = score;
    items = [];
    startBtn.style.display = 'none'; // Скрываем кнопку
    updateGame();
}

// Анимация сердечек при загрузке
window.onload = () => {
    // Можно добавить звуки или другие эффекты
    console.log("Сайт готов для мамы!");
};