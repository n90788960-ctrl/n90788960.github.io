// Қалалар (кеңейтілген тізім)
const cities = [
  "Қызылорда (KZO)", "Алматы (ALA)", "Астана (NQZ)", "Шымкент (CIT)", "Ақтау (SCO)",
  "Атырау (GUW)", "Павлодар (PWQ)", "Өскемен (UKK)", "Түркістан (HSA)", "Тараз (DMB)",
  "Дубай (DXB)", "Стамбұл (IST)", "Анталия (AYT)", "Мәскеу (SVO)", "Баку (GYD)"
];

function suggest(input, sugDiv) {
  const val = input.value.toLowerCase().trim();
  sugDiv.innerHTML = '';
  if (!val) { sugDiv.style.display = 'none'; return; }
  const matches = cities.filter(c => c.toLowerCase().includes(val)).slice(0,12);
  matches.forEach(m => {
    const d = document.createElement('div');
    d.textContent = m;
    d.onclick = () => { input.value = m; sugDiv.style.display = 'none'; };
    sugDiv.appendChild(d);
  });
  sugDiv.style.display = matches.length ? 'block' : 'none';
}

// Автотолықтыру қосу
['from', 'to'].forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    const sug = document.getElementById(id + 'Sug');
    el.oninput = () => suggest(el, sug);
  }
});

// Қалалар ауыстыру
const swapBtn = document.getElementById('swap');
if (swapBtn) {
  swapBtn.onclick = () => {
    const f = document.getElementById('from');
    const t = document.getElementById('to');
    [f.value, t.value] = [t.value, f.value];
  };
}

// Жолаушылар санау (қарапайым нұсқа)
document.querySelectorAll('.passenger-selector button').forEach(btn => {
  btn.onclick = () => {
    const type = btn.dataset.type;
    const span = document.getElementById(type);
    let n = parseInt(span.textContent);
    if (btn.classList.contains('minus') && n > 1) n--;
    if (btn.classList.contains('plus') && n < 9) n++;
    span.textContent = n;
  };
});

// Қараңғы/ақ режим
document.getElementById('themeToggle').onclick = () => {
  document.body.dataset.theme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
  document.getElementById('themeToggle').innerHTML = 
    document.body.dataset.theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
};

// Мобильді меню
document.getElementById('menuBtn').onclick = () => {
  document.getElementById('mainNav').classList.toggle('active');
};

// Басты іздеу формасы (демо – басқа бетке өткізу имитациясы)
document.getElementById('mainSearch')?.addEventListener('submit', e => {
  e.preventDefault();
  const from = document.getElementById('from').value;
  const to = document.getElementById('to').value;
  if (from && to) {
    window.location.href = `avia.html?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`;
  } else {
    alert('Қайдан және Қайда толтырыңыз');
  }
});