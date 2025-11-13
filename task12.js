// Задача 1

let question = +prompt("Введите значение");

if (isNaN(question) || question === null) {
    console.log("Упс, кажется, вы ошиблись");
} else {
    if (question % 2 === 0) {
        console.log("Вы ввели четное число");
    } else {
        console.log("Вы ввели нечетное число");
    }
}

// Задача 2

let x = true;

if (typeof x === "number") {
  console.log("х = числу");
} else if (typeof x === "string") {
  console.log("х = строке");
} else if (typeof x === "boolean") {
  console.log("х = логическому типу");
} else {
  console.log("Тип x не определён");
}

// Второй вариант решения

let xx = undefined;

let checkTypeofX = typeof xx;

console.log(checkTypeofX);

switch (checkTypeofX) {
    case 'number':
        console.log('x = числу');
        break;
    case 'string':
        console.log('x = строке');
        break;
    case 'boolean':
        console.log('x = логическому типу');
        break;
    default: 
        console.log('Тип x не определён')
}
