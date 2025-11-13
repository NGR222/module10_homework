// Задача 3

let keyWord = "Hello";

let splitedWord = keyWord.split("");
splitedWord.reverse();
let reversedString = splitedWord.join("");

console.log(splitedWord);
console.log(reversedString);

// Задача 4

function getRandomArbitrary(min, max) {
  return Math.random() * (max - min) + min;
}

console.log(getRandomArbitrary(0, 100));
