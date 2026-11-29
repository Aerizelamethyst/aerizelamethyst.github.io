const works = Array.from(document.querySelectorAll('[data-artwork]'));
const dialog = document.querySelector('dialog');
const image = dialog.querySelector('.enlarged');
const title = dialog.querySelector('#viewer-title');
let current = 0;
let opener;
function display(index) {
  current = (index + works.length) % works.length;
  const work = works[current];
  image.alt = work.querySelector('img').alt;
  image.src = work.href;
  title.textContent = work.closest('figure').querySelector('h2').textContent;
}
if (typeof dialog.showModal === 'function') {
  works.forEach((work, index) => work.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = work;
    display(index);
    dialog.showModal();
  }));
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => opener?.focus({preventScroll:true}));
  dialog.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => display(current + Number(button.dataset.step))));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      display(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
}
