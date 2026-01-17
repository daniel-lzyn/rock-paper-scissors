let computerChoice = ""
let humanChoice = ""
let humanScore = 0
let computerScore = 0
let round = 0

const scoreboard = document.querySelector("div");
const humanChoiceHeader = document.createElement("h2");
const humanScoreHeader = document.createElement("h2");
const computerScoreHeader = document.createElement("h2");
const computerChoiceHeader = document.createElement("h2");
const announcerText = document.createElement("h1");

scoreboard.appendChild(humanChoiceHeader);
scoreboard.appendChild(computerChoiceHeader);
scoreboard.appendChild(humanScoreHeader);
scoreboard.appendChild(computerScoreHeader);
scoreboard.appendChild(announcerText);

humanChoiceHeader.textContent = "Human Choice: " + humanChoice;
computerChoiceHeader.textContent = "Computer Choice: " + computerChoice;
humanScoreHeader.textContent = "Human Score: " + humanScore;
computerScoreHeader.textContent = "Computer Score: " + computerScore;
humanChoiceHeader.hidden = true;
computerChoiceHeader.hidden = true;
humanScoreHeader.hidden = true;
computerScoreHeader.hidden = true; 


function getComputerChoice() {
    const randomizer = Math.floor(Math.random() * 3)
    switch (randomizer) {
        case 0:
            computerChoice = "rock"
            break;
        case 1:
            computerChoice = "paper"
            break;
        case 2:
            computerChoice = "scissors"
            break;
        default:
            console.log("Randomizer Error!")
    }
}

function announcer() {
    if(round === 5) {
        if (humanScore < computerScore) {
            announcerText.textContent = "Computer wins!";
        } else if (humanScore > computerScore) {
            announcerText.textContent = "Human wins!";
        } else if (humanScore === computerScore) {
            announcerText.textContent = "Tie!"
        } else {
            alert("Announcer Error!");
        };
    }
}

function playRound(humanChoice) {
    humanChoiceHeader.hidden = false;
    computerChoiceHeader.hidden = false;
    humanScoreHeader.hidden = false;
    computerScoreHeader.hidden = false; 

    round++;
    getComputerChoice()
    humanChoice = humanChoice;

    humanChoiceHeader.textContent = "Human Choice: " + humanChoice;
    computerChoiceHeader.textContent = "Computer Choice: " + computerChoice;

    switch(humanChoice) {
        case "rock":
            if (computerChoice ==="rock"){

            } else if(computerChoice === "paper"){
                computerScore++
            } else if(computerChoice === "scissors"){
                humanScore++
            } else{
                console.log("Score counter error!")
            }
            break
        case "paper":
            if(computerChoice === "rock"){
                humanScore++
            } else if (computerChoice === "paper") {

            } else if(computerChoice === "scissors"){
                computerScore++
            } else{
                console.log("Score counter error!")
            }
            break
        case "scissors":
            if(computerChoice === "rock"){
                computerScore++
            } else if(computerChoice === "paper"){
                humanScore++
            } else if (computerChoice === "scissors") {

            } else{
                console.log("Score counter error!")
            }
            break
    }

    humanScoreHeader.textContent = "Human Score: " + humanScore;
    computerScoreHeader.textContent = "Computer Score: " + computerScore;
    announcer();
}

const btn = document.querySelectorAll("button");
btn.forEach(btn => {
    btn.addEventListener("click", (e) => {
        humanChoice = e.target.textContent.toLowerCase();
        playRound(humanChoice);
    });
});