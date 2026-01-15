const drinkChoose = document.querySelector("#drinkChoose");
const output = document.querySelector(".output");

drinkChoose.addEventListener("change", (event) => {
  let drinkName;
  const drink = event.target.value;
  switch (drink) {
    case "coffee":
      drinkName = "каву";
      break;
    case "tea":
      drinkName = "чай";
      break;
    case "juice":
      drinkName = "сік";
      break;
    default:
      alert("Потрібно обрати напій");
      break;
  }

  const msg = `Ви вибрали ${drinkName}`;
  output.textContent = msg;
});
