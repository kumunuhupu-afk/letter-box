// Функция создания летящих сердечек
function createHeart(x, y) {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.innerHTML = ['❤️', '💖', '💗', '💓', '🌸', '✨', '💕', '💘'][Math.floor(Math.random() * 7)];
  
  if (x && y) {
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.position = 'fixed';
  } else {
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.bottom = '0px';
    heart.style.position = 'fixed';
  }
  
  const size = Math.random() * 20 + 22;
  heart.style.fontSize = size + 'px';
  heart.style.opacity = Math.random() * 0.6 + 0.4;
  const duration = Math.random() * 2 + 2.5;
  heart.style.animation = `flyUp ${duration}s linear forwards`;
  
  document.body.appendChild(heart);
  
  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

// Клик по странице — сердечки из точки клика
document.body.addEventListener('click', function(e) {
  for (let i = 0; i < 3; i++) {
    setTimeout(() => {
      createHeart(e.clientX, e.clientY);
    }, i * 60);
  }
});

// Дождь из сердечек
function rainHearts(amount = 40) {
  for (let i = 0; i < amount; i++) {
    setTimeout(() => {
      createHeart(Math.random() * window.innerWidth, window.innerHeight - 20);
    }, i * 50);
  }
}

// Простое конфетти
function simpleConfetti() {
  const colors = ['#ff4d6d', '#ffb3c6', '#ff8fa3', '#ffb7b2', '#ffe5d9', '#c77dff'];
  for (let i = 0; i < 80; i++) {
    const conf = document.createElement('div');
    conf.style.position = 'fixed';
    conf.style.width = Math.random() * 8 + 5 + 'px';
    conf.style.height = Math.random() * 8 + 5 + 'px';
    conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    conf.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    conf.style.left = Math.random() * window.innerWidth + 'px';
    conf.style.top = '-10px';
    conf.style.pointerEvents = 'none';
    conf.style.zIndex = '1000';
    conf.style.opacity = '0.8';
    document.body.appendChild(conf);
    
    const anim = conf.animate([
      { transform: 'translateY(0px) rotate(0deg)', opacity: 0.9 },
      { transform: `translateY(${window.innerHeight + 50}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
    ], {
      duration: Math.random() * 1500 + 1000,
      easing: 'cubic-bezier(0.2, 0.9, 0.4, 1.1)'
    });
    
    anim.onfinish = () => conf.remove();
  }
}

// Кнопка сюрприза
const btn = document.getElementById('confettiButton');
btn.addEventListener('click', function() {
  rainHearts(70);
  simpleConfetti();
  
  // Временное сообщение на кнопке
  const originalText = btn.innerHTML;
  btn.innerHTML = '🎊 Сюрприииз! 🎊';
  setTimeout(() => {
    btn.innerHTML = originalText;
  }, 1500);
});