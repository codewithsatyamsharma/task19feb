// 3. Make a **div that rotates 360°** every time you double-click it, and the rotation count should be shown inside the div.  
//    (Use events + CSS + DOM)

let body = document.querySelector("body");
let div = document.createElement("div");
div.style.width = "100px";
div.style.height = "100px";
div.style.backgroundColor = "blue";
div.style.display = "flex";
div.style.justifyContent = "center";
div.style.alignItems = "center";
div.style.color = "white";
div.style.fontSize = "20px";
div.style.cursor = "pointer";
body.appendChild(div);

let rotationCount = 0;

div.addEventListener('dblclick',() => {
    rotationCount++;
    div.style.transform = `rotate(${rotationCount * 360}deg)`;
    
    div.textContent = `${rotationCount * 360} deg`;
    div.style.transition = "transform 1s";
})