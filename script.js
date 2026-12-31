const questions = [
  { q: 'HTML эмне үчүн колдонулат?', a: ['Барактын түзүмү', 'Маалымат базасы', 'Операциялык система'], right: 0 },
  { q: 'CSS эмнеге жооп берет?', a: ['Серверге', 'Көрүнүшкө', 'Тармакка'], right: 1 },
  { q: '2 ** 3 канчага барабар?', a: ['6', '9', '8'], right: 2 },
];
let index = 0, score = 0;
function show() {
  const box = document.getElementById('answers');
  box.innerHTML = '';
  if (index === questions.length) {
    document.getElementById('q').textContent = `Жыйынтык: ${score}/${questions.length}`;
    return;
  }
  const item = questions[index];
  document.getElementById('q').textContent = item.q;
  item.a.forEach((text, i) => {
    const b = document.createElement('button');
    b.textContent = text;
    b.onclick = () => { if (i === item.right) score++; index++; show(); };
    box.append(b);
  });
}
show();
