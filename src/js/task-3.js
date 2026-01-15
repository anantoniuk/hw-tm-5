const monthChoose = document.querySelector("#monthChoose");
const msgOfSeasen = document.querySelector(".msgOfSeasen");

monthChoose.addEventListener("change", (event) => {
  let smsSeasen;
  //   1 варіант більш коректний
  const month = Number(event.target.value);
  switch (month) {
    case 1:
    case 2:
    case 12:
      smsSeasen = `${month} місяць - це зима`;
      break;
    case 3:
    case 4:
    case 5:
      smsSeasen = `${month} місяць - це весна`;
      break;
    case 6:
    case 7:
    case 8:
      smsSeasen = `${month} місяць - це літо`;
      break;
    case 9:
    case 10:
    case 11:
      smsSeasen = `${month} місяць - це осінь`;
      break;
    default:
      alert("Потрібно обрати місяць");
      break;
  }
  msgOfSeasen.textContent = smsSeasen;
  //   2 варіант
  //   if (month === 1 || month === 2 || month === 12) {
  //     smsSeasen = `${month} місяць - це зима`;
  //   } else if (month === 3 || month === 4 || month === 5) {
  //     smsSeasen = `${month} місяць - це весна`;
  //   } else if (month === 6 || month === 7 || month === 8) {
  //     smsSeasen = `${month} місяць - це літо`;
  //   } else if (month === 9 || month === 10 || month === 11) {
  //     smsSeasen = `${month} місяць - це осінь`;
  //   } else {
  //     alert("Потрібно обрати місяць");
  //   }
  //   msgOfSeasen.textContent = smsSeasen;

  //   ~~~Вони працюють тільки окремо. На жаль, не вдалося зробити так, щоб працювало разом. Звісно, це можливо, але для цього потрібно додавати ще одну змінну та ще один рядок для тексту. Залишила більш правильний варіант
});
