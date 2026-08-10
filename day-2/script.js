// IIFE
(function () {
  console.log("Welcome to the Secret Number Game..!");
})();

//Normal Function
function displayResult(result) {
  console.log(result);
}


//arrow function
const isValidGuess = (guess) => {
  return guess > 1 && guess < 9;
};
//closure
function createSecreteGame() {
  const secreteNumber = 5;
  function checkGuess(guess) {
    console.log("GUess : " + guess);

    if (guess === secreteNumber) {
      return "Correct";
    } else if (guess < secreteNumber) {
      return "Too Low";
    } else {
      return "Too High..";
    }
  }
  return checkGuess;
}

//console.log(secreteNumber);
const game = createSecreteGame();

for (let i = 1; i <= 3; i++) {
  console.log(`Attempt ${i}`);

  const guess = Number(prompt("GUess the Secret Number from (1-10)"));

  if (!isValidGuess(guess)) {
    console.log("please Enter a number between 1 to 10..");
    continue;
  }
  const result = game(guess);

  displayResult(result);

  if (result === "Correct") {
    break;
  }
}

//hoisting
console.log(gameStatus);

var gameStatus = "Game Started";

startMessage();
function startMessage() {
  console.log("Secret Number Game is ready!");
}
