// Get DOM Element
const inputBox = document.getElementById("inputArray");
const sortBtn = document.querySelector(".sortBtn");
const sumBtn = document.querySelector(".sum");
const reverseBtn = document.querySelector(".reverseBtn");
const findEvenBtn = document.querySelector(".findEvenBtn");
const findOddBtn = document.querySelector(".findOddBtn");
const outputBox = document.querySelector(".output-box");

// Function to parse input and return an array of numbers
function parseInput() {
  const input = inputBox.value.trim();
  if (!input) {
    alert("Please enter some numbers.");
    return [];
  }
  // split input by spaces or commas, convert to numbers, and filter out invalid entries
  return input
    .split(/[\s,]+/)
    .map(Number)
    .filter((n) => !isNaN(n));
}

// Sort the array in ascending order
sortBtn.addEventListener("click", () => {
  const numbers = parseInput();
  if (numbers.length === 0) return;
  const sortedNumbers = [...numbers].sort((a, b) => a - b);
  outputBox.textContent = `Sorted Numbers: ${sortedNumbers.join(", ")}`;
});

// Calculate the sum
sumBtn.addEventListener("click", () => {
  const numbers = parseInput();
  if (numbers.length === 0) return;
  const sum = numbers.reduce((acc, num) => acc + num, 0);
  outputBox.textContent = `Sum: ${sum}`;
});

// Reverse the array
reverseBtn.addEventListener("click", () => {
  const numbers = parseInput();
  if (numbers.length === 0) return;
  const reversed = [...numbers].reverse();
  outputBox.textContent = `Reversed: ${reversed.join(", ")}`;
});

// Find even numbers
findEvenBtn.addEventListener("click", () => {
  const numbers = parseInput();
  if (numbers.length === 0) return;
  const even = numbers.filter((num) => num % 2 === 0);
  outputBox.textContent = `Even Numbers: ${even.join(", ")}`;
});

// Find odd numbers
findOddBtn.addEventListener("click", () => {
  const numbers = parseInput();
  if (numbers.length === 0) return;
  const odd = numbers.filter((num) => num % 2 !== 0);
  outputBox.textContent = `Odd Numbers: ${odd.join(", ")}`;
});