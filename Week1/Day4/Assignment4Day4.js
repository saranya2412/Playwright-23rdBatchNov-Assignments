/* Assignment Requirements:
Write a function to reverse the string.
1. Convert the input into characters
2. Loop them in reverse direction
3. Concatenate the string
4. Print the new string
Write a function to check the given string is a palindrome
[If the given string and reverse string are the same, it is a palindrome]
1. Check if the reverse string and original string are the same
2. Return true if same, else the false. */

function reverseString(str) {
    let reversed = "";
    let characters = str.split("");
    for (let i = characters.length - 1; i >= 0; i--) {
        reversed = reversed + characters[i];
    }
    return reversed;
}

function isPalindrome(str) {
    return reverseString(str) === str;
}

const input = "testleaf";
console.log("The reversed string is: " + reverseString(input));
console.log("Is palindrome: " + isPalindrome(input));

