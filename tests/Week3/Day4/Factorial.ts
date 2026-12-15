/* Factorial function implementation in TypeScript */


function Factorial (n : number) : number {
 if (n < 0) {
    throw new Error("n must be a non-negative integer");
 }
let result = 1;
for (let i=1; i<=n; i++) {
     result = result * i;
}
return result;
}
let factorialof2 = Factorial(2);
let factorialof10 = Factorial(10);
console.log("The 2nd factorial number is: " + factorialof2);
console.log("The 2nd factorial number is: " + factorialof10);
try {
  console.log(Factorial(-1));
} catch (error) {
  console.log("Error:", (error as Error).message);
}

