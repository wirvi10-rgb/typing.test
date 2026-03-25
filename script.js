const sentences = [
  "The quick brown fox jumps over the lazy dog",
  "JavaScript is fun to learn",
  "Typing fast takes practice"
];

let startTime;

const sentenceEl = document.getElementById("sentence");
const inputEl = document.getElementById("input");
const resultEl = document.getElementById("result");

function newSentence() {
  const random = sentences[Math.floor(Math.random() * sentences.length)];
  sentenceEl.textContent = random;
}

inputEl.addEventListener("input", () => {
  if (!startTime) startTime = new Date();

  const typed = inputEl.value;
  const original = sentenceEl.textContent;

  if (typed === original) {
    const timeTaken = (new Date() - startTime) / 1000;
    const words = original.split(" ").length;
    const wpm = Math.round((words / timeTaken) * 60);

    resultEl.textContent = `WPM: ${wpm}`;
  }
});

function resetTest() {
  inputEl.value = "";
  resultEl.textContent = "";
  startTime = null;
  newSentence();
}

newSentence();