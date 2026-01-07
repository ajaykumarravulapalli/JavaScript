// On clickbutton

const btnClick = document.getElementById("btn");
const btnClick2 = document.getElementById("btn1");
const event1 = () => {
  alert(`Hello you click on button`);
};
const event2 = () => {
  alert(`Hello`);
};

btnClick.addEventListener("click", event1);
btnClick2.addEventListener("click", event2);

// Hover the Data

const header = document.getElementById("header");
const event3 = () => {
  header.style.color = "red";
};
const event4 = () => {
  header.style.color = "";
};
header.addEventListener("mouseover", event3);
header.addEventListener("mouseout", event4);

// let h = (document.body.innerHTML = `
// <h1></h1>
// `);
// body.append(h1);

let input = document.getElementById("username");
let data = document.getElementById("para");
const inputLogic = () => {
  data.textContent = input.value;
};
