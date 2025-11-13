let numbers = [1,2,3,4,5,6,7,8,9,10, '', undefined];

let evenNumbers = 0;
let oddТumbers = 0;
let notNumbers = 0;

numbers.forEach(function(item){
  
  if (typeof item != 'number')  {
    notNumbers += 1;
  } else if (item % 2 === 0) {
    evenNumbers += 1;
  } else {
    oddТumbers += 1;
  }
});

console.log (evenNumbers);
console.log(oddТumbers);
console.log(notNumbers);

