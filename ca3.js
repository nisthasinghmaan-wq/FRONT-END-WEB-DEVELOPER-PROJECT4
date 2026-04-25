function outerFunction() {
  let message = "Hello from Closure";

  function innerFunction() {
    console.log(message);
  }

  return innerFunction;
}

const result = outerFunction();
result();




      