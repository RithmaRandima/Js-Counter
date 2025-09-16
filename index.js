const btns = document.querySelectorAll("button");
const numberTxt = document.querySelector(".number");

let countNum = 0;

const changeCountNum = (value) => {
  countNum += value;
  numberTxt.innerHTML = countNum;

  if (countNum > 0) {
    numberTxt.style.color = "greenyellow";
  }
  if (countNum < 0) {
    numberTxt.style.color = "orangered";
  }
  if (countNum === 0) {
    numberTxt.style.color = "black";
  }
};

btns.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.innerHTML === "Decrease") {
      changeCountNum(-1);
    } else if (btn.innerHTML === "Reset") {
      countNum = 0;
      changeCountNum(countNum);
    } else if (btn.innerHTML === "Increase") {
      changeCountNum(+1);
    }
  });
});
