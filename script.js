
const screens = document.querySelectorAll('.screen');
let current = 0;
let scrolling = false;

function show(index) {
  screens.forEach(s => s.classList.remove('active'));
  screens[index].classList.add('active');
}

show(current);

window.addEventListener('wheel', (e) => {
  if (scrolling) return;
  scrolling = true;

  if (e.deltaY > 0 && current < screens.length - 1) {
    current++;
  } else if (e.deltaY < 0 && current > 0) {
    current--;
  }

  show(current);
  setTimeout(() => scrolling = false, 1000);
});

window.addEventListener('touchstart', e => startY = e.touches[0].clientY);
window.addEventListener('touchend', e => {
  let endY = e.changedTouches[0].clientY;
  if (scrolling) return;
  scrolling = true;

  if (startY - endY > 50 && current < screens.length - 1) current++;
  if (endY - startY > 50 && current > 0) current--;

  show(current);
  setTimeout(() => scrolling = false, 1000);
});
