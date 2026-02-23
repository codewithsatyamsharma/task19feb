// 4. Create a function that mimics `Array.prototype.map()` **without using map**, and apply it to transform an array.


let arr = [1, 2, 3, 4, 5];

function mimicMap(arr, callback){
    let newarr = [];
    for (let i = 0 ; i < arr.length; i++){
        let transformed = callback(arr[i], i, arr);
        newarr.push(transformed);
    }
    return newarr;
}

let result = mimicMap(arr, (num) => num * 2); 
console.log(result);