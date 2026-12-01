// Write a program to print all prime numbers from 2 to 100.

let output = "";
for (let num = 2; num <= 100; num++) {
    let isPrime = true;
    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }
    if (isPrime) {
        output = output + num + ", ";
    }
}
console.log("Prime numbers till 100: " + output.slice(0, -2)); // Output: Prime numbers till 100: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97