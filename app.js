const board = document.querySelector('.board');
const blockSize = 40;
let buttonstrt = document.querySelector('.start-btn');
let strtgame = document.querySelector('.start-game');
let modal = document.querySelector('.modal');
let restartbtn = document.querySelector('.restart-btn');
let restrtgame = document.querySelector('.restart-game');
let scoreelement = document.querySelector('#score');
let highscorelement = document.querySelector('#highscore');
let timeelement = document.querySelector('#time');

let cols = Math.floor(board.clientWidth / blockSize);
let rows = Math.floor(board.clientHeight / blockSize);
let food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }
let blocks = []
let highscore = localStorage.getItem('highscore') || 0;
let score = 0;
let time = `00:00`;
highscorelement.textContent = highscore;

// 🚨 GLOBAL INTERVAL HERE
let interval;

let snake = [{
    x: 1, y: 3
},
{
    x: 1, y: 4
},
{
    x: 1, y: 5
}]

for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
        let block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        blocks[`${i}-${j}`] = block;

    }

}

let direction = "right";

addEventListener('keydown', (event) => {
    if (event.key === "ArrowLeft") {
        direction = "left"
    } else if (event.key === "ArrowRight") {
        direction = "right"
    }
    else if (event.key === "ArrowUp") {
        direction = "up"
    }
    else if (event.key === "ArrowDown") {
        direction = "down"
    }
});

function render() {
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    });
}



// ------------------------
// START BUTTON LOGIC FIXED
// ------------------------

buttonstrt.addEventListener('click', () => {

    modal.style.display = 'none';

    //  FIX: stop old interval
    clearInterval(interval);
    let timerinterval = setInterval(() => {
        let [mins, secs] = time.split(':').map(Number);
        if (secs === 59) {
            mins++;
            secs = 0;
        } else {
            secs++;
        }
        let mm = String(mins).padStart(2, "0");
        let ss = String(secs).padStart(2, "0");

        time = `${mm}:${ss}`;
        timeelement.textContent = time;


    }, 1000);
    interval = setInterval(() => {

        snake.forEach(segment => {
            blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
        });

        blocks[`${food.x}-${food.y}`].classList.add("food");

        let head = { x: snake[0].x, y: snake[0].y };

        if (direction === "left") head = { x: snake[0].x, y: snake[0].y - 1 };
        else if (direction === "right") head = { x: snake[0].x, y: snake[0].y + 1 };
        else if (direction === "up") head = { x: snake[0].x - 1, y: snake[0].y };
        else if (direction === "down") head = { x: snake[0].x + 1, y: snake[0].y };

        if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
            clearInterval(interval);
            modal.style.display = 'flex';
            restrtgame.style.display = 'flex';
            strtgame.style.display = 'none';
            return;
        }

        if (head.x === food.x && head.y === food.y) {

            snake.unshift(head);

            blocks[`${food.x}-${food.y}`].classList.remove("food");

            food = {
                x: Math.floor(Math.random() * rows),
                y: Math.floor(Math.random() * cols)
            };

            blocks[`${food.x}-${food.y}`].classList.add("food");

            score += 10;
            scoreelement.textContent = score;

            if (score > highscore) {
                highscore = score;
                localStorage.setItem('highscore', highscore);
            }

        } else {
            snake.unshift(head);
            snake.pop();
        }

        render();

    }, 200);
});




// ------------------------
// RESTART BUTTON LOGIC FIXED
// ------------------------

restartbtn.addEventListener('click', () => {

    modal.style.display = 'none';

    blocks[`${food.x}-${food.y}`].classList.remove("food");
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    });
    score = 0;
    scoreelement.textContent = score;
    time = `00:00`;
    timeelement.textContent = time;
    highscorelement.textContent = highscore;
    direction = "right";

    snake = [
        { x: 1, y: 3 },
        { x: 1, y: 4 },
        { x: 1, y: 5 }
    ];

    food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }

    // 🚨 FIX: STOP previous interval
    clearInterval(interval);

    interval = setInterval(() => {

        snake.forEach(segment => {
            blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
        });

        blocks[`${food.x}-${food.y}`].classList.add("food");

        let head = { x: snake[0].x, y: snake[0].y };

        if (direction === "left") head = { x: snake[0].x, y: snake[0].y - 1 };
        else if (direction === "right") head = { x: snake[0].x, y: snake[0].y + 1 };
        else if (direction === "up") head = { x: snake[0].x - 1, y: snake[0].y };
        else if (direction === "down") head = { x: snake[0].x + 1, y: snake[0].y };

        if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
            clearInterval(interval);
            modal.style.display = 'flex';
            restrtgame.style.display = 'flex';
            strtgame.style.display = 'none';
            return;
        }

        if (head.x === food.x && head.y === food.y) {

            snake.unshift(head);

            blocks[`${food.x}-${food.y}`].classList.remove("food");

            food = {
                x: Math.floor(Math.random() * rows),
                y: Math.floor(Math.random() * cols)
            };

            blocks[`${food.x}-${food.y}`].classList.add("food");
            score += 10;
            scoreelement.textContent = score;

            if (score > highscore) {
                highscore = score;
                localStorage.setItem('highscore', highscore);
            }

        } else {
            snake.unshift(head);
            snake.pop();
        }

        render();

    }, 200);
});
