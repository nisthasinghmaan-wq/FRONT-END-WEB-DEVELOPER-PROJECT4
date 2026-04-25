function printNumbers() {
  let num = 1;

  return function () {
    console.log(num);
    num++;
  };
}

const print = printNumbers();

print();
print();
print();
