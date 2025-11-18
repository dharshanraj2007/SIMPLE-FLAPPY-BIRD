const bird = document.getElementById('bird');
const gameContainer = document.getElementById('game-container');
const scoreDisplay = document.getElementById('score');
const highScoreDisplay = document.getElementById('high-score');
const gameOverDisplay = document.getElementById('game-over');
const finalScoreDisplay = document.getElementById('final-score');
const restartButton = document.getElementById('restart');

let birdY = 250;
let birdVelocity = 0;
let gravity = 0.6;
let jumpStrength = -10;
let pipes = [];
let score = 0;
let highScore = localStorage.getItem('flappyBirdHighScore') || 0;
let gameRunning = true;

highScoreDisplay.textContent = 'High Score: ' + highScore;

function jump() {
    if (gameRunning) {
        birdVelocity = jumpStrength;
    }
}

function createPipe() {
    const pipeTop = document.createElement('div');
    const pipeBottom = document.createElement('div');
    const gap = 150;
    const pipeHeight = Math.random() * 300 + 50;

    pipeTop.className = 'pipe pipe-top';
    pipeTop.style.height = pipeHeight + 'px';
    pipeTop.style.right = '-60px';

    pipeBottom.className = 'pipe';
    pipeBottom.style.height = (600 - pipeHeight - gap) + 'px';
    pipeBottom.style.right = '-60px';

    gameContainer.appendChild(pipeTop);
    gameContainer.appendChild(pipeBottom);

    pipes.push({ top: pipeTop, bottom: pipeBottom, x: 400 });
}

function movePipes() {
    pipes.forEach((pipe, index) => {
        pipe.x -= 2;
        pipe.top.style.right = (400 - pipe.x) + 'px';
        pipe.bottom.style.right = (400 - pipe.x) + 'px';

        if (pipe.x < -60) {
            pipe.top.remove();
            pipe.bottom.remove();
            pipes.splice(index, 1);
            score++;
            scoreDisplay.textContent = score;
        }

        // Collision detection
        if (pipe.x < 84 && pipe.x > 16) {
            if (birdY < pipe.top.offsetHeight || birdY + 24 > 600 - pipe.bottom.offsetHeight) {
                gameOver();
            }
        }
    });
}

function gameOver() {
    gameRunning = false;
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('flappyBirdHighScore', highScore);
        highScoreDisplay.textContent = 'High Score: ' + highScore;
    }
    finalScoreDisplay.textContent = 'Score: ' + score;
    gameOverDisplay.style.display = 'block';
}

function restartGame() {
    birdY = 250;
    birdVelocity = 0;
    pipes.forEach(pipe => {
        pipe.top.remove();
        pipe.bottom.remove();
    });
    pipes = [];
    score = 0;
    scoreDisplay.textContent = score;
    gameOverDisplay.style.display = 'none';
    gameRunning = true;
}

function gameLoop() {
    if (gameRunning) {
        birdVelocity += gravity;
        birdY += birdVelocity;
        bird.style.top = birdY + 'px';

        if (birdY > 576 || birdY < 0) {
            gameOver();
        }

        movePipes();

        if (pipes.length === 0 || pipes[pipes.length - 1].x < 200) {
            createPipe();
        }
    }
    requestAnimationFrame(gameLoop);
}

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        jump();
    }
});

document.addEventListener('click', jump);

restartButton.addEventListener('click', restartGame);

gameLoop();
