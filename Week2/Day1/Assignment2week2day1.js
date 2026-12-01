/* Assignment Requirements:
1. Create an array with numeric values
2. Declare a variable to store the sum
3. Use a loop to iterate through the array
4. Add each element to the sum variable
5. Print the final sum */

let array1 = [5, 10, 15, 20, 25, 30];
let sum = 0;
for (i = 0; i<array1.length; i++){
    sum = sum + array1[i];
}
console.log("Sum = ", sum );
