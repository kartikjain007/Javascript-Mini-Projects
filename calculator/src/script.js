import "./styles.css";

let input = document.getElementById("inputBox");
let buttons = document.querySelectorAll("button");

let inputString = "";
let arrBtns = Array.from(buttons);

arrBtns.forEach((button) => {
  button.addEventListener("click", (e) => {
    if (e.target.innerHTML == "=") {
      inputString = eval(inputString);
      input.value = inputString;
    } else if (e.target.innerHTML == "AC") {
      inputString = "";
      input.value = inputString;
    } else if (e.target.innerHTML == "DEL") {
      inputString = inputString.substring(0, inputString.length - 1);
      input.value = inputString;
    } else {
      inputString += e.target.innerHTML;
      input.value = inputString;
    }
  });
});
