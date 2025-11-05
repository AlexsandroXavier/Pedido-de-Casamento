const cards = document.querySelectorAll('.card');

// Detecta se é touch device
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

if (isTouchDevice) {
  cards.forEach(card => {
    card.addEventListener('touchstart', () => {
      // Remove flip de todos
      cards.forEach(c => c.classList.remove('flipped'));
      // Adiciona flip no tocado
      card.classList.add('flipped');
    });
  });
} else {
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      // Remove flip de todos
      cards.forEach(c => c.classList.remove('flipped'));
      // Adiciona flip no card atual
      card.classList.add('flipped');
    });

    card.addEventListener('mouseleave', () => {
      card.classList.remove('flipped');
    });
  });
}

//
