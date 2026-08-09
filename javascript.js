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
let result = document.getElementById("results");
let gameFinished = false;
let humanScore = 0;
let computerScore = 0;
function playRound(humanChoice, computerChoice) {
  let humanChoice1 = humanChoice;
  if (humanChoice1 == computerChoice) {
    result.innerText = `it's a tie, try again
    score: ${humanScore} - ${computerScore}`;
  } else if (
    (humanChoice1 == "rock" && computerChoice == "scissors") ||
    (humanChoice1 == "paper" && computerChoice == "rock") ||
    (humanChoice1 == "scissors" && computerChoice == "paper")
  ) {
    humanScore++;
    result.innerText = `You win, ${humanChoice1} beats ${computerChoice}
    score: ${humanScore} - ${computerScore}`;
  } else {
    computerScore++;
    result.innerText = `you lose ${computerChoice} beats ${humanChoice1}
    score: ${humanScore} - ${computerScore}`;
  }
}

let btn_section = document.getElementById("btn_section");
function playGame() {
  let humanChoice;
  btn_section.addEventListener("click", (event) => {
    let target = event.target;

    switch (target.id) {
      case "btn_rock":
        humanChoice = "rock";
        break;
      case "btn_paper":
        humanChoice = "paper";
        break;
      case "btn_scissors":
        humanChoice = "scissors";
        break;
    }

    if (gameFinished === true && event) {
      humanScore = 0;
      computerScore = 0;
      gameFinished = false;
    }

    const computerChoice = getCopmuterChoice();
    playRound(humanChoice, computerChoice);

    if (humanScore === 5) {
      result.innerText = `Congrats, You Won the game!
      score: ${humanScore} - ${computerScore}`;
      gameFinished = true;
    } else if (computerScore === 5) {
      result.innerText = `Sorry, You Lost the game!
      score: ${humanScore} - ${computerScore}`;
      gameFinished = true;
    }
  });
}
playGame();
