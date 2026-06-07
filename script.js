const quotes = [
  {
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
  },
  {
    text: "What you do makes a difference, and you have to decide what kind of difference you want to make.",
    author: "Jane Goodall",
  },
  {
    text: "It is never too late to be what you might have been.",
    author: "George Eliot",
  },
  {
    text: "Act as if what you do makes a difference. It does.",
    author: "William James",
  },
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
  },
  {
    text: "Do not wait for the perfect moment. Take the moment and make it perfect.",
    author: "Unknown",
  },
  {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
  },
  {
    text: "The best way out is always through.",
    author: "Robert Frost",
  },
  {
    text: "Keep your face always toward the sunshine, and shadows will fall behind you.",
    author: "Walt Whitman",
  },
  {
    text: "You are never too old to set another goal or to dream a new dream.",
    author: "C. S. Lewis",
  },
  {
    text: "Start where you are. Use what you have. Do what you can.",
    author: "Arthur Ashe",
  },
];

const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const newQuoteButton = document.getElementById("newQuoteButton");

let lastQuoteIndex = -1;

function getRandomQuoteIndex() {
  if (quotes.length === 1) {
    return 0;
  }

  let nextIndex = Math.floor(Math.random() * quotes.length);

  while (nextIndex === lastQuoteIndex) {
    nextIndex = Math.floor(Math.random() * quotes.length);
  }

  return nextIndex;
}

function showRandomQuote() {
  const quoteIndex = getRandomQuoteIndex();
  const quote = quotes[quoteIndex];

  quoteText.classList.remove("quote-visible");
  quoteAuthor.classList.remove("quote-visible");

  window.setTimeout(() => {
    quoteText.textContent = quote.text;
    quoteAuthor.textContent = `— ${quote.author}`;
    quoteText.classList.add("quote-visible");
    quoteAuthor.classList.add("quote-visible");
  }, 140);

  lastQuoteIndex = quoteIndex;
}

newQuoteButton.addEventListener("click", showRandomQuote);
window.addEventListener("load", showRandomQuote);
