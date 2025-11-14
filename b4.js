let f1 = 0;
let f2 = 1;

while (true) {
  let next = f1 + f2;

  if (next % 5 === 0) {
    console.log("Số Fibonacci đầu tiên chia hết cho 5 là:", next);
    break;
  }

  f1 = f2;
  f2 = next;
}
