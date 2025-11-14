const temp = Number(prompt("Nhập nhiệt độ hiện tại:"));

if (temp > 100) {
  alert("Nhiệt độ quá cao, hãy giảm nhiệt!");
} else if (temp < 20) {
  alert("Nhiệt độ thấp quá, hãy tăng nhiệt!");
} else {
  alert("Nhiệt độ ổn định!");
}
  