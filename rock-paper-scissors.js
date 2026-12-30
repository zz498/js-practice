const choices = [ "rock", "paper", "scissors"];

function getComputerChoice() {
    //work out a random index
    return choices[Math.floor(Math.random() * choices.length)];
}

const scoreDiv = document.querySelector("#score");
const resultsDiv = document.querySelector("#results");
const rockButton = document.querySelector("#rock");
const paperButton = document.querySelector("#paper");
const scissorsButton = document.querySelector("#scissors");
const playAgainButton = document.querySelector("#play-again");
let playerScore = 0;
let computerScore = 0;

function getplayerSelection() {
    return prompt("Rock, paper, or scissors?").toLowerCase();
}

function playRound(playerSelection, computerSelection) {
    if (playerSelection === computerSelection) {
        return "It's a draw!";
    }
    else if (
        (playerSelection === "rock" && computerSelection === "scissors") ||
        (playerSelection === "paper" && computerSelection === "rock") ||
        (playerSelection === "scissors" && computerSelection === "paper")
    ) {
        playerScore++;
        return "You win! " + playerSelection + " beats " + computerSelection;
    }
    else {
        computerScore++;
        return "You lose! " + computerSelection + " beats " + playerSelection;
    }
}

function writeLine(text) {
    const p = document.createElement("p");
    p.textContent = text;
    resultsDiv.appendChild(p);
}

function checkGameEnd() {
    if (playerScore < 3 && computerScore < 3) {
        return;
    }
    let message;
    if(playerScore === 3) {
        message = "You win the game!";
    } else {
        message = "Computer wins the game!";
    }

    resultsDiv.textContent = message;
    rockButton.disabled = true;
    paperButton.disabled = true;
    scissorsButton.disabled = true;
    playAgainButton.style.display = "inline-block";
}
    /*let playAgain = confirm(message + " Play again?");

    if (playAgain) {
        playerScore = 0;
        computerScore = 0;
        resultsDiv.textContent = "New game = choose carefully!";
        scoreDiv.textContent = "Player Score: " + playerScore + " | Computer Score: " + computerScore;
    } else {
        rockButton.disabled = true;
        paperButton.disabled = true;
        scissorsButton.disabled = true;
    }*/


rockButton.addEventListener("click", function() {
    const result = playRound("rock", getComputerChoice());
    resultsDiv.textContent = result;
    scoreDiv.textContent = "Player Score: " + playerScore + " | Computer Score: " + computerScore;
    checkGameEnd();
});

paperButton.addEventListener("click", function() {
    const result = playRound("paper", getComputerChoice());
    resultsDiv.textContent = result;
    scoreDiv.textContent = "Player Score: " + playerScore + " | Computer Score: " + computerScore;  
    checkGameEnd();
});


scissorsButton.addEventListener("click", function() {
    const result = playRound("scissors", getComputerChoice());
    resultsDiv.textContent = result;
    scoreDiv.textContent = "Player Score: " + playerScore + " | Computer Score: " + computerScore;
    checkGameEnd();
});

playAgainButton.addEventListener("click", function() {
    playerScore = 0;
    computerScore = 0;
    rockButton.disabled = false;
    paperButton.disabled = false;
    scissorsButton.disabled = false;
    resultsDiv.textContent = "Here we go, choose carefully!";
    scoreDiv.textContent = "Player Score: " + playerScore + " | Computer Score: " + computerScore;
    playAgainButton.style.display = "none";
});

