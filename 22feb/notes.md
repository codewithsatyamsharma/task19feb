HOFS , CAllBACK , CLOSURE 

HOFS = higher order function - aisa function jo ki return kre naya function ya fir accept kare argument 
  

  function abc(a){
    return function(a){

    }
  }
  abc("hello)


CAllBACK - aisa function jo ki call kiya gaya ho kisi dusre function mai future mai kabhi chalane ka liya .
   function abc(fn){
    fn(a){

    }
  }
  abc(function(a){

    })


CLOSURES - ek aisa function jo ki return kare ek naya function aur access kare parent function ki kisi value ko 

function close(){
    let a = 5 
return function(){
 console.log(a)
}

}
close()

// .MAP ek method hai jop ki ek array ko transform kar ke new array return karta hai. 
