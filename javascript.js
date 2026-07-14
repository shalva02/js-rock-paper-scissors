function getCopmuterChoice() {
  let randNum = Math.floor(Math.random() * 3) + 1;
  if (randNum == 1) {
    return "rock";
  } else if (randNum == 2) {
    return "paper";
  } else {
    return "scissors";
  }
}
function getHumanChoice() {
  let choice = prompt("choose");
  return choice;
}

let humanScore = 0;
let computerScore = 0;
function playRound(humanChoice, computerChoice) {
  let humanChoice1 = humanChoice.toLowerCase();
  if (humanChoice1 == computerChoice) {
    console.log("it's a tie, try again");
  } else if (
    (humanChoice1 == "rock" && computerChoice == "scissors") ||
    (humanChoice1 == "paper" && computerChoice == "rock") ||
    (humanChoice1 == "scissors" && computerChoice == "paper")
  ) {
    humanScore++;
    console.log(`You win, ${humanChoice1} beats ${computerChoice}`);
  } else {
    computerScore++;
    console.log(`you lose ${computerChoice} beats ${humanChoice1}`);
  }
}

function playGame() {
  for (let i = 0; i < 5; i++) {
    const humanChoice = getHumanChoice();
    const computerChoice = getCopmuterChoice();
    playRound(humanChoice, computerChoice);
    // console.log(
    //   "your score: " + humanScore + " - " + computerScore + ": computer",
    // );
  }
  if (humanScore > computerScore) {
    console.log(
      "Congrats, You Won the game, score: " +
        humanScore +
        " - " +
        computerScore,
    );
  } else if (humanScore < computerScore) {
    console.log(
      "Sorry, You Lost the game, score: " + humanScore + " - " + computerScore,
    );
  } else {
    console.log("It's a tie, score: " + humanScore + " - " + computerScore);
  }
  console.log();
}
playGame();
