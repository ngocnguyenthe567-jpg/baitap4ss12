let f1 = 0;
let f2 = 1;
let sum = f1 + f2;

for (let i = 3; i <= 20; i++) {
  let next = f1 + f2;
  sum += next;

  f1 = f2;
  f2 = next;
}

console.log("Tổng 20 số Fibonacci đầu tiên là:", sum);
