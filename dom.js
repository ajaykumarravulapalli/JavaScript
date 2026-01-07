let paragraph = document.getElementById("para");
paragraph.innerHTML = "Thinking about job , choose Vignan's Lara..";
let head = document.getElementById("heading");
head.style.color = "red";

// By using the can assign a class name to the tag using js
paragraph.setAttribute("class", "demoClass");

const result = document.createElement("h2");
result.innerText = "Welcome to CSE!";
document.body.appendChild(result);
