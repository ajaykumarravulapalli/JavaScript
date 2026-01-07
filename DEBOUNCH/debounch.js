// Request data gathering Logic

let clickResult = document.getElementById("sample");
let triggerResult = document.getElementById("simple");
let btn = document.getElementById("demo");

//Bussinnes Logic
let clickCount = 0,
  triggerCount = 0;

function deBounch(fun, delay) {
  let timer;
  return function () {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fun();
    }, delay);
  };
}

const deBounchResult = deBounch(() => {
  triggerCount += 1;
  triggerResult.innerHTML = `Triggered: ${triggerCount}`;
}, 1000);

// event Lister logic
btn.addEventListener("click", () => {
  clickCount++;
  clickResult.innerHTML = `user enter Characters: ${clickCount} `;
  deBounchResult();
});
