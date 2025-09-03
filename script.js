const playBtn = document.getElementById('playBtn');
const bgAudio = document.getElementById('bgAudio');

playBtn.addEventListener('click', () => {
  bgAudio.play();
});
