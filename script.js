let humanScore = 0;
let computerScore = 0;

function playRound() {
  let computerChoice = getComputerChoice();
  let humanChoice = getHumanChoice();

  if (humanChoice === "rock" && computerChoice === "rock") {
    console.log("Draw! rock meets rock");
  } else if (humanChoice === "paper" && computerChoice === "paper") {
    console.log("Draw! paper meets paper");
  } else if (humanChoice === "scissors" && computerChoice === "scissors") {
    console.log("Draw! scissors meets scissors");
  } else if (humanChoice === "rock" && computerChoice === "paper") {
    console.log("You Lose! rock beaten by paper");
    computerScore++;
  } else if (humanChoice === "rock" && computerChoice === "scissors") {
    console.log("You Win! rock beats scissors");
    humanScore++;
  } else if (humanChoice === "paper" && computerChoice === "rock") {
    console.log("You Win! paper beats rock");
    humanScore++;
  } else if (humanChoice === "paper" && computerChoice === "scissors") {
    console.log("You lose! paper beaten by scissors");
    computerScore++;
  } else if (humanChoice === "scissors" && computerChoice === "paper") {
    console.log("You win! scissors beats paper");
    humanScore++;
  } else if (humanChoice === "scissors" && computerChoice === "rock") {
    console.log("You lose! scissors beaten by rock");
    computerScore++;
  }
}

function playGame() {
  for (let i = 0; i < 5; i++) {
    playRound();
  }
  console.log(
    `Score after 5 rounds, you got ${humanScore} while computer got ${computerScore}`,
  );
  if (humanScore > computerScore) console.log("You Won!");
  else if (humanScore < computerScore) console.log("You Lose!");
  else console.log("Match Draw!");
}

playGame();

function getComputerChoice() {
  const randomChoice = Math.random();
  if (randomChoice < 1 / 3) return "rock";
  else if (randomChoice < 2 / 3) return "paper";
  else return "scissors";
}

function getHumanChoice() {
  let humanChoice = prompt("Choose rock, paper or scissors");
  return humanChoice.toLowerCase();
}
