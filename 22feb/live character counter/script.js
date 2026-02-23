// 7. Build a **live character counter** for a textarea.  
//    - On typing → update count  
//    - If count > 100 → show red warning text


let textCounter = document.querySelector("input");
let countDisplay = document.createElement("p");
textCounter.parentNode.insertBefore(countDisplay, textCounter.nextSibling);

textCounter.addEventListener("input", () => {
    let count = textCounter.value.length;
    countDisplay.textContent = count;
    console.log(count);
    if (count > 100){
        textCounter.style.borderColor = "red";
        countDisplay.style.color = "red";
    }
        else{   
        textCounter.style.borderColor = "";
        countDisplay.style.color = "";
    }
})