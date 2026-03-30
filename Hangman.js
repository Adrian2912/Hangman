const words = ["PROGRAMMING", "JAVASCRIPT", "HTML", "GITHUB", "WATERMELON"];
const guesses = ["___________", "__________", "____", "______", "__________"];
let randomWord = Math.floor(Math.random() * words.length);
const word = words[randomWord];
let guess = guesses[randomWord], mistakes = 0;
document.getElementById("WordToGuess").innerText = guess;


function updateGameStatus(status) {
    document.getElementById("MistakeCounter").innerText = status;
}

function updateHalterPart(part) {
    document.getElementById(part).style.display = "block"; 
}

function finishGame() {
    let disbalingButtons = document.querySelectorAll("button");
    for (let i = 0; i < disbalingButtons.length; ++i) { 
        disbalingButtons[i].style.display = "none";
    } 
}

function verifyLetter(letter, word) {
    let isInWord = false, len = guess.length;
    const modification = guess.split("");
    for (let i = 0; i < len; ++i) { 
        if (word[i] === letter) {  
            isInWord = true;
            modification[i] = letter;
        } 
    }
    guess = modification.join("");  
    return isInWord;  
}  

function addLetter(letter, buttonID) { 
    if (!verifyLetter(letter, word)) {
        ++mistakes;
        updateGameStatus(`Mistakes: ${mistakes}`);
        if (mistakes === 1) {
            updateHalterPart("rope");
        } else if (mistakes === 2) {
            updateHalterPart("heads");
        } else if (mistakes === 3) {
            updateHalterPart("torso");
        } else if (mistakes == 4) {
            updateHalterPart("leftHand");
        } else if (mistakes === 5) {
            updateHalterPart("rightHand");
        } else if (mistakes === 6) {
            updateHalterPart("leftLeg");
        } else if (mistakes === 7) {
            updateHalterPart("rightLeg");
            finishGame();
            updateGameStatus("Game Over!");
        }
    }
    document.getElementById("WordToGuess").innerText = guess;
    document.getElementById(buttonID).style.display = "none"; 
    if (guess === word) {
        finishGame();
        updateGameStatus("You win!"); 
    }
}
  