// 1. Import the readline-sync package so we can get user input
const readlineSync = require('readline-sync');

// 2. Ask the user to type a word or sentence
let userText = readlineSync.question("Type any word or sentence: ");

// 3. Ask the user for a number (index)
let index = readlineSync.questionInt("Enter the position number of the letter you want to see: ");

// 5. Check if the number is valid (not too big, not negative, and a number)
if (isNaN(index)) {
  console.log("That's not a number!");
} else if (index < 0 || index >= userText.length) {
  console.log("That number is out of range. Try a number between 0 and " + (userText.length - 1));
} else {
  // 6. Show the letter at that position
  let letter = userText[index];
  console.log("The letter at position " + index + " is: '" + letter + "'");
}