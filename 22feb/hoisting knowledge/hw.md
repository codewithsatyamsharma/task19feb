6. Using **hoisting knowledge**, predict and explain the output of a code snippet involving `var`, `let`, and a function declaration.




var	    hoisted	  undefined
let	    hoisted	  ❌ uninitialized (TDZ)
const	hoisted	  ❌ uninitialized (TDZ)

let and const are hoisted but cannot be used before declaration. they get into Temporal Dead Zone (TDZ)