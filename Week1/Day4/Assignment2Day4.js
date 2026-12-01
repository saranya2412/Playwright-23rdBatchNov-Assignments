/* Split the string into an array of words.
2. Find the last word in the array.
3. Calculate the length of this word */

let str1 = "Playwright Automation is Interesting"
let words = str1.split(" ");
console.log(words);
let lastword = words[words.length - 1];
console.log(lastword);
let length = lastword.length;
console.log(length);

/* 1. Trim the String
2. Split the String into Words
3. Identify the Last Word
4. Calculate the Length of the Last Word
5. Return the length */

let str2 = "  Playwright Automation is Interesting  "
let trimword = str2.trim();
console.log(`"${trimword}"`);
console.log(str2.trimStart());
console.log(str2.trimEnd());
let words1 = trimword.split(" ");
console.log(words1);
let Findlastword = words1[words1.length-1];
console.log(Findlastword);
console.log(Findlastword.length);

/* 1. Remove spaces and convert all letters to the same case
2. Sort the Characters
3. Compare Sorted Strings
4. Return the Result */

let str3 = " Lis teN"
let str4 = "silent"
let removespace = str3.replaceAll(" ", "");
console.log(removespace);
let lowercase = removespace.toLowerCase();
console.log(lowercase);
let sortedstr1 = lowercase.split("").sort().join("");
let sortedstr2 = str4.split("").sort().join("");
console.log(sortedstr1);
console.log(sortedstr2);
console.log(sortedstr1 === sortedstr2);



















