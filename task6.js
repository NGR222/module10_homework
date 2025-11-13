let massive = [0, 0, 0, 0, 0, 0, 0];

// massive.forEach(function(item, index,arrey){
//   if (item === arrey[index+1]){
//     console.log ('true');
//   } else {
//     console.log(false);
//   }
// })

let conclusion = ''

for (let i = 0; i < massive.length; i++) {
    if (massive[i] === massive[i + 1]) {
      conclusion += 'true'
    } else if (typeof massive[i + 1] === 'undefined'){
      conclusion += 'true'
    } else {
      conclusion += 'false'
    }
};


if (conclusion.includes('false')) {
  console.log('false')
} else {
  console.log('true')
};


