/* Academic homepage - interactions */
document.documentElement.classList.add("js");

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("updated").textContent = new Date().toLocaleDateString("en-CA");
