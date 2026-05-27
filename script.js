const quoteEnglish = document.getElementById("quote-english");
const quoteKorean = document.getElementById("quote-korean");
const quoteMeta = document.getElementById("quote-meta");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const btnTheme = document.getElementById("btn-theme");

const THEME_KEY = "obol-theme";
let currentIndex = -1;
let previousIndex = -1;

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  btnTheme.textContent = theme === "light" ? "🌙" : "☀️";
  btnTheme.setAttribute(
    "aria-label",
    theme === "light" ? "다크 테마로 변경" : "라이트 테마로 변경"
  );
  localStorage.setItem(THEME_KEY, theme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(current === "light" ? "dark" : "light");
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  applyTheme(saved === "dark" ? "dark" : "light");
}

function getRandomIndex(excludeIndex) {
  if (quotes.length === 1) {
    return 0;
  }

  let index;
  do {
    index = Math.floor(Math.random() * quotes.length);
  } while (index === excludeIndex);

  return index;
}

function showQuote(index) {
  currentIndex = index;

  const quote = quotes[index];
  quoteEnglish.textContent = quote.english;
  quoteKorean.textContent = quote.korean;
  quoteMeta.textContent = `${quote.movie} (${quote.movieEn}) · ${quote.year}`;
}

function goNext() {
  if (currentIndex !== -1) {
    previousIndex = currentIndex;
  }

  showQuote(getRandomIndex(currentIndex));
}

function goPrev() {
  if (previousIndex === -1 || previousIndex === currentIndex) {
    return;
  }

  const temp = currentIndex;
  showQuote(previousIndex);
  previousIndex = temp;
}

function isTypingTarget(target) {
  if (!(target instanceof HTMLElement)) {
    return false;
  }

  const tagName = target.tagName;
  return tagName === "INPUT" || tagName === "TEXTAREA" || target.isContentEditable;
}

btnNext.addEventListener("click", goNext);
btnPrev.addEventListener("click", goPrev);
btnTheme.addEventListener("click", toggleTheme);

document.addEventListener("keydown", (event) => {
  if (isTypingTarget(event.target)) {
    return;
  }

  if (event.code === "ArrowRight") {
    event.preventDefault();
    goNext();
  } else if (event.code === "ArrowLeft") {
    event.preventDefault();
    goPrev();
  }
});

initTheme();
showQuote(getRandomIndex(-1));
