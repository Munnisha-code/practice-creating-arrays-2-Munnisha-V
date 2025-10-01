// Task 1: Initialize the array of size 7 and fill all slots with "Hello"
let helloArray = Array(7).fill("Hello");
console.log("Task 1 output:", helloArray); 


// Task 2: Fill part of the array with a different string using .fill()
// Fill indices 2 (inclusive) through 5 (exclusive) => indexes 2,3,4
helloArray.fill("Hi", 2, 5);
console.log("Task 2 output:", helloArray);


// Task 3: Populate a new array of size 5 with index * 10 using a for loop
let nums = Array(5);
for (let i = 0; i < nums.length; i++) {
  nums[i] = i * 10;
}
console.log("Task 3 output:", nums);

