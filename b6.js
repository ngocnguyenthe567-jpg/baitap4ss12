let count = 0;
let sum = 0;
let n = 1;

while (count < 30) {
  if (n % 7 === 0) {
    sum += n;
    count++;
  }
  n++;
}

console.log("Tổng 30 số chia hết cho 7 đầu tiên:", sum);
