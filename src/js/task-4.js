const color = "червоний";
// 1 варіант більш коректний
switch (color) {
  case "червоний":
    console.log("стоп");
    break;

  case "зелений":
    console.log("йти");
    break;

  case "жовтий":
    console.log("чекати");
    break;

  default:
    console.log("Потрібно колір світлофора");
    break;
}
// 2 варіант
if (color === "червоний") {
  console.log("стоп");
} else if (color === "зелений") {
  console.log("йти");
} else if (color === "жовтий") {
  console.log("чекати");
} else {
  console.log("Потрібно колір світлофора");
}
