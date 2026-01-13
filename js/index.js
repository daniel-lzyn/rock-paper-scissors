let computerChoice = ""
let humanChoice = ""
let humanScore = 0
let computerScore = 0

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

function getHumanChoice() {
    const choice = prompt("Please pick your choice between rock, paper, and scissors!")
    humanChoice = choice.toLocaleLowerCase()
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

function playRound() {
    let gameState = 0
    getHumanChoice()
    getComputerChoice()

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

function playGame(){
    playRound()
    playRound()
    playRound()
    playRound()
    playRound()
    console.log("Human Score: " + humanScore + "\n" +
                "Computer Score: " + computerScore)
    if(humanScore > computerScore){
        console.log("Human wins!")
    } else if(humanScore < computerScore){
        console.log("Computer wins!")
    } else if(humanScore === computerScore){
        console.log("It's a tie! Both human and computer have the same score!")
    } else{
        console.log("Scoring system error!")
    }
}

playGame()