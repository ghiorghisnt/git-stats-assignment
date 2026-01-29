/**
 * product_condition.js
 *
 * Prompts the user for integers until they enter 'q' or 'Q' to quit.
 * Echoes integers back to the user.
 * Determines whether the product of any two entered integers equals a third entered integer.
 *
 * Examples:
 * Input: 3, 27, 4, 9  -> Condition is met: 3 x 9 = 27
 * Input: 3, 28, 4, 9  -> Condition was not met
 *
 * Error handling:
 * - If input is not an integer and not q/Q, display an error and continue prompting.
 * - User can enter 0..n integers.
 *
 * Run: node product_condition.js
 */

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const nums = [];

console.log("Enter integers one per line. Type 'q' (or 'Q') to quit.");

function isValidInteger(str) {
  return /^-?\d+$/.test(str);
}

/**
 * Finds any triple (a, b, c) in the entered numbers where a * b = c.
 * Returns an object with { a, b, c } if found, otherwise returns null.
 *
 * Notes:
 * - Uses indices to ensure we are using actual entered values (can include duplicates).
 * - Checks all ordered pairs i != j and compares to any k (including possibly i or j if duplicates exist).
 */
function findProductMatch(arr) {
  const n = arr.length;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (i === j) continue; // must use two (possibly different) entries
      const product = arr[i] * arr[j];

      for (let k = 0; k < n; k++) {
        if (k === i || k === j) continue; // require a third integer (distinct entry)
        if (arr[k] === product) {
          return { a: arr[i], b: arr[j], c: arr[k] };
        }
      }
    }
  }
  return null;
}

function promptUser() {
  rl.question("> ", (input) => {
    const trimmed = input.trim();

    // Quit condition (q or Q)
    if (trimmed.toLowerCase() === "q") {
      // Echo integers entered
      console.log("\nIntegers entered:", nums.length ? nums.join(", ") : "(none)");

      // If fewer than 3 integers, condition cannot be met (needs two numbers and a third number)
      if (nums.length < 3) {
        console.log("Condition was not met");
        rl.close();
        return;
      }

      const match = findProductMatch(nums);

      if (match) {
        console.log(`Condition is met: ${match.a} x ${match.b} = ${match.c}`);
      } else {
        console.log("Condition was not met");
      }

      rl.close();
      return;
    }

    // Validate input
    if (!isValidInteger(trimmed)) {
      console.log("Error: Please enter a valid integer or 'q' to quit.");
      return promptUser();
    }

    // Store integer
    nums.push(parseInt(trimmed, 10));
    return promptUser();
  });
}

promptUser();
