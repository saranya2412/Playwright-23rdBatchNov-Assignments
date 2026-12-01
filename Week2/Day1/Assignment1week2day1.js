/* Assignment Requirements:
1 Use push() to add elements into an array
2 Use pop() to remove the last element
3 Use shift() to remove the first element
4 Use unshift() to add an element at the beginning
5 Use includes() to check whether an element exists
6 Use indexOf() to find the position of an element
7 Use join() to convert array into string
8 Use reverse() to reverse the array
9 Use sort() to sort the array */

let arr = [1, 2, 3];

arr.push(4, 5);
console.log(arr);

arr.pop();
console.log(arr);

arr.shift();
console.log(arr);

arr.unshift(0, 1);
console.log(arr);

console.log(arr.includes(3));
console.log(arr.indexOf(3));
console.log(arr.join(", "));

console.log(arr.reverse());
console.log(arr.sort((a, b) => a - b));

