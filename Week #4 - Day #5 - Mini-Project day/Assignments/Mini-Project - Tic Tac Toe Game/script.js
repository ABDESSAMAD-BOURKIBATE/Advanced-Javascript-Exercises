// ====================================
// AI TIC TAC TOE - JAVASCRIPT GAME ENGINE
// Advanced Game Logic with Minimax AI
// ====================================

console.log("🎮 AI Tic Tac Toe - Loading Game Engine...");

// ====================================
// GAME CONSTANTS & CONFIGURATION
// ====================================

// Winning combinations for the board (0-8 indices)
const WIN_COMBOS = [
    [0, 1, 2], // Top row
    [3, 4, 5], // Middle row
    [6, 7, 8], // Bottom row
    [0, 3, 6], // Left column
    [1, 4, 7], // Middle column
    [2, 5, 8], // Right column
    [0, 4, 8], // Main diagonal
    [2, 4, 6]  // Anti-diagonal
];

// Game symbols
const SYMBOLS = {
    EMPTY: '',
    X: 'X',
    O: 'O'
};

// Game states
const GAME_STATES = {
    SETUP: 'setup',
    PLAYING: 'playing',
    GAME_OVER: 'game_over',
    AI_THINKING: 'ai_thinking'
};

// Difficulty levels
const DIFFICULTY = {
    EASY: 'easy',
    HARD: 'hard'
};

// ====================================
// GAME STATE MANAGEMENT
// ====================================
class GameState {
    constructor() {
        this.reset();
    }

    reset() {
        this.board = Array(9).fill(SYMBOLS.EMPTY);
        this.currentPlayer = SYMBOLS.X;
        this.playerSymbol = SYMBOLS.X;
        this.aiSymbol = SYMBOLS.O;
        this.difficulty = DIFFICULTY.EASY;
        this.gameState = GAME_STATES.SETUP;
        this.winner = null;
        this.winningCombination = null;
        this.scores = {
            player: 0,
            ai: 0,
            ties: 0
        };
        this.moveHistory = [];
        this.gameCount = 0;
    }

    // Get empty cells on the board
    getEmptyCells() {
        return this.board.map((cell, index) => cell === SYMBOLS.EMPTY ? index : null)
                        .filter(index => index !== null);
    }

    // Check if move is valid
    isValidMove(index) {
        return index >= 0 && index <= 8 && this.board[index] === SYMBOLS.EMPTY;
    }

    // Make a move on the board
    makeMove(index, symbol) {
        if (this.isValidMove(index)) {
            this.board[index] = symbol;
            this.moveHistory.push({ index, symbol, timestamp: Date.now() });
            return true;
        }
        return false;
    }

    // Undo last move (for AI planning)
    undoMove(index) {
        this.board[index] = SYMBOLS.EMPTY;
        this.moveHistory.pop();
    }

    // Switch current player
    switchPlayer() {
        this.currentPlayer = this.currentPlayer === SYMBOLS.X ? SYMBOLS.O : SYMBOLS.X;
    }

    // Check for winner
    checkWinner() {
        for (const combo of WIN_COMBOS) {
            const [a, b, c] = combo;
            if (this.board[a] && 
                this.board[a] === this.board[b] && 
                this.board[a] === this.board[c]) {
                this.winner = this.board[a];
                this.winningCombination = combo;
                this.gameState = GAME_STATES.GAME_OVER;
                return this.winner;
            }
        }

        // Check for tie
        if (this.getEmptyCells().length === 0) {
            this.winner = 'TIE';
            this.gameState = GAME_STATES.GAME_OVER;
            return 'TIE';
        }

        return null;
    }

    // Check if game is over
    isGameOver() {
        return this.gameState === GAME_STATES.GAME_OVER;
    }

    // Update scores
    updateScore(result) {
        if (result === this.playerSymbol) {
            this.scores.player++;
        } else if (result === this.aiSymbol) {
            this.scores.ai++;
        } else if (result === 'TIE') {
            this.scores.ties++;
        }
    }

    // Start new round (keep scores)
    newRound() {
        const oldScores = { ...this.scores };
        const oldDifficulty = this.difficulty;
        const oldPlayerSymbol = this.playerSymbol;
        const oldAiSymbol = this.aiSymbol;
        
        this.board = Array(9).fill(SYMBOLS.EMPTY);
        this.currentPlayer = SYMBOLS.X;
        this.gameState = GAME_STATES.PLAYING;
        this.winner = null;
        this.winningCombination = null;
        this.moveHistory = [];
        this.gameCount++;
        
        // Restore settings
        this.scores = oldScores;
        this.difficulty = oldDifficulty;
        this.playerSymbol = oldPlayerSymbol;
        this.aiSymbol = oldAiSymbol;
    }
}

// ====================================
// AI ALGORITHMS
// ====================================
class TicTacToeAI {
    constructor(gameState) {
        this.gameState = gameState;
    }

    // Easy AI - Random moves
    getEasyMove() {
        const emptyCells = this.gameState.getEmptyCells();
        if (emptyCells.length === 0) return null;
        
        const randomIndex = Math.floor(Math.random() * emptyCells.length);
        return emptyCells[randomIndex];
    }

    // Hard AI - Minimax algorithm
    getHardMove() {
        const emptyCells = this.gameState.getEmptyCells();
        if (emptyCells.length === 0) return null;
        
        // First move optimization - take center or corner
        if (emptyCells.length === 9) {
            return 4; // Center
        }
        
        if (emptyCells.length === 8) {
            // If center is taken, take a corner
            if (this.gameState.board[4] !== SYMBOLS.EMPTY) {
                const corners = [0, 2, 6, 8].filter(i => this.gameState.board[i] === SYMBOLS.EMPTY);
                return corners[Math.floor(Math.random() * corners.length)];
            }
        }

        // Use minimax for optimal play
        let bestScore = -Infinity;
        let bestMove = null;

        for (const move of emptyCells) {
            this.gameState.makeMove(move, this.gameState.aiSymbol);
            const score = this.minimax(0, false, -Infinity, Infinity);
            this.gameState.undoMove(move);

            if (score > bestScore) {
                bestScore = score;
                bestMove = move;
            }
        }

        return bestMove;
    }

    // Minimax algorithm with alpha-beta pruning
    minimax(depth, isMaximizing, alpha, beta) {
        const winner = this.checkGameEnd();
        
        if (winner !== null) {
            if (winner === this.gameState.aiSymbol) return 10 - depth;
            if (winner === this.gameState.playerSymbol) return depth - 10;
            return 0; // Tie
        }

        const emptyCells = this.gameState.getEmptyCells();
        
        if (isMaximizing) {
            let maxEval = -Infinity;
            for (const move of emptyCells) {
                this.gameState.makeMove(move, this.gameState.aiSymbol);
                const evaluation = this.minimax(depth + 1, false, alpha, beta);
                this.gameState.undoMove(move);
                
                maxEval = Math.max(maxEval, evaluation);
                alpha = Math.max(alpha, evaluation);
                
                if (beta <= alpha) break; // Alpha-beta pruning
            }
            return maxEval;
        } else {
            let minEval = Infinity;
            for (const move of emptyCells) {
                this.gameState.makeMove(move, this.gameState.playerSymbol);
                const evaluation = this.minimax(depth + 1, true, alpha, beta);
                this.gameState.undoMove(move);
                
                minEval = Math.min(minEval, evaluation);
                beta = Math.min(beta, evaluation);
                
                if (beta <= alpha) break; // Alpha-beta pruning
            }
            return minEval;
        }
    }

    // Check game end for minimax
    checkGameEnd() {
        for (const combo of WIN_COMBOS) {
            const [a, b, c] = combo;
            if (this.gameState.board[a] && 
                this.gameState.board[a] === this.gameState.board[b] && 
                this.gameState.board[a] === this.gameState.board[c]) {
                return this.gameState.board[a];
            }
        }

        if (this.gameState.getEmptyCells().length === 0) {
            return 'TIE';
        }

        return null;
    }

    // Get AI move based on difficulty
    getMove() {
        return this.gameState.difficulty === DIFFICULTY.EASY ? 
               this.getEasyMove() : this.getHardMove();
    }
}

// ====================================
// GAME CONTROLLER
// ====================================
class TicTacToeGame {
    constructor() {
        this.gameState = new GameState();
        this.ai = new TicTacToeAI(this.gameState);
        this.ui = new GameUI(this);
        this.setupEventListeners();
        
        console.log("✅ Game initialized successfully!");
    }

    // Setup all event listeners
    setupEventListeners() {
        // Symbol selection
        document.getElementById('chooseX').addEventListener('click', () => this.selectSymbol(SYMBOLS.X));
        document.getElementById('chooseO').addEventListener('click', () => this.selectSymbol(SYMBOLS.O));
        
        // Difficulty selection
        document.getElementById('easyMode').addEventListener('click', () => this.selectDifficulty(DIFFICULTY.EASY));
        document.getElementById('hardMode').addEventListener('click', () => this.selectDifficulty(DIFFICULTY.HARD));
        
        // Game controls
        document.getElementById('startGame').addEventListener('click', () => this.startGame());
        document.getElementById('restartGame').addEventListener('click', () => this.restartGame());
        document.getElementById('newGame').addEventListener('click', () => this.newGame());
        document.getElementById('backToSetup').addEventListener('click', () => this.backToSetup());
        
        // Modal controls
        document.getElementById('playAgain').addEventListener('click', () => this.playAgain());
        document.getElementById('changeSettings').addEventListener('click', () => this.changeSettings());
        
        // Board cell clicks
        const cells = document.querySelectorAll('.cell');
        cells.forEach((cell, index) => {
            cell.addEventListener('click', () => this.handleCellClick(index));
        });

        // Keyboard support
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
    }

    // Handle symbol selection
    selectSymbol(symbol) {
        this.gameState.playerSymbol = symbol;
        this.gameState.aiSymbol = symbol === SYMBOLS.X ? SYMBOLS.O : SYMBOLS.X;
        this.ui.updateSymbolButtons(symbol);
        
        console.log(`🎯 Player selected: ${symbol}, AI will be: ${this.gameState.aiSymbol}`);
    }

    // Handle difficulty selection
    selectDifficulty(difficulty) {
        this.gameState.difficulty = difficulty;
        this.ui.updateDifficultyButtons(difficulty);
        
        console.log(`🧠 Difficulty set to: ${difficulty}`);
    }

    // Start the game
    startGame() {
        console.log("🚀 Starting game...");
        console.log(`Player symbol: ${this.gameState.playerSymbol}`);
        console.log(`AI symbol: ${this.gameState.aiSymbol}`);
        
        this.gameState.gameState = GAME_STATES.PLAYING;
        this.gameState.currentPlayer = SYMBOLS.X;
        this.ui.showGameBoard();
        this.ui.updateGameStatus();
        this.ui.updateCurrentPlayer();
        
        console.log(`Current player: ${this.gameState.currentPlayer}`);
        console.log(`Game state: ${this.gameState.gameState}`);
        console.log("Initial board:", this.gameState.board);
        
        // If AI goes first (X), make AI move
        if (this.gameState.currentPlayer === this.gameState.aiSymbol) {
            console.log("🤖 AI goes first!");
            setTimeout(() => this.makeAIMove(), 500);
        } else {
            console.log("👤 Player goes first!");
        }
        
        console.log("✅ Game started successfully!");
    }

    // Handle cell click
    handleCellClick(index) {
        console.log(`🎯 Cell clicked: ${index}`);
        console.log(`Game state: ${this.gameState.gameState}`);
        console.log(`Current player: ${this.gameState.currentPlayer}`);
        console.log(`Player symbol: ${this.gameState.playerSymbol}`);
        
        if (this.gameState.gameState !== GAME_STATES.PLAYING) {
            console.log("❌ Game not in playing state");
            return;
        }
        if (this.gameState.currentPlayer !== this.gameState.playerSymbol) {
            console.log("❌ Not player's turn");
            return;
        }
        if (!this.gameState.isValidMove(index)) {
            console.log("❌ Invalid move");
            return;
        }

        console.log("✅ Making player move");
        this.makePlayerMove(index);
    }

    // Make player move
    makePlayerMove(index) {
        console.log(`🎮 Making move at index ${index} with symbol ${this.gameState.playerSymbol}`);
        const success = this.gameState.makeMove(index, this.gameState.playerSymbol);
        console.log(`Move success: ${success}`);
        console.log(`Board after move:`, this.gameState.board);
        
        if (success) {
            console.log("🎨 Updating board display");
            this.ui.updateBoard();
            this.ui.updateGameStatus();
            
            const winner = this.gameState.checkWinner();
            if (winner) {
                this.handleGameEnd(winner);
            } else {
                this.gameState.switchPlayer();
                this.ui.updateCurrentPlayer();
                
                // AI's turn
                setTimeout(() => this.makeAIMove(), 300);
            }
        }
    }

    // Make AI move
    async makeAIMove() {
        if (this.gameState.gameState !== GAME_STATES.PLAYING) return;
        if (this.gameState.currentPlayer !== this.gameState.aiSymbol) return;

        this.gameState.gameState = GAME_STATES.AI_THINKING;
        this.ui.showAIThinking();

        // Add thinking delay for better UX
        const thinkingTime = this.gameState.difficulty === DIFFICULTY.HARD ? 
                           Math.random() * 1000 + 500 : // 0.5-1.5s for hard
                           Math.random() * 500 + 200;   // 0.2-0.7s for easy

        await new Promise(resolve => setTimeout(resolve, thinkingTime));

        const aiMove = this.ai.getMove();
        
        if (aiMove !== null) {
            this.gameState.gameState = GAME_STATES.PLAYING;
            this.ui.hideAIThinking();
            
            const success = this.gameState.makeMove(aiMove, this.gameState.aiSymbol);
            
            if (success) {
                this.ui.updateBoard();
                this.ui.updateGameStatus();
                
                const winner = this.gameState.checkWinner();
                if (winner) {
                    this.handleGameEnd(winner);
                } else {
                    this.gameState.switchPlayer();
                    this.ui.updateCurrentPlayer();
                }
            }
        }
    }

    // Handle game end
    handleGameEnd(winner) {
        this.gameState.updateScore(winner);
        this.ui.updateScoreboard();
        
        if (winner !== 'TIE' && this.gameState.winningCombination) {
            this.ui.highlightWinningCells(this.gameState.winningCombination);
        }
        
        setTimeout(() => {
            this.ui.showGameOverModal(winner);
        }, 1000);
        
        console.log(`🏆 Game ended - Winner: ${winner}`);
    }

    // Restart current game
    restartGame() {
        this.gameState.newRound();
        this.ui.resetBoard();
        this.ui.updateGameStatus();
        this.ui.updateCurrentPlayer();
        this.ui.hideRestartButton();
        
        // If AI goes first, make AI move
        if (this.gameState.currentPlayer === this.gameState.aiSymbol) {
            setTimeout(() => this.makeAIMove(), 500);
        }
        
        console.log("🔄 Game restarted");
    }

    // Start completely new game
    newGame() {
        this.gameState.newRound();
        this.ui.resetBoard();
        this.ui.updateGameStatus();
        this.ui.updateCurrentPlayer();
        this.ui.hideGameOverModal();
        
        // If AI goes first, make AI move
        if (this.gameState.currentPlayer === this.gameState.aiSymbol) {
            setTimeout(() => this.makeAIMove(), 500);
        }
        
        console.log("🆕 New game started");
    }

    // Play again from modal
    playAgain() {
        this.newGame();
    }

    // Change settings from modal
    changeSettings() {
        this.backToSetup();
        this.ui.hideGameOverModal();
    }

    // Back to setup screen
    backToSetup() {
        this.gameState.gameState = GAME_STATES.SETUP;
        this.ui.showGameSetup();
        
        console.log("⚙️ Back to setup");
    }

    // Handle keyboard shortcuts
    handleKeyPress(event) {
        if (event.key === 'Escape') {
            this.ui.hideGameOverModal();
        }
        
        // Number keys for cell selection (1-9)
        if (event.key >= '1' && event.key <= '9') {
            const index = parseInt(event.key) - 1;
            this.handleCellClick(index);
        }
        
        // R for restart
        if (event.key.toLowerCase() === 'r' && this.gameState.gameState === GAME_STATES.PLAYING) {
            this.restartGame();
        }
    }

    // Get game statistics
    getGameStats() {
        return {
            ...this.gameState.scores,
            gamesPlayed: this.gameState.gameCount,
            difficulty: this.gameState.difficulty,
            playerSymbol: this.gameState.playerSymbol
        };
    }
}

// ====================================
// USER INTERFACE CONTROLLER
// ====================================
class GameUI {
    constructor(game) {
        this.game = game;
        this.elements = this.getUIElements();
    }

    // Get all UI elements
    getUIElements() {
        return {
            // Sections
            gameSetup: document.getElementById('gameSetup'),
            gameBoard: document.getElementById('gameBoard'),
            gameOverModal: document.getElementById('gameOverModal'),
            aiThinking: document.getElementById('aiThinking'),
            
            // Game info
            currentPlayerSymbol: document.getElementById('currentPlayerSymbol'),
            currentPlayerText: document.getElementById('currentPlayerText'),
            gameStatus: document.getElementById('gameStatus'),
            
            // Scoreboard
            playerScore: document.getElementById('playerScore'),
            aiScore: document.getElementById('aiScore'),
            tieScore: document.getElementById('tieScore'),
            
            // Board
            board: document.getElementById('board'),
            cells: document.querySelectorAll('.cell'),
            winningLine: document.getElementById('winningLine'),
            
            // Buttons
            symbolButtons: document.querySelectorAll('.symbol-btn'),
            difficultyButtons: document.querySelectorAll('.difficulty-btn'),
            restartButton: document.getElementById('restartGame'),
            
            // Modal elements
            gameOverIcon: document.getElementById('gameOverIcon'),
            gameOverTitle: document.getElementById('gameOverTitle'),
            gameOverMessage: document.getElementById('gameOverMessage'),
            finalPlayerScore: document.getElementById('finalPlayerScore'),
            finalAiScore: document.getElementById('finalAiScore'),
            finalTieScore: document.getElementById('finalTieScore')
        };
    }

    // Show game setup
    showGameSetup() {
        this.elements.gameSetup.classList.remove('hidden');
        this.elements.gameBoard.classList.add('hidden');
    }

    // Show game board
    showGameBoard() {
        this.elements.gameSetup.classList.add('hidden');
        this.elements.gameBoard.classList.remove('hidden');
    }

    // Update symbol buttons
    updateSymbolButtons(selectedSymbol) {
        this.elements.symbolButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.symbol === selectedSymbol);
        });
    }

    // Update difficulty buttons
    updateDifficultyButtons(selectedDifficulty) {
        this.elements.difficultyButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.difficulty === selectedDifficulty);
        });
    }

    // Update game board display
    updateBoard() {
        console.log("🎨 Updating board display");
        console.log("Current board:", this.game.gameState.board);
        
        this.elements.cells.forEach((cell, index) => {
            const symbol = this.game.gameState.board[index];
            console.log(`Cell ${index}: symbol="${symbol}"`);
            
            // Set the text content with clear symbol display
            if (symbol === SYMBOLS.X) {
                cell.textContent = '✗';
                cell.classList.add('player-x');
                console.log(`Set cell ${index} to X (✗)`);
            } else if (symbol === SYMBOLS.O) {
                cell.textContent = '◯';
                cell.classList.add('player-o');
                console.log(`Set cell ${index} to O (◯)`);
            } else {
                cell.textContent = '';
                console.log(`Cell ${index} is empty`);
            }
            
            // Reset classes
            cell.className = 'cell';
            
            if (symbol === SYMBOLS.X) {
                cell.classList.add('player-x');
            } else if (symbol === SYMBOLS.O) {
                cell.classList.add('player-o');
            }
            
            if (symbol !== SYMBOLS.EMPTY) {
                cell.classList.add('disabled');
            }
        });
    }

    // Reset board display
    resetBoard() {
        this.elements.cells.forEach(cell => {
            cell.textContent = '';
            cell.className = 'cell';
        });
        this.elements.winningLine.classList.add('hidden');
    }

    // Update current player display
    updateCurrentPlayer() {
        const isPlayerTurn = this.game.gameState.currentPlayer === this.game.gameState.playerSymbol;
        const symbol = this.game.gameState.currentPlayer;
        
        this.elements.currentPlayerSymbol.textContent = symbol === SYMBOLS.X ? '✗' : '◯';
        this.elements.currentPlayerText.textContent = isPlayerTurn ? 'Your Turn' : 'AI Turn';
        
        // Update symbol color
        this.elements.currentPlayerSymbol.style.color = symbol === SYMBOLS.X ? 
            'var(--primary-blue)' : 'var(--primary-purple)';
    }

    // Update game status
    updateGameStatus() {
        let status = '';
        
        switch (this.game.gameState.gameState) {
            case GAME_STATES.PLAYING:
                if (this.game.gameState.currentPlayer === this.game.gameState.playerSymbol) {
                    status = 'Make your move!';
                } else {
                    status = 'AI is thinking...';
                }
                break;
            case GAME_STATES.AI_THINKING:
                status = 'AI is calculating the best move...';
                break;
            case GAME_STATES.GAME_OVER:
                if (this.game.gameState.winner === 'TIE') {
                    status = "It's a tie!";
                } else if (this.game.gameState.winner === this.game.gameState.playerSymbol) {
                    status = 'You won!';
                } else {
                    status = 'AI won!';
                }
                break;
            default:
                status = 'Ready to play!';
        }
        
        this.elements.gameStatus.textContent = status;
    }

    // Update scoreboard
    updateScoreboard() {
        this.elements.playerScore.textContent = this.game.gameState.scores.player;
        this.elements.aiScore.textContent = this.game.gameState.scores.ai;
        this.elements.tieScore.textContent = this.game.gameState.scores.ties;
    }

    // Highlight winning cells
    highlightWinningCells(winningCombo) {
        winningCombo.forEach(index => {
            this.elements.cells[index].classList.add('winning-cell');
        });
        
        // Show winning line (simplified - could be enhanced)
        this.elements.winningLine.classList.remove('hidden');
    }

    // Show restart button
    showRestartButton() {
        this.elements.restartButton.classList.remove('hidden');
    }

    // Hide restart button
    hideRestartButton() {
        this.elements.restartButton.classList.add('hidden');
    }

    // Show AI thinking indicator
    showAIThinking() {
        this.elements.aiThinking.classList.remove('hidden');
    }

    // Hide AI thinking indicator
    hideAIThinking() {
        this.elements.aiThinking.classList.add('hidden');
    }

    // Show game over modal
    showGameOverModal(winner) {
        const isPlayerWin = winner === this.game.gameState.playerSymbol;
        const isTie = winner === 'TIE';
        
        // Update modal content
        if (isTie) {
            this.elements.gameOverIcon.className = 'fas fa-handshake';
            this.elements.gameOverIcon.style.color = 'var(--warning-yellow)';
            this.elements.gameOverTitle.textContent = "It's a Tie!";
            this.elements.gameOverMessage.textContent = "Great game! Nobody wins this time.";
        } else if (isPlayerWin) {
            this.elements.gameOverIcon.className = 'fas fa-trophy';
            this.elements.gameOverIcon.style.color = 'var(--success-green)';
            this.elements.gameOverTitle.textContent = "You Won!";
            this.elements.gameOverMessage.textContent = "Congratulations! You beat the AI!";
        } else {
            this.elements.gameOverIcon.className = 'fas fa-robot';
            this.elements.gameOverIcon.style.color = 'var(--error-red)';
            this.elements.gameOverTitle.textContent = "AI Won!";
            this.elements.gameOverMessage.textContent = "The AI outsmarted you this time. Try again!";
        }
        
        // Update final scores
        this.elements.finalPlayerScore.textContent = this.game.gameState.scores.player;
        this.elements.finalAiScore.textContent = this.game.gameState.scores.ai;
        this.elements.finalTieScore.textContent = this.game.gameState.scores.ties;
        
        // Show modal
        this.elements.gameOverModal.classList.remove('hidden');
        this.showRestartButton();
    }

    // Hide game over modal
    hideGameOverModal() {
        this.elements.gameOverModal.classList.add('hidden');
    }
}

// ====================================
// GAME INITIALIZATION
// ====================================
let game;

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    try {
        console.log("🎮 Initializing AI Tic Tac Toe...");
        game = new TicTacToeGame();
        
        // Add some console helpers for debugging
        window.game = game;
        window.gameStats = () => game.getGameStats();
        window.resetScores = () => {
            game.gameState.scores = { player: 0, ai: 0, ties: 0 };
            game.ui.updateScoreboard();
        };
        
        console.log("✅ Game ready! Use window.game to access game instance");
        console.log("📊 Use window.gameStats() to see current statistics");
        console.log("🔄 Use window.resetScores() to reset the scoreboard");
        
    } catch (error) {
        console.error("❌ Failed to initialize game:", error);
    }
});

// Export for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        TicTacToeGame,
        GameState,
        TicTacToeAI,
        WIN_COMBOS,
        SYMBOLS,
        GAME_STATES,
        DIFFICULTY
    };
}

console.log("🚀 AI Tic Tac Toe script loaded successfully!");