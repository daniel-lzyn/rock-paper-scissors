let computerChoice = ""
let humanChoice = ""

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
    return computerChoice;
}

function getHumanChoice() {
    const choice = prompt("Please pick your choice between rock, paper, and scissors!")
    humanChoice = choice
    return humanChoice
}

getHumanChoice()
console.log(humanChoice)