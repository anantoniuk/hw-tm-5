const btn = document.querySelector(".btn");
const result = document.querySelector(".result");

btn.addEventListener("click", (event) => {
  event.preventDefault();

  const x = Number(document.querySelector("#numX").value);
  const y = Number(document.querySelector("#numY").value);
  if (isNaN(x) || isNaN(y)) {
    alert("Перевірте, чи ви ввели число, а не слово");
  } else {
    const action = document.querySelector("#actionChoose").value;

    let resultAction;

    switch (action) {
      case "add":
        resultAction = x + y;
        break;
      case "sub":
        resultAction = x - y;
        break;
      case "mul":
        resultAction = x * y;
        break;
      case "div":
        if (y === 0) {
          alert("Ви впевнені, що y не дорівнює 0, бо на нуль ділити не можна");
          resultAction = "не вдалося порахувати";
        } else {
          resultAction = x / y;
        }
        break;
      case "rem":
        if (y === 0) {
          alert("Ви впевнені, що y не дорівнює 0, бо на нуль ділити не можна");
          resultAction = "не вдалося порахувати";
        } else {
          resultAction = x % y;
        }
        break;
      case "pow":
        resultAction = Math.pow(x, y);
        break;
      default:
        resultAction = "Оберіть дію";
    }

    result.textContent = `Результат: ${resultAction}`;
  }
});

// легший варіант
const a = 2;
const b = 3;

const actChoose = document.querySelector("#actChoose");
const res = document.querySelector(".res");

actChoose.addEventListener("change", (event) => {
  let resAct;
  const act = event.target.value;
  switch (act) {
    case "add":
      resAct = a + b;
      break;
    case "sub":
      resAct = a - b;
      break;
    case "mul":
      resAct = a * b;
      break;
    case "div":
      if (b === 0) {
        alert("Ви впевнені, що b не дорівнює 0, бо на нуль ділити не можна");
        resAct = "не вдалося порахувати";
      } else {
        resAct = a / b;
      }
      break;
    case "rem":
      if (b === 0) {
        alert("Ви впевнені, що b не дорівнює 0, бо на нуль ділити не можна");
        resAct = "не вдалося знайти остачу";
      } else {
        resAct = a % b;
      }
      break;
    case "pow":
      resAct = Math.pow(a, b);
      break;
    default:
      resAct = "Оберіть дію";
  }

  res.textContent = `Результат: ${resAct}`;
});
