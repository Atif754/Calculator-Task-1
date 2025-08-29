const screen = document.getElementById("screen");
const buttons = document.querySelectorAll(".btn");

let input = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;
    const action = button.dataset.action;

    if (action === "clear") {
      input = "";
      screen.value = "";
    } 
    else if (action === "backspace") {
      input = input.slice(0, -1);
      screen.value = input;
    }
    else if (action === "calculate") {
      try {
        input = eval(input.replace("÷", "/").replace("×", "*")).toString();
        screen.value = input;
      } catch {
        screen.value = "Error";
        input = "";
      }
    }
    else {
      input += value;
      screen.value = input;
    }
  });
});

document.addEventListener("keydown", (e) => {
  if ((/[0-9\+\-\*\/\.%]/).test(e.key)) {
    input += e.key;
    screen.value = input;
  }
  else if (e.key === "Enter") {
    try {
      input = eval(input).toString();
      screen.value = input;
    } catch {
      screen.value = "Error";
      input = "";
    }
  }
  else if (e.key === "Backspace") {
    input = input.slice(0, -1);
    screen.value = input;
  }
  else if (e.key === "Escape") {
    input = "";
    screen.value = "";
  }
});