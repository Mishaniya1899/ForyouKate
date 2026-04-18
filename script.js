function createBalloons(num) {
    const container = document.getElementById('balloon-container');
    const colors = ['#ff6b6b', '#ffd93d', '#6bcbff', '#6bff9d', '#ff9ff3', '#ff8c00'];

    for (let i = 0; i < num; i++) {
        const balloon = document.createElement('div');
        balloon.className = 'balloon';
        
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.floor(Math.random() * 100);
        const delay = Math.random() * 7;
        const duration = 5 + Math.random() * 5;

        balloon.style.left = left + '%';
        balloon.style.backgroundColor = color;
        balloon.style.color = color;
        balloon.style.animationDelay = delay + 's';
        balloon.style.animationDuration = duration + 's';
        
        container.appendChild(balloon);
    }
}

// Запуск функций
window.onload = () => {
    createBalloons(25);
};

document.getElementById('startBtn').onclick = function() {
    alert('Возле твоего дома в 16:00');
};