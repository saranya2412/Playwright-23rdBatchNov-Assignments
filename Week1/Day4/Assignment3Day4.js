/* 1. Create a function named reverseString that accepts a string parameter.
2. Use a loop to read the input string from the last character to the first. Do not use the built-in
reverse() method.
3. Return the result string from the function.
4. Call the function by passing "testleaf" and print the returned value.
5. Test the same function with at least one additional string of your choice. */

function reverseString(str){
    let splitofstring = str.split("");
    let reversed = "";
for (i = splitofstring.length-1; i>=0; i--)
{
        reversed = reversed + splitofstring[i];
}   return reversed;
}console.log(reverseString("testleaf"));
console.log(reverseString("Playwright"));

