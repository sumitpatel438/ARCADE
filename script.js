// Selecting DOM Elements
const iframe = document.getElementById('game-iframe');
const titleElement = document.getElementById('active-game-title');
const container = document.getElementById('game-container');
const fullscreenBtn = document.getElementById('fullscreen-btn');
const gameCards = document.querySelectorAll('.game-card');
const loader = document.getElementById('game-loader');
const categoryButtons = document.querySelectorAll('.category-tab');

// 1. Local Offline Source Code for Tic-Tac-Toe (O X Game)
const ticTacToeSource = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: sans-serif; }
        body { background-color: #0d0e12; color: #fff; display: flex; flex-direction: column; justify-content: center; align-items: center; min-height: 100vh; padding: 10px; }
        .status { font-size: 1.4rem; margin-bottom: 1.5rem; font-weight: bold; color: #8a8d98; }
        .status span { color: #00ffaa; }
        .board { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; background-color: #222531; padding: 10px; border-radius: 12px; margin-bottom: 1.5rem; max-width: 320px; width: 100%; }
        .cell { aspect-ratio: 1; background-color: #181a21; border: none; border-radius: 8px; font-size: 2.5rem; font-weight: bold; color: #fff; cursor: pointer; display: flex; justify-content: center; align-items: center; transition: background 0.2s; }
        .cell:hover { background-color: #1f222d; }
        .cell.x { color: #00ffaa; }
        .cell.o { color: #ff3366; }
        .cell.winning { background-color: #1f3d33; }
        .btn-reset { background-color: transparent; border: 2px solid #00ffaa; color: #00ffaa; padding: 0.6rem 2rem; font-size: 1rem; font-weight: bold; border-radius: 20px; cursor: pointer; transition: all 0.3s; }
        .btn-reset:hover { background-color: #00ffaa; color: #000; }
    </style>
</head>
<body>
    <div class="status" id="status">Turn: <span id="current-player">X</span></div>
    <div class="board" id="board">
        <button class="cell" data-index="0"></button>
        <button class="cell" data-index="1"></button>
        <button class="cell" data-index="2"></button>
        <button class="cell" data-index="3"></button>
        <button class="cell" data-index="4"></button>
        <button class="cell" data-index="5"></button>
        <button class="cell" data-index="6"></button>
        <button class="cell" data-index="7"></button>
        <button class="cell" data-index="8"></button>
    </div>
    <button class="btn-reset" id="reset">Restart Game</button>
    <script>
        const cells = document.querySelectorAll('.cell');
        const statusText = document.getElementById('status');
        const resetBtn = document.getElementById('reset');
        let currentPlayer = 'X';
        let state = ["", "", "", "", "", "", "", "", ""];
        let active = true;
        const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

        function clickCell(e) {
            const idx = e.target.getAttribute('data-index');
            if(state[idx] !== "" || !active) return;
            state[idx] = currentPlayer;
            e.target.textContent = currentPlayer;
            e.target.classList.add(currentPlayer.toLowerCase());
            
            let won = false;
            let winLine = [];
            for(let combo of wins) {
                if(state[combo[0]] && state[combo[0]] === state[combo[1]] && state[combo[1]] === state[combo[2]]) {
                    won = true;
                    winLine = combo;
                }
            }
            if(won) {
                statusText.innerHTML = "Player <span>" + currentPlayer + "</span> Wins!";
                winLine.forEach(i => cells[i].classList.add('winning'));
                active = false;
                return;
            }
            if(!state.includes("")) {
                statusText.textContent = "It's a Draw!";
                active = false;
                return;
            }
            currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
            statusText.innerHTML = "Turn: <span>" + currentPlayer + "</span>";
            statusText.querySelector('span').style.color = currentPlayer === 'X' ? '#00ffaa' : '#ff3366';
        }
        cells.forEach(c => c.addEventListener('click', clickCell));
        resetBtn.addEventListener('click', () => {
            state = ["", "", "", "", "", "", "", "", ""];
            active = true;
            currentPlayer = 'X';
            statusText.innerHTML = "Turn: <span>X</span>";
            cells.forEach(c => { c.textContent = ""; c.className = "cell"; });
        });
    </script>
</body>
</html>
`;

// 2. Local Offline Source Code for Retro Snake Game
const snakeSource = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: sans-serif; }
        body { background-color: #0d0e12; color: #fff; display: flex; flex-direction: column; justify-content: center; align-items: center; min-height: 100vh; overflow: hidden; }
        .score-board { font-size: 1.5rem; font-weight: bold; margin-bottom: 10px; color: #00ffaa; }
        canvas { background-color: #181a21; border: 2px solid #222531; border-radius: 8px; box-shadow: 0 8px 24px rgba(0,0,0,0.5); }
        .game-over { display: none; position: absolute; flex-direction: column; align-items: center; justify-content: center; background: rgba(13,14,18,0.9); top:0; left:0; width:100%; height:100%; }
        .game-over h2 { color: #ff3366; font-size: 2rem; margin-bottom: 10px; }
        .btn-restart { background: transparent; border: 2px solid #00ffaa; color: #00ffaa; padding: 0.5rem 1.5rem; font-weight: bold; border-radius: 20px; cursor: pointer; }
        .btn-restart:hover { background: #00ffaa; color: #000; }
    </style>
</head>
<body>
    <div class="score-board">Score: <span id="score">0</span></div>
    <canvas id="gameCanvas" width="380" height="380"></canvas>
    <div class="game-over" id="gameOverScreen">
        <h2>Game Over</h2>
        <button class="btn-restart" id="restartBtn">Play Again</button>
    </div>
    <script>
        const canvas = document.getElementById("gameCanvas");
        const ctx = canvas.getContext("2d");
        const scoreVal = document.getElementById("score");
        const gameOverScreen = document.getElementById("gameOverScreen");
        const restartBtn = document.getElementById("restartBtn");

        const grid = 20;
        let count = 0;
        let score = 0;
        let snake = { x: 160, y: 160, dx: grid, dy: 0, cells: [], maxCells: 4 };
        let apple = { x: 320, y: 320 };

        function getRandomInt(min, max) {
            return Math.floor(Math.random() * (max - min)) + min;
        }

        function resetGame() {
            snake.x = 160;
            snake.y = 160;
            snake.cells = [];
            snake.maxCells = 4;
            snake.dx = grid;
            snake.dy = 0;
            score = 0;
            scoreVal.textContent = score;
            gameOverScreen.style.display = "none";
            apple.x = getRandomInt(0, 19) * grid;
            apple.y = getRandomInt(0, 19) * grid;
        }

        function loop() {
            requestAnimationFrame(loop);
            if (++count < 6) return;
            count = 0;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            snake.x += snake.dx;
            snake.y += snake.dy;

            if (snake.x < 0) snake.x = canvas.width - grid;
            else if (snake.x >= canvas.width) snake.x = 0;
            if (snake.y < 0) snake.y = canvas.height - grid;
            else if (snake.y >= canvas.height) snake.y = 0;

            ctx.fillStyle = '#ff3366';
            ctx.fillRect(apple.x, apple.y, grid - 1, grid - 1);

            ctx.fillStyle = '#00ffaa';
            snake.cells.unshift({ x: snake.x, y: snake.y });

            if (snake.cells.length > snake.maxCells) {
                snake.cells.pop();
            }

            snake.cells.forEach(function(cell, index) {
                ctx.fillStyle = index === 0 ? '#00e699' : '#00ffaa';
                ctx.fillRect(cell.x, cell.y, grid - 1, grid - 1);

                if (cell.x === apple.x && cell.y === apple.y) {
                    snake.maxCells++;
                    score += 10;
                    scoreVal.textContent = score;
                    apple.x = getRandomInt(0, 19) * grid;
                    apple.y = getRandomInt(0, 19) * grid;
                }

                for (let i = index + 1; i < snake.cells.length; i++) {
                    if (cell.x === snake.cells[i].x && cell.y === snake.cells[i].y) {
                        gameOverScreen.style.display = "flex";
                        snake.dx = 0;
                        snake.dy = 0;
                    }
                }
            });
        }

        document.addEventListener('keydown', function(e) {
            if (e.which === 37 && snake.dx === 0) { snake.dx = -grid; snake.dy = 0; }
            else if (e.which === 38 && snake.dy === 0) { snake.dy = -grid; snake.dx = 0; }
            else if (e.which === 39 && snake.dx === 0) { snake.dx = grid; snake.dy = 0; }
            else if (e.which === 40 && snake.dy === 0) { snake.dy = grid; snake.dx = 0; }
        });

        restartBtn.addEventListener('click', resetGame);
        resetGame();
        requestAnimationFrame(loop);
    </script>
</body>
</html>
`;

// 3. Local Offline Source Code for 2048 Game
const twoZeroFourEightSource = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: sans-serif; }
        body { background-color: #0d0e12; color: #fff; display: flex; flex-direction: column; justify-content: center; align-items: center; min-height: 100vh; overflow: hidden; }
        .header { display: flex; justify-content: space-between; align-items: center; width: 320px; margin-bottom: 10px; }
        .score-box { background: #181a21; border: 1px solid #222531; padding: 5px 15px; border-radius: 6px; font-weight: bold; font-size: 1.1rem; color: #00ffaa; }
        .grid-container { width: 320px; height: 320px; background-color: #181a21; border: 4px solid #222531; border-radius: 8px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; padding: 10px; position: relative; }
        .tile { background-color: rgba(255, 255, 255, 0.05); border-radius: 6px; font-size: 1.5rem; font-weight: bold; display: flex; justify-content: center; align-items: center; transition: all 0.15s ease; color: #fff; }
        .tile[data-value="2"] { background-color: #2e303d; color: #eee; }
        .tile[data-value="4"] { background-color: #3b3d52; color: #eee; }
        .tile[data-value="8"] { background-color: #f2b179; color: #0d0e12; }
        .tile[data-value="16"] { background-color: #f59563; color: #0d0e12; }
        .tile[data-value="32"] { background-color: #f67c5f; color: #fff; }
        .tile[data-value="64"] { background-color: #f65e3b; color: #fff; }
        .tile[data-value="128"] { background-color: #edcf72; color: #0d0e12; box-shadow: 0 0 10px #edcf72; }
        .tile[data-value="256"] { background-color: #edcc61; color: #0d0e12; box-shadow: 0 0 12px #edcc61; }
        .tile[data-value="512"] { background-color: #edc850; color: #0d0e12; box-shadow: 0 0 15px #edc850; }
        .tile[data-value="1024"] { background-color: #edc53f; color: #0d0e12; box-shadow: 0 0 18px #edc53f; font-size: 1.25rem; }
        .tile[data-value="2048"] { background-color: #00ffaa; color: #0d0e12; box-shadow: 0 0 25px #00ffaa; font-size: 1.25rem; }
        .game-over { display: none; position: absolute; flex-direction: column; align-items: center; justify-content: center; background: rgba(13,14,18,0.9); top:0; left:0; width:100%; height:100%; border-radius: 8px; }
        .game-over h2 { color: #ff3366; font-size: 2rem; margin-bottom: 10px; }
        .btn-restart { background: transparent; border: 2px solid #00ffaa; color: #00ffaa; padding: 0.5rem 1.5rem; font-weight: bold; border-radius: 20px; cursor: pointer; }
        .btn-restart:hover { background: #00ffaa; color: #000; }
    </style>
</head>
<body>
    <div class="header">
        <div class="score-box">Score: <span id="score">0</span></div>
        <button class="btn-restart" id="restart">Restart</button>
    </div>
    <div class="grid-container" id="grid">
        <div class="game-over" id="gameOverScreen">
            <h2>Game Over</h2>
            <button class="btn-restart" id="gameover-restart">Play Again</button>
        </div>
    </div>
    <script>
        const gridContainer = document.getElementById("grid");
        const scoreText = document.getElementById("score");
        const restartBtn = document.getElementById("restart");
        const goRestartBtn = document.getElementById("gameover-restart");
        const goScreen = document.getElementById("gameOverScreen");
        
        let board = Array(16).fill(0);
        let score = 0;

        function init() {
            board = Array(16).fill(0);
            score = 0;
            scoreText.textContent = score;
            goScreen.style.display = "none";
            addRandomTile();
            addRandomTile();
            render();
        }

        function addRandomTile() {
            let empty = [];
            board.forEach((val, index) => { if(val === 0) empty.push(index); });
            if(empty.length > 0) {
                let randIndex = empty[Math.floor(Math.random() * empty.length)];
                board[randIndex] = Math.random() < 0.9 ? 2 : 4;
            }
        }

        function render() {
            const tiles = gridContainer.querySelectorAll(".tile");
            tiles.forEach(tile => tile.remove());
            board.forEach(value => {
                const el = document.createElement("div");
                el.className = "tile";
                if(value > 0) {
                    el.textContent = value;
                    el.setAttribute("data-value", value);
                }
                gridContainer.insertBefore(el, goScreen);
            });
        }

        function slideRow(row) {
            let filtered = row.filter(val => val !== 0);
            for(let i = 0; i < filtered.length - 1; i++) {
                if(filtered[i] === filtered[i+1]) {
                    filtered[i] *= 2;
                    score += filtered[i];
                    filtered[i+1] = 0;
                }
            }
            let shifted = filtered.filter(val => val !== 0);
            while(shifted.length < 4) shifted.push(0);
            return shifted;
        }

        function moveLeft() {
            let changed = false;
            for(let i = 0; i < 4; i++) {
                let startIdx = i * 4;
                let row = [board[startIdx], board[startIdx+1], board[startIdx+2], board[startIdx+3]];
                let newRow = slideRow(row);
                if(JSON.stringify(row) !== JSON.stringify(newRow)) changed = true;
                for(let j = 0; j < 4; j++) board[startIdx+j] = newRow[j];
            }
            return changed;
        }

        function rotateBoard() {
            let temp = [...board];
            for(let i=0; i<4; i++) {
                for(let j=0; j<4; j++) {
                    board[j*4 + (3-i)] = temp[i*4 + j];
                }
            }
        }

        function move(dir) {
            let changed = false;
            if(dir === "left") changed = moveLeft();
            else if(dir === "down") { rotateBoard(); changed = moveLeft(); rotateBoard(); rotateBoard(); rotateBoard(); }
            else if(dir === "right") { rotateBoard(); rotateBoard(); changed = moveLeft(); rotateBoard(); rotateBoard(); }
            else if(dir === "up") { rotateBoard(); rotateBoard(); rotateBoard(); changed = moveLeft(); rotateBoard(); }

            if(changed) {
                addRandomTile();
                scoreText.textContent = score;
                render();
                checkGameOver();
            }
        }

        function checkGameOver() {
            if (board.includes(0)) return;
            for(let i = 0; i < 4; i++) {
                for(let j = 0; j < 4; j++) {
                    let idx = i * 4 + j;
                    if(j < 3 && board[idx] === board[idx+1]) return;
                    if(i < 3 && board[idx] === board[idx+4]) return;
                }
            }
            goScreen.style.display = "flex";
        }

        document.addEventListener("keydown", e => {
            if(e.key === "ArrowLeft" || e.key.toLowerCase() === "a") move("left");
            else if(e.key === "ArrowRight" || e.key.toLowerCase() === "d") move("right");
            else if(e.key === "ArrowUp" || e.key.toLowerCase() === "w") move("up");
            else if(e.key === "ArrowDown" || e.key.toLowerCase() === "s") move("down");
        });

        restartBtn.addEventListener("click", init);
        goRestartBtn.addEventListener("click", init);
        init();
    </script>
</body>
</html>
`;

// 4. Local Offline Source Code for Tetris Game
const tetrisSource = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: sans-serif; }
        body { background-color: #0d0e12; color: #fff; display: flex; flex-direction: column; justify-content: center; align-items: center; min-height: 100vh; overflow: hidden; }
        .score-board { font-size: 1.3rem; font-weight: bold; margin-bottom: 10px; color: #00ffaa; display: flex; gap: 30px; }
        canvas { background-color: #181a21; border: 2px solid #222531; border-radius: 8px; box-shadow: 0 8px 24px rgba(0,0,0,0.5); }
        .game-over { display: none; position: absolute; flex-direction: column; align-items: center; justify-content: center; background: rgba(13,14,18,0.95); top:0; left:0; width:100%; height:100%; }
        .game-over h2 { color: #ff3366; font-size: 2rem; margin-bottom: 10px; }
        .btn-restart { background: transparent; border: 2px solid #00ffaa; color: #00ffaa; padding: 0.5rem 1.5rem; font-weight: bold; border-radius: 20px; cursor: pointer; }
        .btn-restart:hover { background: #00ffaa; color: #000; }
    </style>
</head>
<body>
    <div class="score-board">
        <div>Score: <span id="score">0</span></div>
        <div>Lines: <span id="lines">0</span></div>
    </div>
    <canvas id="tetrisCanvas" width="240" height="400"></canvas>
    <div class="game-over" id="gameOverScreen">
        <h2>Game Over</h2>
        <button class="btn-restart" id="restartBtn">Play Again</button>
    </div>
    <script>
        const canvas = document.getElementById("tetrisCanvas");
        const ctx = canvas.getContext("2d");
        const scoreVal = document.getElementById("score");
        const linesVal = document.getElementById("lines");
        const gameOverScreen = document.getElementById("gameOverScreen");
        const restartBtn = document.getElementById("restartBtn");

        const grid = 20;
        const cols = 12;
        const rows = 20;

        let board = Array(rows).fill().map(() => Array(cols).fill(0));
        let score = 0;
        let linesCleared = 0;
        let gameOver = false;
        let dropCounter = 0;
        let lastTime = 0;

        const colors = [
            null,
            '#00ffaa',
            '#ff3366',
            '#ff9933',
            '#3399ff',
            '#cc33ff',
            '#ffff33',
            '#00ffff'
        ];

        const shapes = [
            [],
            [[0,0,0,0],[1,1,1,1],[0,0,0,0],[0,0,0,0]],
            [[2,2],[2,2]],
            [[0,3,0],[3,3,3],[0,0,0]],
            [[0,4,4],[4,4,0],[0,0,0]],
            [[5,5,0],[0,5,5],[0,0,0]],
            [[6,0,0],[6,6,6],[0,0,0]],
            [[0,0,7],[7,7,7],[0,0,0]]
        ];

        let player = {
            pos: { x: 0, y: 0 },
            matrix: null,
            score: 0
        };

        function collide(board, player) {
            const [m, o] = [player.matrix, player.pos];
            for (let r = 0; r < m.length; ++r) {
                for (let c = 0; c < m[r].length; ++c) {
                    if (m[r][c] !== 0 &&
                       (board[r + o.y] &&
                        board[r + o.y][c + o.x]) !== 0) {
                        return true;
                    }
                }
            }
            return false;
        }

        function createMatrix(w, h) {
            const matrix = [];
            while (h--) {
                matrix.push(new Array(w).fill(0));
            }
            return matrix;
        }

        function drawMatrix(matrix, offset) {
            matrix.forEach((row, y) => {
                row.forEach((value, x) => {
                    if (value !== 0) {
                        ctx.fillStyle = colors[value];
                        ctx.fillRect((x + offset.x) * grid,
                                     (y + offset.y) * grid,
                                     grid - 1, grid - 1);
                    }
                });
            });
        }

        function draw() {
            ctx.fillStyle = '#181a21';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            drawMatrix(board, {x: 0, y: 0});
            drawMatrix(player.matrix, player.pos);
        }

        function merge(board, player) {
            player.matrix.forEach((row, y) => {
                row.forEach((value, x) => {
                    if (value !== 0) {
                        board[y + player.pos.y][x + player.pos.x] = value;
                    }
                });
            });
        }

        function playerDrop() {
            player.pos.y++;
            if (collide(board, player)) {
                player.pos.y--;
                merge(board, player);
                playerReset();
                arenaSweep();
            }
            dropCounter = 0;
        }

        function playerMove(dir) {
            player.pos.x += dir;
            if (collide(board, player)) {
                player.pos.x -= dir;
            }
        }

        function playerReset() {
            const pieces = 'IOTSZJL';
            const piece = pieces[pieces.length * Math.random() | 0];
            player.matrix = shapes['IOTSZJL'.indexOf(piece) + 1];
            player.pos.y = 0;
            player.pos.x = (board[0].length / 2 | 0) - (player.matrix[0].length / 2 | 0);
            if (collide(board, player)) {
                gameOver = true;
                gameOverScreen.style.display = "flex";
            }
        }

        function rotate(matrix, dir) {
            for (let y = 0; y < matrix.length; ++y) {
                for (let x = 0; x < y; ++x) {
                    [
                        matrix[x][y],
                        matrix[y][x],
                    ] = [
                        matrix[y][x],
                        matrix[x][y],
                    ];
                }
            }
            if (dir > 0) {
                matrix.forEach(row => row.reverse());
            } else {
                matrix.reverse();
            }
        }

        function playerRotate(dir) {
            const pos = player.pos.x;
            let offset = 1;
            rotate(player.matrix, dir);
            while (collide(board, player)) {
                player.pos.x += offset;
                offset = -(offset + (offset > 0 ? 1 : -1));
                if (offset > player.matrix[0].length) {
                    rotate(player.matrix, -dir);
                    player.pos.x = pos;
                    return;
                }
            }
        }

        function arenaSweep() {
            let rowCount = 1;
            outer: for (let y = board.length - 1; y > 0; --y) {
                for (let x = 0; x < board[y].length; ++x) {
                    if (board[y][x] === 0) {
                        continue outer;
                    }
                }
                const row = board.splice(y, 1)[0].fill(0);
                board.unshift(row);
                ++y;
                score += rowCount * 10;
                linesCleared++;
                rowCount *= 2;
            }
            scoreVal.textContent = score;
            linesVal.textContent = linesCleared;
        }

        function update(time = 0) {
            if (gameOver) return;
            const deltaTime = time - lastTime;
            lastTime = time;

            dropCounter += deltaTime;
            if (dropCounter > 1000) {
                playerDrop();
            }

            draw();
            requestAnimationFrame(update);
        }

        function resetGame() {
            board = createMatrix(cols, rows);
            score = 0;
            linesCleared = 0;
            scoreVal.textContent = score;
            linesVal.textContent = linesCleared;
            gameOver = false;
            gameOverScreen.style.display = "none";
            playerReset();
            update();
        }

        document.addEventListener('keydown', event => {
            if (gameOver) return;
            if (event.keyCode === 37) {
                playerMove(-1);
            } else if (event.keyCode === 39) {
                playerMove(1);
            } else if (event.keyCode === 40) {
                playerDrop();
            } else if (event.keyCode === 38) {
                playerRotate(1);
            }
        });

        restartBtn.addEventListener('click', resetGame);
        resetGame();
    </script>
</body>
</html>
`;

// 5. Local Offline Source Code for Pacman Game
const pacmanSource = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: sans-serif; }
        body { background-color: #0d0e12; color: #fff; display: flex; flex-direction: column; justify-content: center; align-items: center; min-height: 100vh; overflow: hidden; }
        .hud { display: flex; justify-content: space-between; align-items: center; width: 340px; margin-bottom: 10px; font-weight: bold; font-size: 1.1rem; color: #00ffaa; }
        canvas { background-color: #181a21; border: 2px solid #222531; border-radius: 8px; box-shadow: 0 8px 24px rgba(0,0,0,0.5); }
        .overlay { display: none; position: absolute; flex-direction: column; align-items: center; justify-content: center; background: rgba(13,14,18,0.95); top:0; left:0; width:100%; height:100%; }
        .overlay h2 { font-size: 2rem; margin-bottom: 10px; }
        .overlay.win h2 { color: #00ffaa; }
        .overlay.lose h2 { color: #ff3366; }
        .btn-restart { background: transparent; border: 2px solid #00ffaa; color: #00ffaa; padding: 0.5rem 1.5rem; font-weight: bold; border-radius: 20px; cursor: pointer; }
        .btn-restart:hover { background: #00ffaa; color: #000; }
    </style>
</head>
<body>
    <div class="hud">
        <div>Score: <span id="score">0</span></div>
        <div>Lives: <span id="lives">3</span></div>
    </div>
    <canvas id="pacmanCanvas" width="340" height="340"></canvas>
    <div class="overlay" id="endScreen">
        <h2 id="endMessage">Game Over</h2>
        <button class="btn-restart" id="restartBtn">Play Again</button>
    </div>
    <script>
        const canvas = document.getElementById("pacmanCanvas");
        const ctx = canvas.getContext("2d");
        const scoreVal = document.getElementById("score");
        const livesVal = document.getElementById("lives");
        const endScreen = document.getElementById("endScreen");
        const endMsg = document.getElementById("endMessage");
        const restartBtn = document.getElementById("restartBtn");

        const grid = 20;
        const rows = 17;
        const cols = 17;

        let map = [
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
            [1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],
            [1,0,1,1,0,1,1,0,1,0,1,1,0,1,1,0,1],
            [1,0,1,1,0,1,1,0,1,0,1,1,0,1,1,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,1,1,0,1,0,1,1,1,0,1,0,1,1,0,1],
            [1,0,0,0,0,1,0,0,1,0,0,1,0,0,0,0,1],
            [1,1,1,1,0,1,1,2,1,2,1,1,0,1,1,1,1],
            [2,2,2,1,0,1,2,2,2,2,2,1,0,1,2,2,2],
            [1,1,1,1,0,1,2,1,1,1,2,1,0,1,1,1,1],
            [1,0,0,0,0,2,2,1,2,1,2,2,0,0,0,0,1],
            [1,0,1,1,0,1,0,1,1,1,0,1,0,1,1,0,1],
            [1,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,1],
            [1,1,0,1,0,1,0,1,1,1,0,1,0,1,0,1,1],
            [1,0,0,0,0,1,0,0,1,0,0,1,0,0,0,0,1],
            [1,0,1,1,1,1,1,0,1,0,1,1,1,1,1,0,1],
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
        ];

        let score = 0;
        let lives = 3;
        let pacman = { x: 8, y: 12, dx: 0, dy: 0, nextDx: 0, nextDy: 0, mouth: 0.2, dir: 0 };
        let ghosts = [
            { x: 8, y: 8, color: '#ff3366', dx: 1, dy: 0 },
            { x: 7, y: 8, color: '#cc33ff', dx: -1, dy: 0 },
            { x: 9, y: 8, color: '#00ffff', dx: 0, dy: -1 }
        ];

        let active = true;

        function drawMap() {
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    if (map[r][c] === 1) {
                        ctx.fillStyle = '#222531';
                        ctx.fillRect(c * grid, r * grid, grid, grid);
                    } else if (map[r][c] === 0) {
                        ctx.fillStyle = '#ffcc00';
                        ctx.beginPath();
                        ctx.arc(c * grid + grid/2, r * grid + grid/2, 3, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }
            }
        }

        function drawPacman() {
            ctx.fillStyle = '#ffff00';
            ctx.beginPath();
            let angle = pacman.mouth * Math.PI;
            let rot = pacman.dir * (Math.PI / 2);
            ctx.arc(
                pacman.x * grid + grid/2,
                pacman.y * grid + grid/2,
                8,
                angle + rot,
                (2 * Math.PI - angle) + rot
            );
            ctx.lineTo(pacman.x * grid + grid/2, pacman.y * grid + grid/2);
            ctx.fill();
        }

        function drawGhosts() {
            ghosts.forEach(g => {
                ctx.fillStyle = g.color;
                ctx.beginPath();
                ctx.arc(g.x * grid + grid/2, g.y * grid + grid/2 - 2, 7, Math.PI, 0, false);
                ctx.lineTo(g.x * grid + grid/2 + 7, g.y * grid + grid/2 + 8);
                ctx.lineTo(g.x * grid + grid/2 - 7, g.y * grid + grid/2 + 8);
                ctx.closePath();
                ctx.fill();

                // Eyes
                ctx.fillStyle = '#fff';
                ctx.beginPath();
                ctx.arc(g.x * grid + grid/2 - 3, g.y * grid + grid/2 - 2, 2.5, 0, Math.PI*2);
                ctx.arc(g.x * grid + grid/2 + 3, g.y * grid + grid/2 - 2, 2.5, 0, Math.PI*2);
                ctx.fill();
            });
        }

        function checkWin() {
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    if (map[r][c] === 0) return false;
                }
            }
            return true;
        }

        function moveEntities() {
            // Apply next turn queued direction
            if (pacman.nextDx !== 0 || pacman.nextDy !== 0) {
                let checkX = pacman.x + pacman.nextDx;
                let checkY = pacman.y + pacman.nextDy;
                if (map[checkY] && map[checkY][checkX] !== 1) {
                    pacman.dx = pacman.nextDx;
                    pacman.dy = pacman.nextDy;
                    if (pacman.dx === 1) pacman.dir = 0;
                    if (pacman.dy === 1) pacman.dir = 1;
                    if (pacman.dx === -1) pacman.dir = 2;
                    if (pacman.dy === -1) pacman.dir = 3;
                }
            }

            // Move Pacman
            let nextX = pacman.x + pacman.dx;
            let nextY = pacman.y + pacman.dy;

            if (map[nextY] && map[nextY][nextX] !== 1) {
                pacman.x = nextX;
                pacman.y = nextY;
                pacman.mouth = pacman.mouth === 0.2 ? 0.05 : 0.2;
            }

            // Eat Dot
            if (map[pacman.y][pacman.x] === 0) {
                map[pacman.y][pacman.x] = 2;
                score += 10;
                scoreVal.textContent = score;
                if (checkWin()) {
                    active = false;
                    endMsg.textContent = "You Win!";
                    endScreen.className = "overlay win";
                    endScreen.style.display = "flex";
                }
            }

            // Move Ghosts
            ghosts.forEach(g => {
                let options = [];
                const dirs = [{x:1, y:0}, {x:-1, y:0}, {x:0, y:1}, {x:0, y:-1}];
                dirs.forEach(d => {
                    let gx = g.x + d.x;
                    let gy = g.y + d.y;
                    // Do not choose opposite of current moving direction directly
                    if (map[gy] && map[gy][gx] !== 1 && !(d.x === -g.dx && d.y === -g.dy)) {
                        options.push(d);
                    }
                });
                
                if (options.length === 0) {
                    g.dx = -g.dx; g.dy = -g.dy;
                } else {
                    let finalDir = options[Math.floor(Math.random() * options.length)];
                    g.dx = finalDir.x;
                    g.dy = finalDir.y;
                }
                g.x += g.dx;
                g.y += g.dy;

                // Handle collision
                if (g.x === pacman.x && g.y === pacman.y) {
                    lives--;
                    livesVal.textContent = lives;
                    if (lives <= 0) {
                        active = false;
                        endMsg.textContent = "Game Over";
                        endScreen.className = "overlay lose";
                        endScreen.style.display = "flex";
                    } else {
                        // Reset starting positions
                        pacman.x = 8; pacman.y = 12; pacman.dx = 0; pacman.dy = 0;
                    }
                }
            });
        }

        let loopCount = 0;
        function update() {
            if (!active) return;
            loopCount++;
            if (loopCount % 3 === 0) { // Set frame logic pacing for retro execution
                moveEntities();
            }
            ctx.clearRect(0,0,canvas.width,canvas.height);
            drawMap();
            drawPacman();
            drawGhosts();
            requestAnimationFrame(update);
        }

        document.addEventListener('keydown', e => {
            if (e.keyCode === 37) { pacman.nextDx = -1; pacman.nextDy = 0; }
            else if (e.keyCode === 38) { pacman.nextDx = 0; pacman.nextDy = -1; }
            else if (e.keyCode === 39) { pacman.nextDx = 1; pacman.nextDy = 0; }
            else if (e.keyCode === 40) { pacman.nextDx = 0; pacman.nextDy = 1; }
        });

        restartBtn.addEventListener('click', () => {
            map = [
                [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
                [1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],
                [1,0,1,1,0,1,1,0,1,0,1,1,0,1,1,0,1],
                [1,0,1,1,0,1,1,0,1,0,1,1,0,1,1,0,1],
                [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
                [1,0,1,1,0,1,0,1,1,1,0,1,0,1,1,0,1],
                [1,0,0,0,0,1,0,0,1,0,0,1,0,0,0,0,1],
                [1,1,1,1,0,1,1,2,1,2,1,1,0,1,1,1,1],
                [2,2,2,1,0,1,2,2,2,2,2,1,0,1,2,2,2],
                [1,1,1,1,0,1,2,1,1,1,2,1,0,1,1,1,1],
                [1,0,0,0,0,2,2,1,2,1,2,2,0,0,0,0,1],
                [1,0,1,1,0,1,0,1,1,1,0,1,0,1,1,0,1],
                [1,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,1],
                [1,1,0,1,0,1,0,1,1,1,0,1,0,1,0,1,1],
                [1,0,0,0,0,1,0,0,1,0,0,1,0,0,0,0,1],
                [1,0,1,1,1,1,1,0,1,0,1,1,1,1,1,0,1],
                [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
            ];
            score = 0;
            lives = 3;
            scoreVal.textContent = score;
            livesVal.textContent = lives;
            pacman = { x: 8, y: 12, dx: 0, dy: 0, nextDx: 0, nextDy: 0, mouth: 0.2, dir: 0 };
            ghosts = [
                { x: 8, y: 8, color: '#ff3366', dx: 1, dy: 0 },
                { x: 7, y: 8, color: '#cc33ff', dx: -1, dy: 0 },
                { x: 9, y: 8, color: '#00ffff', dx: 0, dy: -1 }
            ];
            active = true;
            endScreen.style.display = "none";
            update();
        });

        update();
    </script>
</body>
</html>
`;

/**
 * Loads a specified game into the iframe
 * @param {string} name - Name of the game
 * @param {string} url - URL of the HTML5 browser game
 */
function loadGame(name, url) {
    // Show loader while loading new game content
    loader.classList.remove('hidden');
    titleElement.textContent = `Playing: ${name}`;

    if (url === 'local-tictactoe') {
        iframe.srcdoc = ticTacToeSource;
    } else if (url === 'local-snake') {
        iframe.srcdoc = snakeSource;
    } else if (url === 'local-2048') {
        iframe.srcdoc = twoZeroFourEightSource;
    } else if (url === 'local-tetris') {
        iframe.srcdoc = tetrisSource;
    } else if (url === 'local-pacman') {
        iframe.srcdoc = pacmanSource;
    } else {
        // Clear old inline content so that remote links render correctly
        iframe.removeAttribute('srcdoc');
        iframe.src = url;
    }
    
    // Smoothly scroll up to the game player viewport
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Hide the spinner and focus the game frame once loaded
iframe.addEventListener('load', () => {
    loader.classList.add('hidden');
    
    // Auto-focus frame elements immediately
    setTimeout(() => {
        try {
            iframe.contentWindow.focus();
        } catch (e) {
            iframe.focus();
        }
    }, 150);
});

// Attach event listeners to all game cards dynamically
gameCards.forEach(card => {
    card.addEventListener('click', () => {
        const name = card.getAttribute('data-name');
        const url = card.getAttribute('data-url');
        if (name && url) {
            loadGame(name, url);
        }
    });
});

// Category Filtering System
categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Toggle active button style
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filter = button.getAttribute('data-filter');

        // Show/Hide Game Cards
        gameCards.forEach(card => {
            const categories = card.getAttribute('data-categories') || '';
            if (filter === 'all' || categories.split(' ').includes(filter)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Fullscreen logic
fullscreenBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
        container.requestFullscreen().catch(err => {
            console.warn(`Fullscreen error: ${err.message}`);
        });
    } else {
        document.exitFullscreen();
    }
});

// FLAPPY BIRD is the default game loaded on page load for immediate playability
window.addEventListener('DOMContentLoaded', () => {
    loadGame('Flappy Bird', 'https://nebez.github.io/floppybird/');
});