let cvs = document.getElementById("canvas");
let ctx = cvs.getContext("2d");

document.addEventListener("keydown", handleKeyPress);


//globals
let ground, foodImg;


let score = 0;

let d;

let speed = 20;

let snake = [];
let box = 32;

snake[0] = {
    x: 9 * box,
    y: 10 * box
}

let food = {
    x: Math.floor(Math.random() * 17 + 1) * box,
    y: Math.floor(Math.random() * 15 + 3) * box
}


function gameLoop(){
    loadImages();
    drawBackground();
    drawFood();   
    drawSnake();
    drawScore();
    moveSnake();
}
let Timer = setInterval(gameLoop, 100);

function handleKeyPress(event){
    switch(event.keyCode){
        case 37: d ="LEFT";
        break;
        case 38: d = "UP";
        break;
        case 39: d = "RIGHT";
        break;
        case 40: d = "DOWN";
        break;
    }
}
function loadImages(){
    ground = new Image();
    ground.src = "img/ground.png";

    foodImg = new Image();
    foodImg.src = "img/food.png";
}

function drawBackground(){
    ctx.drawImage(ground, 0, 0);
}

function drawSnake(){
    for(let i = 0; i < snake.length; i++){
        ctx.fillStyle = (i == 0) ? "green": "white";
        ctx.fillRect(snake[i].x, snake[i].y, box, box);

        ctx.strokeStyle = "red";
        ctx.strokeRect(snake[i].x, snake[i].y, box, box)
    }
}

function drawFood(){
    ctx.drawImage(foodImg, food.x, food.y);
}

function drawScore(){
    ctx.fillStyle = "blue";
    ctx.font = "40px Changa One";
    ctx.fillText("score:"+ score , 12 * box, 1.6* box)
}

function checkCollision(newHead, array){
    //get old snake head
    let snakeX = snake[0].x;
    let snakeY = snake[0].y;
    
    for(let i = 0; i < snake.length; i++){
        if(newHead.x == snake[i].x){
            return true
        }
        return false;
    }
}


function moveSnake(){
    let snakeX = snake[0].x;
    let snakeY = snake[0].y;
    
    if(d == "LEFT" && d != "RIGHT"){     
        snakeX -= speed;       
    }else if(d == "RIGHT" && d != "LEFT"){
        snakeX += speed;
    }else if(d == "UP" && d != "DOWN"){
        snakeY -= speed;
    }else if(d == "DOWN" && d != "UP"){
        snakeY += speed;
    }

    if(snakeX == food.x || snakeY == food.y){
        score++;      
    
    }
}
