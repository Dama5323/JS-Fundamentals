#!/usr/bin/node

function factorial(n) {
  // Factorial of NaN is 1, also handle 0 and negative numbers
  if (isNaN(n) || n <= 1) {
    return 1;
  }
  // Recursive case: n * factorial(n-1)
  return n * factorial(n - 1);
}

// Get the argument and convert to integer
const num = parseInt(process.argv[2]);

// Compute and print the factorial
console.log(factorial(num));