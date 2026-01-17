let computerChoice = ""
let humanChoice = ""
let humanScore = 0
let computerScore = 0

const scoreboard = document.querySelector("div");
const humanScoreHeader = document.createElement("h2");
const computerScoreHeader = document.createElement("h2");

scoreboard.appendChild(humanScoreHeader);
scoreboard.appendChild(computerScoreHeader);

humanScoreHeader.textContent = "Human Score: " + humanScore;
computerScoreHeader.textContent = "Computer Score: " + computerScore;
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

function announcer(winner){
    console.log("\n\nHuman Choice: " + humanChoice + "\n" +
                "Computer Choice: " + computerChoice)
    if(winner === 0){
        console.log("Tie! Both human and computer have the same choice.")
    } else if (winner === 1){
        console.log("Human wins! " + humanChoice + " beats " + computerChoice + "!")
    } else if (winner === 2){
        console.log("Computer wins! " + computerChoice + " beats " + humanChoice + "!")
    } else {
        console.log("Announcer Error!")
    }
    console.log("\n\n")
}

function playRound(humanChoice) {
    let gameState = 0
    getComputerChoice()
    humanChoice = humanChoice.toLowerCase();

    switch(humanChoice) {
        case "rock":
            if(computerChoice === "rock"){
                gameState = 0
                announcer(gameState)
            } else if(computerChoice === "paper"){
                gameState = 2
                computerScore++
                announcer(gameState)
            } else if(computerChoice === "scissors"){
                gameState = 1
                humanChoice++
                announcer(gameState)
            } else{
                console.log("Announcer error!")
            }
            break
        case "paper":
            if(computerChoice === "rock"){
                gameState = 1
                humanScore++
                announcer(gameState)
            } else if(computerChoice === "paper"){
                gameState =0
                announcer(gameState)
            } else if(computerChoice === "scissors"){
                gameState = 2
                computerScore++
                announcer(gameState)
            } else{
                console.log("Announcer error!")
            }
            break
        case "scissors":
            if(computerChoice === "rock"){
                gameState = 2
                computerScore++
                announcer(gameState)
            } else if(computerChoice === "paper"){
                gameState = 1
                humanScore++
                announcer(gameState)
            } else if(computerChoice === "scissors"){
                gameState = 0
                announcer(gameState)
            } else{
                console.log("Announcer error!")
            }
            break
    }
}

const btn = document.querySelectorAll("button");
btn.forEach(btn => {
    btn.addEventListener("click", (e) => {
        humanChoice = e.target.textContent.toLowerCase();
        playRound(humanChoice);
    });
});