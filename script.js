const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const newQuoteBtn = document.getElementById('newQuoteBtn');
const copyBtn = document.getElementById('copyBtn');
const bgToggle = document.getElementById('bgToggle');

// 1. Смена фона
const BG_KEY = 'zenQuotesBg';
let currentBg = parseInt(localStorage.getItem(BG_KEY)) || 0;

function applyBg(index) {
  document.body.className = `bg-${index}`;
  localStorage.setItem(BG_KEY, index);
}

bgToggle.addEventListener('click', () => {
  currentBg = (currentBg + 1) % 3;
  applyBg(currentBg);
});

applyBg(currentBg);

// 2. Загрузка цитаты (DummyJSON API)
async function fetchQuote() {
  // Эффект исчезновения
  quoteText.style.opacity = 0;
  quoteAuthor.style.opacity = 0;
  newQuoteBtn.disabled = true;

  try {
    const res = await fetch('https://dummyjson.com/quotes/random');
    const data = await res.json();
    
    // Небольшая задержка для плавности анимации
    setTimeout(() => {
      quoteText.textContent = data.quote;
      quoteAuthor.textContent = `— ${data.author}`;
      quoteText.style.opacity = 1;
      quoteAuthor.style.opacity = 1;
      newQuoteBtn.disabled = false;
    }, 300);

  } catch (e) {
    quoteText.textContent = "Не удалось загрузить цитату. Проверьте интернет.";
    quoteAuthor.textContent = "";
    quoteText.style.opacity = 1;
    newQuoteBtn.disabled = false;
  }
}

newQuoteBtn.addEventListener('click', fetchQuote);

// 3. Копирование
copyBtn.addEventListener('click', () => {
  const textToCopy = `"${quoteText.textContent}" ${quoteAuthor.textContent}`;
  navigator.clipboard.writeText(textToCopy).then(() => {
    const originalIcon = copyBtn.innerHTML;
    copyBtn.innerHTML = '<i class="ph ph-check" style="color: #22c55e;"></i>';
    setTimeout(() => { copyBtn.innerHTML = originalIcon; }, 2000);
  });
});

// Инициализация
fetchQuote();