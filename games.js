// Games JavaScript

// Category Filter
document.addEventListener('DOMContentLoaded', function() {
    setupCategoryFilters();
});

function setupCategoryFilters() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    const gameCards = document.querySelectorAll('.game-card');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active state
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter games
            const category = this.dataset.category;
            gameCards.forEach(card => {
                if (category === 'all' || card.dataset.category === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Open Game
function openGame(gameType) {
    const modal = document.getElementById('gameModal');
    const container = document.getElementById('gameContainer');
    
    // Clear previous game
    container.innerHTML = '';
    
    // Load game based on type
    switch(gameType) {
        case 'memory-match':
            loadMemoryMatch(container);
            break;
        case 'word-search':
            loadWordSearch(container);
            break;
        case 'number-sequence':
            loadNumberSequence(container);
            break;
        case 'color-memory':
            loadColorMemory(container);
            break;
        default:
            container.innerHTML = `
                <div style="text-align: center; padding: 4rem;">
                    <h2>🎮 ${gameType.replace('-', ' ').toUpperCase()}</h2>
                    <p style="margin: 2rem 0;">This game is coming soon!</p>
                    <button class="btn btn-primary" onclick="closeGame()">Close</button>
                </div>
            `;
    }
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Game
function closeGame() {
    const modal = document.getElementById('gameModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ===== MEMORY MATCH GAME =====
function loadMemoryMatch(container) {
    const emojis = ['🌸', '🌺', '🌻', '🌷', '🌹', '🏵️', '🌼', '🌿'];
    let cards = [...emojis, ...emojis];
    cards = cards.sort(() => Math.random() - 0.5);
    
    let flippedCards = [];
    let matchedPairs = 0;
    let moves = 0;
    let timer = 0;
    let timerInterval;
    
    container.innerHTML = `
        <div class="memory-game">
            <h2>🧠 Memory Match Game</h2>
            <p style="text-align: center; color: #6C757D; margin-bottom: 2rem;">
                Find all matching pairs of flowers!
            </p>
            <div class="game-info">
                <div class="game-info-item">
                    <div class="game-info-label">Moves</div>
                    <div class="game-info-value" id="moves">0</div>
                </div>
                <div class="game-info-item">
                    <div class="game-info-label">Pairs Found</div>
                    <div class="game-info-value" id="pairs">0/8</div>
                </div>
                <div class="game-info-item">
                    <div class="game-info-label">Time</div>
                    <div class="game-info-value" id="timer">0:00</div>
                </div>
            </div>
            <div class="memory-grid" id="memoryGrid"></div>
            <div class="game-controls">
                <button class="btn btn-secondary" onclick="resetMemoryGame()">New Game</button>
            </div>
        </div>
    `;
    
    const grid = document.getElementById('memoryGrid');
    
    // Create cards
    cards.forEach((emoji, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.emoji = emoji;
        card.dataset.index = index;
        card.innerHTML = `
            <div class="memory-card-back">❓</div>
            <div class="memory-card-front">${emoji}</div>
        `;
        card.addEventListener('click', () => flipCard(card));
        grid.appendChild(card);
    });
    
    // Start timer
    timerInterval = setInterval(() => {
        timer++;
        const minutes = Math.floor(timer / 60);
        const seconds = timer % 60;
        document.getElementById('timer').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }, 1000);
    
    function flipCard(card) {
        if (flippedCards.length === 2 || card.classList.contains('flipped') || card.classList.contains('matched')) {
            return;
        }
        
        card.classList.add('flipped');
        flippedCards.push(card);
        
        if (flippedCards.length === 2) {
            moves++;
            document.getElementById('moves').textContent = moves;
            
            const [card1, card2] = flippedCards;
            if (card1.dataset.emoji === card2.dataset.emoji) {
                // Match found
                setTimeout(() => {
                    card1.classList.add('matched');
                    card2.classList.add('matched');
                    matchedPairs++;
                    document.getElementById('pairs').textContent = `${matchedPairs}/8`;
                    flippedCards = [];
                    
                    // Check if game is won
                    if (matchedPairs === 8) {
                        clearInterval(timerInterval);
                        setTimeout(() => {
                            alert(`🎉 Congratulations! You won!\n\nMoves: ${moves}\nTime: ${document.getElementById('timer').textContent}`);
                        }, 500);
                    }
                }, 500);
            } else {
                // No match
                setTimeout(() => {
                    card1.classList.remove('flipped');
                    card2.classList.remove('flipped');
                    flippedCards = [];
                }, 1000);
            }
        }
    }
    
    window.resetMemoryGame = function() {
        clearInterval(timerInterval);
        loadMemoryMatch(container);
    };
}

// ===== WORD SEARCH GAME =====
function loadWordSearch(container) {
    const words = ['HAPPY', 'SMILE', 'PEACE', 'LOVE', 'HOPE', 'CARE'];
    const gridSize = 10;
    let grid = Array(gridSize).fill().map(() => Array(gridSize).fill(''));
    let foundWords = [];
    
    // Place words in grid
    words.forEach(word => {
        let placed = false;
        while (!placed) {
            const direction = Math.random() > 0.5 ? 'horizontal' : 'vertical';
            const row = Math.floor(Math.random() * gridSize);
            const col = Math.floor(Math.random() * gridSize);
            
            if (direction === 'horizontal' && col + word.length <= gridSize) {
                let canPlace = true;
                for (let i = 0; i < word.length; i++) {
                    if (grid[row][col + i] !== '' && grid[row][col + i] !== word[i]) {
                        canPlace = false;
                        break;
                    }
                }
                if (canPlace) {
                    for (let i = 0; i < word.length; i++) {
                        grid[row][col + i] = word[i];
                    }
                    placed = true;
                }
            } else if (direction === 'vertical' && row + word.length <= gridSize) {
                let canPlace = true;
                for (let i = 0; i < word.length; i++) {
                    if (grid[row + i][col] !== '' && grid[row + i][col] !== word[i]) {
                        canPlace = false;
                        break;
                    }
                }
                if (canPlace) {
                    for (let i = 0; i < word.length; i++) {
                        grid[row + i][col] = word[i];
                    }
                    placed = true;
                }
            }
        }
    });
    
    // Fill empty cells with random letters
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            if (grid[i][j] === '') {
                grid[i][j] = letters[Math.floor(Math.random() * letters.length)];
            }
        }
    }
    
    container.innerHTML = `
        <div class="word-search-game">
            <h2>🔤 Word Search</h2>
            <p style="text-align: center; color: #6C757D; margin-bottom: 1rem;">
                Find all the words in the grid!
            </p>
            <div class="word-list" id="wordList"></div>
            <div class="word-grid" id="wordGrid"></div>
            <div class="game-controls">
                <button class="btn btn-secondary" onclick="resetWordSearch()">New Game</button>
            </div>
        </div>
    `;
    
    // Display words to find
    const wordList = document.getElementById('wordList');
    words.forEach(word => {
        const wordItem = document.createElement('div');
        wordItem.className = 'word-item';
        wordItem.textContent = word;
        wordItem.dataset.word = word;
        wordList.appendChild(wordItem);
    });
    
    // Display grid
    const wordGrid = document.getElementById('wordGrid');
    grid.forEach((row, i) => {
        row.forEach((letter, j) => {
            const cell = document.createElement('div');
            cell.className = 'word-cell';
            cell.textContent = letter;
            cell.dataset.row = i;
            cell.dataset.col = j;
            wordGrid.appendChild(cell);
        });
    });
    
    window.resetWordSearch = function() {
        loadWordSearch(container);
    };
}

// ===== NUMBER SEQUENCE GAME =====
function loadNumberSequence(container) {
    let numbers = Array.from({length: 15}, (_, i) => i + 1);
    numbers = numbers.sort(() => Math.random() - 0.5);
    numbers.push(null); // Empty space
    
    let moves = 0;
    let startTime = Date.now();
    
    container.innerHTML = `
        <div class="number-game">
            <h2>🔢 Number Sequence</h2>
            <p style="text-align: center; color: #6C757D; margin-bottom: 1rem;">
                Arrange numbers from 1 to 15 in order!
            </p>
            <div class="game-info">
                <div class="game-info-item">
                    <div class="game-info-label">Moves</div>
                    <div class="game-info-value" id="numberMoves">0</div>
                </div>
            </div>
            <div class="number-grid" id="numberGrid"></div>
            <div class="game-controls">
                <button class="btn btn-secondary" onclick="resetNumberGame()">New Game</button>
            </div>
        </div>
    `;
    
    renderNumberGrid();
    
    function renderNumberGrid() {
        const grid = document.getElementById('numberGrid');
        grid.innerHTML = '';
        
        numbers.forEach((num, index) => {
            const tile = document.createElement('div');
            tile.className = num === null ? 'number-tile empty' : 'number-tile';
            tile.textContent = num || '';
            tile.dataset.index = index;
            
            if (num !== null) {
                tile.addEventListener('click', () => moveTile(index));
            }
            
            grid.appendChild(tile);
        });
    }
    
    function moveTile(index) {
        const emptyIndex = numbers.indexOf(null);
        const row = Math.floor(index / 4);
        const col = index % 4;
        const emptyRow = Math.floor(emptyIndex / 4);
        const emptyCol = emptyIndex % 4;
        
        // Check if adjacent
        if ((Math.abs(row - emptyRow) === 1 && col === emptyCol) ||
            (Math.abs(col - emptyCol) === 1 && row === emptyRow)) {
            // Swap
            [numbers[index], numbers[emptyIndex]] = [numbers[emptyIndex], numbers[index]];
            moves++;
            document.getElementById('numberMoves').textContent = moves;
            renderNumberGrid();
            
            // Check if solved
            if (isSolved()) {
                const time = Math.floor((Date.now() - startTime) / 1000);
                setTimeout(() => {
                    alert(`🎉 Congratulations! You solved it!\n\nMoves: ${moves}\nTime: ${time} seconds`);
                }, 300);
            }
        }
    }
    
    function isSolved() {
        for (let i = 0; i < 15; i++) {
            if (numbers[i] !== i + 1) return false;
        }
        return true;
    }
    
    window.resetNumberGame = function() {
        loadNumberSequence(container);
    };
}

// ===== COLOR MEMORY GAME =====
function loadColorMemory(container) {
    const colors = ['#FF6B9D', '#4A90E2', '#7CB342', '#FFA726', '#9C27B0', '#00BCD4'];
    let sequence = [];
    let playerSequence = [];
    let level = 1;
    
    container.innerHTML = `
        <div class="memory-game">
            <h2>🌈 Color Memory</h2>
            <p style="text-align: center; color: #6C757D; margin-bottom: 1rem;">
                Remember and repeat the color sequence!
            </p>
            <div class="game-info">
                <div class="game-info-item">
                    <div class="game-info-label">Level</div>
                    <div class="game-info-value" id="colorLevel">1</div>
                </div>
            </div>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; max-width: 400px; margin: 2rem auto;">
                ${colors.map((color, i) => `
                    <div class="color-tile" data-color="${i}" style="
                        aspect-ratio: 1;
                        background: ${color};
                        border-radius: 12px;
                        cursor: pointer;
                        transition: all 0.3s ease;
                    "></div>
                `).join('')}
            </div>
            <div class="game-controls">
                <button class="btn btn-primary" id="startColorGame">Start Game</button>
            </div>
        </div>
    `;
    
    const tiles = container.querySelectorAll('.color-tile');
    const startBtn = container.querySelector('#startColorGame');
    
    startBtn.addEventListener('click', startGame);
    
    tiles.forEach(tile => {
        tile.addEventListener('click', () => {
            if (sequence.length > 0 && playerSequence.length < sequence.length) {
                const colorIndex = parseInt(tile.dataset.color);
                playerSequence.push(colorIndex);
                flashTile(tile);
                
                // Check if correct
                const currentIndex = playerSequence.length - 1;
                if (playerSequence[currentIndex] !== sequence[currentIndex]) {
                    alert('❌ Wrong! Try again.');
                    resetGame();
                } else if (playerSequence.length === sequence.length) {
                    // Level complete
                    setTimeout(() => {
                        level++;
                        document.getElementById('colorLevel').textContent = level;
                        alert(`✅ Level ${level - 1} complete!`);
                        nextLevel();
                    }, 500);
                }
            }
        });
    });
    
    function startGame() {
        sequence = [];
        playerSequence = [];
        level = 1;
        document.getElementById('colorLevel').textContent = level;
        startBtn.textContent = 'Watch Carefully...';
        startBtn.disabled = true;
        nextLevel();
    }
    
    function nextLevel() {
        playerSequence = [];
        sequence.push(Math.floor(Math.random() * colors.length));
        playSequence();
    }
    
    function playSequence() {
        let i = 0;
        const interval = setInterval(() => {
            if (i < sequence.length) {
                flashTile(tiles[sequence[i]]);
                i++;
            } else {
                clearInterval(interval);
                startBtn.textContent = 'Your Turn!';
            }
        }, 800);
    }
    
    function flashTile(tile) {
        tile.style.transform = 'scale(1.1)';
        tile.style.boxShadow = '0 0 30px rgba(255, 255, 255, 0.8)';
        setTimeout(() => {
            tile.style.transform = 'scale(1)';
            tile.style.boxShadow = 'none';
        }, 400);
    }
    
    function resetGame() {
        sequence = [];
        playerSequence = [];
        level = 1;
        document.getElementById('colorLevel').textContent = level;
        startBtn.textContent = 'Start Game';
        startBtn.disabled = false;
    }
}

// Close modal on escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeGame();
    }
});
