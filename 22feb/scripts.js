// 1. **Create a function** that takes an array of numbers and returns only the numbers **greater than the average** of the array.  
//    (Use functions + return + array methods)

let arr = [1, 2, 3, 4, 5];

function greaterThanAverage(arr) {
  let sum = arr.reduce((acc, el) => acc + el,0);

  let avg = sum / arr.length;

  return arr.filter(el => el > avg);
}

console.log(greaterThanAverage(arr));
