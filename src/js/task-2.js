const day = prompt("Введіть день тижня");
const dayText = document.querySelector(".dayText");
let daySms;
switch (day.toLowerCase()) {
  case "понеділок":
  case "вівторок":
  case "середа":
  case "четвер":
  case "пʼятниця":
    daySms = `Сьогодні ${day.toLowerCase()} - це робочий день`;
    break;

  case "субота":
  case "неділя":
    daySms = `Сьогодні ${day.toLowerCase()} - це вихідний день`;
    break;

  default:
    alert("Спробуйте ще раз ввести день тижня");
    break;
}
dayText.textContent = daySms;
