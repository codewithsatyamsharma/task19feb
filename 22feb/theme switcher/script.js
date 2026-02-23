// 2. Build a **theme switcher** (Light/Dark) using DOM where the selected theme is saved in **localStorage** and restored after refresh.

let body = document.querySelector("body");
let themeSwitcher = document.getElementById("theme-toggle");

let currentTheme = localStorage.getItem("theme") || "light";
console.log(currentTheme);

themeSwitcher.addEventListener("click", () => {
    if (currentTheme === "light") {
        body.classList.add('dark');
        body.classList.remove('light');
        currentTheme = "dark";
    } else {
        body.classList.add('light');
        body.classList.remove('dark');
        currentTheme = "light";
    }
    localStorage.setItem("theme", currentTheme);
});

body.appendChild(themeSwitcher);    