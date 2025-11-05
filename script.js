const btnSim = document.getElementById('btn-sim');
const btnNao = document.getElementById('btn-nao');
const som = document.getElementById('som');

btnSim.addEventListener('click', () => {
  window.location.href = "fotos.html";
});

function moverBotao() {
  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;

  const btnWidth = btnNao.offsetWidth;
  const btnHeight = btnNao.offsetHeight;

  const maxX = screenWidth - btnWidth - 20;
  const maxY = screenHeight - btnHeight - 20;

  const newX = Math.random() * maxX;
  const newY = Math.random() * maxY;

  btnNao.style.position = 'fixed';
  btnNao.style.left = `${newX}px`;
  btnNao.style.top = `${newY}px`;

  som.play();
}

// Funciona no desktop
btnNao.addEventListener('mouseover', moverBotao);

// Funciona no mobile
btnNao.addEventListener('touchstart', moverBotao);
