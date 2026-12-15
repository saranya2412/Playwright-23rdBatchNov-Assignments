/* Create a TypeScript program that defines a 
function to compute the nth Fibonacci number using a loop (iterative approach).

*/
function fibonacci(n: number): number {
  if (n < 0) {
    throw new Error("n must be a non-negative integer");
  }
  if (n === 0) {
    return 0;
  }

  if (n === 1) {
    return 1;
  }

  let first = 0;
  let second = 1;

  for (let i = 2; i <= n; i++) {
    const next = first + second;
    first = second;
    second = next;
  }

  return second;
}

console.log("The 0th Fibonacci number is: ", fibonacci(0)); // 0
console.log("The 1st Fibonacci number is: ", fibonacci(1)); // 1
console.log("The 10th Fibonacci number is: ", fibonacci(10)); // 55
//for negative number
console.log("The -1th Fibonacci number is: ", fibonacci(-1)); // Error: n must be a non-negative integer