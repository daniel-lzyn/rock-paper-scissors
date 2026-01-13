var computerChoice = ""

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