let humanScore = 0;
let computerScore = 0;

const container = document.querySelector("#container");
const resultsDiv = document.createElement("div");
const scoreDiv = document.createElement("div");

resultsDiv.classList.add("results");
scoreDiv.classList.add("score");

container.appendChild(resultsDiv);
container.appendChild(scoreDiv);

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * choices.length)];
}

function playRound(humanChoice) {
  const computerChoice = getComputerChoice();
  let result = "";

  if (humanChoice === computerChoice) {
    result = `Draw! Both chose ${humanChoice}`;
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;
    result = `You Win! ${humanChoice} beats ${computerChoice}`;
  } else {
    computerScore++;
    result = `You Lose! ${computerChoice} beats ${humanChoice}`;
  }

  resultsDiv.textContent = result;
  scoreDiv.textContent = `Human: ${humanScore} - Computer: ${computerScore}`;

  checkWinner();
}

function checkWinner() {
  if (humanScore === 5 || computerScore === 5) {
    const winner = humanScore === 5 ? "You won the game!" : "Computer won the game!";
    const finalResult = document.createElement("h2");
    finalResult.textContent = winner;
    container.appendChild(finalResult);

    // Disable buttons after game over
    document.querySelectorAll("button:not(#start)").forEach(btn => btn.disabled = true);
  }
}

document.querySelector("#rock").addEventListener("click", () => playRound("rock"));
document.querySelector("#paper").addEventListener("click", () => playRound("paper"));
document.querySelector("#scissor").addEventListener("click", () => playRound("scissors"));

// Removing unused buttons/functions from codebase
document.querySelector("#start").style.display = "none"; 
