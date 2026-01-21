const cvs = document.getElementById("canvas");
const ctx = cvs.getContext("2d");

// =================== CONSTANTS & GLOBALS ===================
const box = 32;
let score = 0;
let lives = 4;
let direction = "RIGHT";
let start;

let GameState = Object.freeze({
    Idle: "Idle",
    Playing: "Playing",
    Paused: "Paused",
    Gameover: "Gameover"
})
let CurrentState = GameState.Idle;

// =================== LOAD IMAGES (ONCE) ===================
const ground = new Image();
ground.src = "img/ground.png";

const foodImg = new Image();
foodImg.src = "img/food.png";

// =================== SOUNDS (ONCE) ===================
const eat = new Audio("audio/eat.mp3");
const dead = new Audio("audio/dead.mp3");
const left = new Audio("audio/left.mp3");
const right = new Audio("audio/right.mp3");
const up = new Audio("audio/up.mp3");
const down = new Audio("audio/down.mp3");



// =================== SNAKE ===================
let snake = [];
snake[0] = {
    x: 9 * box,
    y: 10 * box
};

// =================== FOOD ===================
let food = {
    x: Math.floor(Math.random() * 17 + 1) * box,
    y: Math.floor(Math.random() * 15 + 3) * box
};

// =================== INPUT ===================
document.addEventListener("keydown", directionControl);

function directionControl(event) {    
    if (event.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
    if (event.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
    if (event.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
    if (event.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
    if (event.key === "Enter") CurrentState = GameState.Playing;
    if (event.key === "Escape") CurrentState = GameState.Paused;
}

// =============== DRAW FUNCTIONS ===================
function drawSnake() {
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = (i === 0) ? "green" : "white";
        ctx.fillRect(snake[i].x, snake[i].y, box, box);

        ctx.strokeStyle = "red";
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }
}

function drawScore() {
    ctx.fillStyle = "blue";
    ctx.font = "40px Arial";
    ctx.fillText("Score: " + score, 2 * box, 1.5 * box);
}

// =================== GAME LOGIC ===================
function moveSnake() {   
    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    if (direction === "LEFT") {snakeX -= box; left.play();}
    if (direction === "UP") {snakeY -= box; up.play();}
    if (direction === "RIGHT") {snakeX += box; right.play();}
    if (direction === "DOWN") {snakeY += box; down.play()};

    // Eat food
    if (snakeX === food.x && snakeY === food.y) {
        score++;
        eat.play();
        food = {
            x: Math.floor(Math.random() * 17 + 1) * box,
            y: Math.floor(Math.random() * 15 + 3) * box
        };
    } else {
        snake.pop();
    }

    const newHead = { x: snakeX, y: snakeY };
    snake.unshift(newHead);
}

function checkBoundaries(){
    if(snake[0].x <box || snake[0].x > 17 * box || snake[0].y < 3 * box || snake[0].y > 17 * box){
        CurrentState = GameState.Gameover;
        dead.play();
    }    
}

// =================== GAME LOOP ===================
function gameLoop() {    
    ctx.clearRect(0, 0, cvs.width, cvs.height);

    ctx.drawImage(ground, 0, 0);
    ctx.drawImage(foodImg, food.x, food.y);

    drawSnake();
    drawScore();

    if(CurrentState == GameState.Idle){
        Xposition = 0
        Yposition = cvs.height / 2
        startScreen("ENTER = Start, ESCAPE = Pause ", Xposition, Yposition);
    }
    
    if(CurrentState == GameState.Playing) moveSnake();
    
    checkBoundaries();
    
    checkGameOver();    
}

// START SCREEN MESSAGE
function startScreen(message, x, y){
    ctx.fillStyle = "red";
    ctx.font = "40 Changa One";
    ctx.fillText(message, x, y)
}

// ============ START GAME ===================
start = setInterval(gameLoop, 180);

//============= GAMEOVER / PAUSED=====================

function checkGameOver(){      
    if(CurrentState == GameState.Paused) clearInterval(start)

    if(CurrentState == GameState.Gameover){
        //reset ui
        score = 0;
        lives = 4;
        document.removeEventListener("keydown", directionControl)
        clearInterval(start)  
    }

    for(let i = 0; i < snake.length; i++){
        if(snake[0].x == snake[i+1].x  && snake[0].y == snake[i+1].y){
            dead.play();
            CurrentState = GameState.Gameover;
        }
    }   

}