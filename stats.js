/**
 * stats.js
 * Reads integers until the user enters 'q', then prints mean and median.
 * Run: node stats.js
 */

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const numbers = [];

console.log("Enter integers one per line. Type 'q' to quit and calculate mean/median.");

function isValidInteger(str) {
  return /^-?\d+$/.test(str);
}

function calculateMean(arr) {
  let sum = 0;
  for (const n of arr) sum += n;
  return sum / arr.length;
}

function calculateMedian(arr) {
  const sorted = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);

  if (sorted.length % 2 === 1) return sorted[mid];
  return (sorted[mid - 1] + sorted[mid]) / 2;
}

function ask() {
  rl.question("> ", (input) => {
    const trimmed = input.trim();

    if (trimmed.toLowerCase() === "q") {
      if (numbers.length === 0) {
        console.log("No numbers entered. Exiting.");
        rl.close();
        return;
      }

      const mean = calculateMean(numbers);
      const median = calculateMedian(numbers);

      console.log("\nResults");
      console.log("-------");
      console.log(`Count:  ${numbers.length}`);
      console.log(`Mean:   ${mean}`);
      console.log(`Median: ${median}`);

      rl.close();
      return;
    }

    if (!isValidInteger(trimmed)) {
      console.log("Error: Please enter a valid integer (e.g., -2, 0, 15) or 'q' to quit.");
      ask();
      return;
    }

    numbers.push(parseInt(trimmed, 10));
    ask();
  });
}

ask();

