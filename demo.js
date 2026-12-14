(() => {
const form = document.querySelector('form');
const out = form.querySelector('output');
const state = document.querySelector('#state');
const test = document.querySelector('#test');
function update() {
  const route = state.value === 'draft' ? 'draft' : test.value;
  out.textContent = out.dataset[route + 'out'];
}
form.addEventListener('input', update);
form.addEventListener('submit', event => { event.preventDefault(); update(); });
form.addEventListener('reset', () => requestAnimationFrame(update));
update();
form.hidden = false;
})();
