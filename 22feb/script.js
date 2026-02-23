 
// function myFunction(fn) {
//   setTimeout(fn, 3000);
// }

// const { act } = require("react");

// myFunction(function() {
//     console.log("Hello World");
// });



// 

// let input = Number(prompt("Enter seconds: "));

// function abc(callback, seconds) {
//     setInterval(callback, seconds * 1000);
// }

// abc(function() {
//     console.log("hello");
// }, input);


// 

// function counter (){
//     let count = 0;
//     return function() {
//         count++;
//         console.log(count);
//     }
// }
//   let ans = counter()
//  ans()
//  ans()
//  ans()
//  ans()
//  ans()


// .MAP ek method hai jop ki ek array ko transform kar ke new array return karta hai. 


// let arr = [1, 2, 3, 4, 5];
// function myMap(arr, callback) {
//  let newarr = [];
//     for(let i = 0; i < arr.length; i++) {
//         newarr.push(callback(arr[i]));
//     }
//     return newarr;
// }
//  let newarr = myMap(arr, function(el){
//     return el * 2;
// } )
// console.log(newarr);

// 
// function abc(fun, times) {
//     let count = 1;
//     return function() {
//         if(count <= times) {
//             fun();
//             count++;
//         }
//         // else {
//         //     console.log("Time's up!");
//         // }
//     }
// }

//  let call = abc(function() {
//     console.log("Hello World");
// },3)

// call()
// call()
// call()
// call()


//Implement a function that takes a callback and only executes it once (HOF + Closure).

//  function onetime(callback){
//     let call = false ;
//     return function() {
//         if(!call) {
//             callback();
//             call = true;
//         }
//  }
//  }
//  let callOnce = onetime(function(){
//         console.log("Hello World");
//  })

//  callOnce()
    

// Implement a function that throttles another function (HOF + Closures).

function throttle(callback, delay) {
    let lastcall = 0;
    return function(...args) {
        let currentnum = Date.now();
        if(currentnum - lastcall >= delay){
            callback.apply(this, args);
            lastcall = currentnum;
        }
    }}

   let  throttledFunction = throttle(function(msg) {
        console.log(msg);
    }, 2000)    

    
    throttledFunction('hello', 5000)
    throttledFunction()
   