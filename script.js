const playBoard = document.querySelector('.play-board');
const displayScore = document.getElementById('score');
const displalyHighScore = document.getElementById('high-score');
let isPased = false;
let foodX, foodY;
let snakeX = 5, snakeY = 10;
let snakeBody = [];
let velocityX = 0, velocityY = 0;
let setIntervalid;
let score =0;
const changeFoodPostion = () => {
    foodX = Math.floor(Math.random() * 30) + 1;
    foodY = Math.floor(Math.random() * 30) + 1;
}
const changeDirection = (e) => {

    if(e.key === " ") {
        toggelGame();
        return;
    }

    if (e.key === 'ArrowUp' && velocityY != 1) {
        velocityX = 0;
        velocityY = -1;
    } else if (e.key === "ArrowDown" && velocityY != -1) {
        velocityX = 0;
        velocityY = 1;
    } else if (e.key === "ArrowLeft" && velocityX != 1) {
        velocityX = -1;
        velocityY = 0;
    } else if (e.key === "ArrowRight" && velocityX != -1) {
        velocityX = 1;
        velocityY = 0;
    }
}

const toggelGame = () => {
    if(isPased) {
        setIntervalid = setInterval(initGame, 125)
        isPased = false;
    } else {
        clearInterval(setIntervalid);
        isPased = true;
    }
}

const gameOver = () => {
    clearInterval(setIntervalid);
    alert("Game Over!! press ok to restart")
    location.reload();   // if it not use after the game over game is stuck  this is used to reload location
}

let highScore = localStorage.getItem("high-score") 
|| 0;
displalyHighScore.innerText = `High Score : ${highScore}`;

const showScore = () => {
    displayScore.innerText = `Score : ${score}`
    if(score > highScore) {
        highScore = score;
    }
    localStorage.setItem("high-score", highScore);
}


const initGame = () => {
    let htmlMarkup = `<div class="food" style="grid-row: ${foodY}; grid-column: ${foodX}"
></div>`;

    if (snakeX === foodX && snakeY === foodY) {
        changeFoodPostion();
        snakeBody.push([foodX, foodY]) // Pushing food position to snack body array
        // console.log(snakeBody)
        score++;
        showScore();
    }




    for(let i= snakeBody.length -1; i>0; i--) {
        snakeBody[i] = snakeBody[i-1];
    }

    snakeX += velocityX;
    // console.log(snakeX)
    snakeY += velocityY;
    // console.log(snakeY)


    // Game Over
    if(snakeX <=0 || snakeX > 30 || snakeY <=0 || snakeY > 30) {
       gameOver();
    }

    snakeBody[0] = [snakeX, snakeY]
    // console.log(snakeBody)

    for (let i = 0; i < snakeBody.length; i++) {
        // Adding a div for each part of the snake's body
        htmlMarkup += `<div class= "snack" style="grid-row: ${snakeBody[i][1]}; grid-column: ${snakeBody[i][0]}"></div>`

        if(i !== 0 && snakeBody[0][1] === snakeBody[i][1] && snakeBody[0][0] === snakeBody[i][0]) {
            gameOver();
        }
    }

    playBoard.innerHTML = htmlMarkup;
}

changeFoodPostion();
setIntervalid = setInterval(initGame, 125)
document.addEventListener('keydown', changeDirection);