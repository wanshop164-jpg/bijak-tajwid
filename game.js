// Tajwid Warrior Game Logic
class TajwidWarriorGame {
    constructor() {
        this.players = [];
        this.currentPlayerIndex = 0;
        this.gameBoard = [];
        this.boardSize = 24; // 8x5 grid with 24 total spaces (0-23)
        this.isSpinning = false;
        this.gameOver = false;
        this.specialBoxColors = {
            7: '#2196F3',    // Blue for BONUS
            11: '#E53935',   // Red for PRISON
            18: '#2196F3'    // Blue for BONUS
        };
        this.bonusQrImage = 'bonus-qr.png.jpeg'; // Use the static image
        this.pendingBonus = false;
        this.maxPoints = 25000;
        this.startBonus = 1000;
        this.prisonPenalty = 500;
        this.prisonQuestion = {
            question: 'What is the rule of Ikhfa in Tajwid?',
            answer: 'Hide the sound of noon sakinah or tanween'
        };
        
        this.questions = [
            // KAD TAJWID
            { question: 'Bagaimana bacaan pada kalimah مَنْ يَقُولُ (Idgham Bighunnah)?', answer: 'memasukkan nun mati Ya/ي ke huruf mati dengan dengung' },
            { question: 'Bagaimana bacaan pada kalimah مَنْ لَمْ (Idgham Bilaghunnah)?', answer: 'memasukkan nun mati ke huruf Lam/ل tanpa dengung' },
            { question: 'Bagaimana bacaan pada kalimah مَنْ هَادِ (Izhar)?', answer: 'nun mati disebut dengan jelas tanpa dengung' },
            { question: 'Bagaimana bacaan pada kalimah أَنْبِيَاءُ (Iqlab)?', answer: 'nun mati bertukar menjadi mim dengan dengung' },
            { question: 'Bagaimana bacaan pada kalimah مَنْ ضَاقَ (Ikhfa)?', answer: 'nun mati disembunyikan antara jelas dan dengung' },
            { question: 'Bagaimana bacaan pada kalimah أَلَمْ تَريكَ (Izhar Syafawi)?', answer: 'mim mati bertemu huruf selain mim dan ba dibaca jelas' },
            { question: 'Huruf mana yang dibaca dengan qalqalah pada kalimah أَحَدٌ (Qalqalah)?', answer: 'huruf د / Dal dibaca dengan bunyi pantulan' },
            { question: 'Bagaimana bacaan pada kalimah قَالَ (Mad Asli)?', answer: 'memanjangkan huruf alif seperti 2 harakat tanpa dengung' },
            { question: 'Bagaimana bacaan pada kalimah قَالُوْا يَأَيُّهَا (Mad Jaiz Munfasil)?', answer: 'memanjangkan mad asli pada akhir perkataan pertama bertemu hamzah pada awal perkataan kedua selama 2-5 harakat' },
            { question: 'Bagaimana bacaan mad pada kalimah اَلسَّمَاءُ (Mad Wajib Muttasil)?', answer: 'memanjangkan mad asli bertemu hamzah dalam satu perkataan selama 4-5 harakat' },
            { question: 'Berapa harakat yang perlu dipanjangkan untuk Mad Lazim Kalimi?', answer: '6 harakat' },
            { question: 'Berapa harakat mad yang perlu dipanjangkan dalam Mad Badal?', answer: '2 harakat' },
            { question: 'Apakah hukum bacaan apabila berlaku Idgham Mutamasilain?', answer: 'wajib idgham' },
            // KAD CABARAN
            { question: 'Tentukan hukum tajwid pada kalimah berikut: مَنْ يَقُولُ ', answer: 'idgham bighunnah' },
            { question: 'Apakah hukum tajwid pada kalimah:    مَنْ لَهُمْ ', answer: 'idgham bilaghunnah' },
            { question: 'Apakah bacaan dengan betul hukum tajwid pada kalimah:  مَنْ هَادٍل    ', answer: 'izhar' },
            { question: 'Nyatakan hukum tajwid dan cara bacaan pada kalimah: أَنْبِيَاءُ ', answer: 'iqlab' },
            { question: 'Hukum apakah yang terdapat pada kalimah:   مَنْ ضَلَّةِ ', answer: 'ikhfa' },
            { question: 'Bacalah kalimah berikut dengan hukum tajwid yang betul:  لَكُمْ مَا ', answer: 'idgham mimi' },
            { question: 'Apakah hukum tajwid pada kalimah: تَرْمِيهِمْ بِحِجَارَةٍ ', answer: 'ikhfa syafawi' },
            { question: 'Tentukan hukum tajwid pada kalimah:    يَعْمَلُونَ ', answer: 'izhar syafawi' },
            { question: 'Huruf mana yang mengalami qalqalah dalam kalimah: يَدْخُلُ ', answer: 'qalqalah' },
            { question: 'Apakah hukum tajwid dan cara bacaan pada kalimah: إِنَّ    ', answer: 'ghunnah' },
            { question: 'Bacalah kalimah berikut dengan hukum mad yang betul: السَّمَاءُ ', answer: 'mad wajib muttasil' },
            { question: 'Apakah hukum tajwid dan cara bacaan pada kalimah: الْحَاقَّةُ   ', answer: 'mad lazim kalimi muthaqqal' },
        ];
        
        this.init();
    }

    init() {
        this.loadPlayers();
        this.generateBoard();
        this.renderBoard();
        this.renderPlayerInfo();
        this.setupEventListeners();
    }

    loadPlayers() {
        const savedPlayers = localStorage.getItem('tajwidWarriorPlayers');
        if (savedPlayers) {
            this.players = JSON.parse(savedPlayers);
            this.players.forEach(p => {
                p.score = p.score || 1500;
                p.inPrisonRounds = p.inPrisonRounds || 0;
                p.justSentToPrison = p.justSentToPrison || false;
            });
        } else {
            this.players = [
                { name: 'Player 1', color: '#e94560', position: 0, score: 1500, inPrisonRounds: 0, justSentToPrison: false },
                { name: 'Player 2', color: '#4CAF50', position: 0, score: 1500, inPrisonRounds: 0, justSentToPrison: false }
            ];
        }
    }

    generateBoard() {
        this.gameBoard = [];
        
        // Create 8x5 grid layout (40 cells total, but we only use 24 for the path)
        const boardLayout = [
            // Row 1 (top)
            [null, null, null, null, null, null, null, null],
            // Row 2
            [null, null, null, null, null, null, null, null],
            // Row 3
            [null, null, null, null, null, null, null, null],
            // Row 4
            [null, null, null, null, null, null, null, null],
            // Row 5 (bottom)
            [null, null, null, null, null, null, null, null]
        ];

        // Define the path positions (anti-clockwise movement) - 24 positions (0-23)
        const pathPositions = [
            // Bottom row (right to left) - 8 positions (0-7)
            [4, 7], [4, 6], [4, 5], [4, 4], [4, 3], [4, 2], [4, 1], [4, 0],
            // Left column (bottom to top) - 4 positions (8-11)
            [3, 0], [2, 0], [1, 0], [0, 0],
            // Top row (left to right) - 8 positions (12-19)
            [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7],
            // Right column (top to bottom) - 4 positions (20-23)
            [1, 7], [2, 7], [3, 7], [4, 6]
        ];

        // Fill the board with path positions
        pathPositions.forEach((pos, index) => {
            const [row, col] = pos;
            boardLayout[row][col] = {
                position: index,
                type: index === 0 ? 'start' : index === this.boardSize - 1 ? 'finish' : 'normal',
                players: []
            };
        });

        this.gameBoard = boardLayout;
    }

    renderBoard() {
        const boardElement = document.getElementById('gameBoard');
        boardElement.innerHTML = '';

        // Coordinates for special card cells (not on path, separated)
        const tajweedCardPos = [2, 2];
        const challengeCardPos = [2, 5];

        for (let row = 0; row < 5; row++) {
            for (let col = 0; col < 8; col++) {
                const cell = document.createElement('div');
                cell.className = 'board-cell';
                const boardCell = this.gameBoard[row][col];
                // Tajweed Card (not on path)
                if (row === tajweedCardPos[0] && col === tajweedCardPos[1]) {
                    cell.className += ' tajweed-card-cell';
                    cell.textContent = 'Tajweed Card';
                }
                // Challenge Card (not on path)
                else if (row === challengeCardPos[0] && col === challengeCardPos[1]) {
                    cell.className += ' challenge-card-cell';
                    cell.textContent = 'Challenge Card';
                }
                // Path and special cells
                else if (boardCell) {
                    if ([2,5,13,16].includes(boardCell.position)) {
                        cell.classList.add('question-cell');
                        cell.innerHTML = '<span class="question-icon">?</span>';
                    } else if (boardCell.position === 11) {
                        cell.style.background = this.specialBoxColors[11];
                        cell.style.color = '#fff';
                        cell.style.fontWeight = 'bold';
                        cell.textContent = 'PRISON';
                    } else if (boardCell.position === 7 || boardCell.position === 18) {
                        cell.style.background = this.specialBoxColors[boardCell.position];
                        cell.style.color = '#fff';
                        cell.style.fontWeight = 'bold';
                        cell.textContent = 'BONUS';
                    } else {
                        cell.textContent = boardCell.position;
                        if (boardCell.type === 'start') {
                            cell.classList.add('start');
                            cell.textContent = 'START';
                        } else if (boardCell.type === 'finish') {
                            cell.classList.add('finish');
                            cell.textContent = 'FINISH';
                        } else if (this.specialBoxColors[boardCell.position] !== undefined) {
                            cell.style.background = this.specialBoxColors[boardCell.position];
                            cell.style.color = '#fff';
                            cell.style.fontWeight = 'bold';
                        }
                    }
                    // Add player tokens
                    boardCell.players.forEach(playerIndex => {
                        const token = document.createElement('div');
                        token.className = 'player-token';
                        token.style.backgroundColor = this.players[playerIndex].color;
                        cell.appendChild(token);
                    });
                } else {
                    // Empty cell
                    cell.style.background = 'transparent';
                    cell.style.border = 'none';
                }
                boardElement.appendChild(cell);
            }
        }
    }

    renderPlayerInfo() {
        const gameInfo = document.getElementById('gameInfo');
        gameInfo.innerHTML = '';

        this.players.forEach((player, index) => {
            const playerCard = document.createElement('div');
            playerCard.className = `info-card ${index === this.currentPlayerIndex ? 'current-player' : ''}`;
            
            playerCard.innerHTML = `
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                    <div style="width: 20px; height: 20px; background-color: ${player.color}; border-radius: 50%; border: 2px solid white;"></div>
                    <strong>${player.name}</strong>
                </div>
                <div>Position: ${player.position}/${this.boardSize - 1}</div>
                <div>Score: ${player.score}</div>
            `;

            gameInfo.appendChild(playerCard);
        });
    }

    setupEventListeners() {
        const rollBtn = document.getElementById('rollBtn');
        rollBtn.addEventListener('click', () => this.rollDice());
    }

    renderDice(value = 1) {
        const dice = document.getElementById('dice');
        dice.innerHTML = '';
        // Dot positions for 1-6
        const dotMap = {
            1: [[1,1]],
            2: [[0,0],[2,2]],
            3: [[0,0],[1,1],[2,2]],
            4: [[0,0],[0,2],[2,0],[2,2]],
            5: [[0,0],[0,2],[1,1],[2,0],[2,2]],
            6: [[0,0],[0,2],[1,0],[1,2],[2,0],[2,2]]
        };
        // 3x3 grid, each cell is 26px apart
        dotMap[value].forEach(([r,c]) => {
            const dot = document.createElement('div');
            dot.className = 'dot';
            dot.style.top = `${18 + r*22}px`;
            dot.style.left = `${18 + c*22}px`;
            dice.appendChild(dot);
        });
    }

    rollDice() {
        if (this.isSpinning || this.gameOver) return;
        this.isSpinning = true;
        const rollBtn = document.getElementById('rollBtn');
        const resultDisplay = document.getElementById('resultDisplay');
        rollBtn.disabled = true;
        resultDisplay.textContent = 'Rolling...';
        // Animate dice roll
        let rollCount = 0;
        const rollInterval = setInterval(() => {
            const temp = Math.floor(Math.random() * 6) + 1;
            this.renderDice(temp);
            rollCount++;
            if (rollCount > 10) {
                clearInterval(rollInterval);
                const result = Math.floor(Math.random() * 6) + 1;
                this.renderDice(result);
                const playerName = this.players[this.currentPlayerIndex].name;
                setTimeout(() => {
                    this.isSpinning = false;
                    rollBtn.disabled = false;
                    resultDisplay.textContent = `${playerName} rolled a ${result} and moved ${result} spaces!`;
                    this.movePlayer(result);
                }, 500);
            }
        }, 80);
    }

    movePlayer(spaces) {
        const currentPlayer = this.players[this.currentPlayerIndex];
        let prevPosition = currentPlayer.position;
        // Remove player from current position
        this.removePlayerFromPosition(currentPlayer.position);
        // Calculate new position
        let newPosition = currentPlayer.position + spaces;
        // Passing START (box 0) after the first round
        if (newPosition >= this.boardSize) {
            // Passed or landed on START again
            newPosition = newPosition % this.boardSize;
            currentPlayer.score = Math.min(currentPlayer.score + this.startBonus, this.maxPoints);
        }
        // Check if player won
        if (newPosition >= this.boardSize - 1) {
            newPosition = this.boardSize - 1;
            this.endGame();
        }
        currentPlayer.position = newPosition;
        // Add player to new position
        this.addPlayerToPosition(newPosition, this.currentPlayerIndex);
        // Render updates
        this.renderBoard();
        this.renderPlayerInfo();
        // Show BONUS QR modal if on 7 or 18
        if (newPosition === 7 || newPosition === 18) {
            this.pendingBonus = true;
            this.showBonusQrModal();
            return;
        }
        // Prison logic
        if (newPosition === 11) {
            // If sent to PRISON by failing a question, justSentToPrison will be true and inPrisonRounds > 0
            if (this.players[this.currentPlayerIndex].justSentToPrison && this.players[this.currentPlayerIndex].inPrisonRounds > 0) {
                this.showPrisonModal();
                return;
            } else {
                // Landed by movement: do nothing special, just end turn
                this.nextPlayer();
                return;
            }
        }
        // Question cell logic
        if ([2,5,13,16].includes(newPosition)) {
            this.showQuestionModal();
            return;
        }
        // Move to next player
        this.nextPlayer();
    }

    removePlayerFromPosition(position) {
        for (let row = 0; row < 5; row++) {
            for (let col = 0; col < 8; col++) {
                const cell = this.gameBoard[row][col];
                if (cell && cell.position === position) {
                    cell.players = cell.players.filter(playerIndex => 
                        this.players[playerIndex].position !== position
                    );
                }
            }
        }
    }

    addPlayerToPosition(position, playerIndex) {
        for (let row = 0; row < 5; row++) {
            for (let col = 0; col < 8; col++) {
                const cell = this.gameBoard[row][col];
                if (cell && cell.position === position) {
                    if (!cell.players.includes(playerIndex)) {
                        cell.players.push(playerIndex);
                    }
                }
            }
        }
    }

    nextPlayer() {
        this.currentPlayerIndex = (this.currentPlayerIndex + 1) % this.players.length;
        // Prison skip logic
        if (this.players[this.currentPlayerIndex].inPrisonRounds > 0) {
            this.players[this.currentPlayerIndex].inPrisonRounds--;
            this.players[this.currentPlayerIndex].justSentToPrison = false;
            this.renderPlayerInfo();
            const resultDisplay = document.getElementById('resultDisplay');
            resultDisplay.textContent = `${this.players[this.currentPlayerIndex].name} is in PRISON and must skip this turn!`;
            setTimeout(() => {
                this.nextPlayer();
            }, 1200);
            return;
        }
        this.renderPlayerInfo();
        // Update result display
        const resultDisplay = document.getElementById('resultDisplay');
        resultDisplay.textContent = `${this.players[this.currentPlayerIndex].name}'s turn`;
    }

    endGame() {
        this.gameOver = true;
        const winner = this.players[this.currentPlayerIndex];
        
        // Save to leaderboard
        this.saveToLeaderboard(winner);
        
        // Show game over modal
        this.showGameOverModal(winner);
    }

    saveToLeaderboard(winner) {
        const leaderboard = JSON.parse(localStorage.getItem('tajwidWarriorLeaderboard') || '[]');
        leaderboard.push({
            name: winner.name,
            score: winner.score,
            date: new Date().toISOString(),
            players: this.players.length
        });
        
        // Keep only top 10 scores
        leaderboard.sort((a, b) => b.score - a.score);
        leaderboard.splice(10);
        
        localStorage.setItem('tajwidWarriorLeaderboard', JSON.stringify(leaderboard));
    }

    showGameOverModal(winner) {
        const modal = document.getElementById('gameOverModal');
        const winnerText = document.getElementById('winnerText');
        
        winnerText.textContent = `Congratulations! ${winner.name} wins with ${winner.score} points!`;
        modal.classList.add('show');
    }

    resetGame() {
        // Reset all players to start
        this.players.forEach(player => {
            player.position = 0;
            player.score = 1500;
            player.inPrisonRounds = 0;
            player.justSentToPrison = false;
        });
        
        this.currentPlayerIndex = 0;
        this.gameOver = false;
        this.isSpinning = false;
        
        // Clear board
        this.generateBoard();
        this.renderBoard();
        this.renderPlayerInfo();
        
        // Reset UI
        const rollBtn = document.getElementById('rollBtn');
        const resultDisplay = document.getElementById('resultDisplay');
        const modal = document.getElementById('gameOverModal');
        
        rollBtn.disabled = false;
        resultDisplay.textContent = 'Roll to move!';
        modal.classList.remove('show');
        
        // Save reset state
        localStorage.setItem('tajwidWarriorPlayers', JSON.stringify(this.players));
    }

    showRules() {
        window.location.href = 'rules.html';
    }

    showLeaderboard() {
        window.location.href = 'leaderboard.html';
    }

    closeModal() {
        const modal = document.getElementById('gameOverModal');
        modal.classList.remove('show');
        window.location.href = 'index.html';
    }

    showBonusQrModal() {
        const modal = document.getElementById('bonusQrModal');
        const qrContainer = document.getElementById('qrCodeContainer');
        // Show the static QR code image
        qrContainer.innerHTML = `<img src="${this.bonusQrImage}" alt="Bonus QR Code" style="width:180px;height:180px;">`;
        modal.classList.add('show');
    }

    closeBonusModal() {
        const modal = document.getElementById('bonusQrModal');
        modal.classList.remove('show');
        this.pendingBonus = false;
        // Continue to next player
        this.nextPlayer();
    }

    showPrisonModal() {
        let modal = document.getElementById('prisonModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.className = 'modal';
            modal.id = 'prisonModal';
            document.body.appendChild(modal);
        }
        
        const player = this.players[this.currentPlayerIndex];
        
        if (player.justSentToPrison && player.inPrisonRounds > 0) {
            modal.innerHTML = `
                <div class="modal-content">
                    <h2 style="color:#E53935">🚨 PRISON</h2>
                    <p>You are in PRISON and must skip <strong>${player.inPrisonRounds}</strong> more turn(s).</p>
                    <div class="modal-buttons">
                        <button class="modal-btn primary" id="prisonStayBtn">OK</button>
                    </div>
                </div>
            `;
            modal.classList.add('show');
            document.getElementById('prisonStayBtn').onclick = () => {
                modal.classList.remove('show');
                this.nextPlayer();
            };
            return;
        }
        
        // Regular prison landing (not sent by failing question)
        modal.innerHTML = `
            <div class="modal-content">
                <h2 style="color:#E53935">🚨 PRISON</h2>
                <p>You landed in PRISON! Choose your action:</p>
                <div class="modal-buttons">
                    <button class="modal-btn secondary" id="prisonStayBtn">Skip 2 turns</button>
                    <button class="modal-btn secondary" id="prisonDeductBtn">Pay 500 points</button>
                    <button class="modal-btn primary" id="prisonQuestionBtn">Answer question</button>
                </div>
                <div id="prisonQuestionBox" style="display:none; margin-top:1rem;"></div>
            </div>
        `;
        modal.classList.add('show');
        
        // Button handlers
        document.getElementById('prisonStayBtn').onclick = () => {
            this.players[this.currentPlayerIndex].inPrisonRounds = 2;
            modal.classList.remove('show');
            this.nextPlayer();
        };
        
        document.getElementById('prisonDeductBtn').onclick = () => {
            this.players[this.currentPlayerIndex].score = Math.max(0, this.players[this.currentPlayerIndex].score - this.prisonPenalty);
            modal.classList.remove('show');
            this.nextPlayer();
        };
        
        document.getElementById('prisonQuestionBtn').onclick = () => {
            const qBox = document.getElementById('prisonQuestionBox');
            qBox.style.display = 'block';
            qBox.innerHTML = `
                <div><strong>Question:</strong> ${this.prisonQuestion.question}</div>
                <input id="prisonAnswerInput" type="text" placeholder="Your answer..." style="margin:0.5rem 0;padding:0.5rem;width:90%;">
                <button class="modal-btn primary" id="prisonSubmitBtn">Submit</button>
                <div id="prisonAnswerResult" style="margin-top:0.5rem;"></div>
            `;
            document.getElementById('prisonSubmitBtn').onclick = () => {
                const answer = document.getElementById('prisonAnswerInput').value.trim().toLowerCase();
                const result = document.getElementById('prisonAnswerResult');
                if (answer.includes('hide') && answer.includes('noon')) {
                    result.innerHTML = '<span style="color:green;">Correct! You may continue.</span>';
                    setTimeout(() => {
                        modal.classList.remove('show');
                        this.nextPlayer();
                    }, 1000);
                } else {
                    result.innerHTML = '<span style="color:red;">Incorrect. Try again or choose another option.</span>';
                }
            };
        };
    }

    showQuestionModal() {
        let modal = document.getElementById('questionModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.className = 'modal';
            modal.id = 'questionModal';
            modal.innerHTML = `
                <div class="modal-content">
                    <h2 style="color:#111">❓ QUESTION</h2>
                    <p>You landed on a question box! Answer the Tajwid question to continue.</p>
                    <div id="questionBox" style="margin:1rem 0;"></div>
                    <input id="questionAnswerInput" type="text" placeholder="Your answer..." style="margin:0.5rem 0;padding:0.5rem;width:90%;">
                    <button class="modal-btn primary" id="questionSubmitBtn">Submit</button>
                    <div id="questionAnswerResult" style="margin-top:0.5rem;"></div>
                </div>
            `;
            document.body.appendChild(modal);
        }
        
        // Pick a random question
        const qIndex = Math.floor(Math.random() * this.questions.length);
        const qObj = this.questions[qIndex];
        document.getElementById('questionBox').innerHTML = `<strong>${qObj.question}</strong>`;
        modal.classList.add('show');
        
        let attempts = 0;
        document.getElementById('questionSubmitBtn').onclick = () => {
            const answer = document.getElementById('questionAnswerInput').value.trim().toLowerCase();
            const result = document.getElementById('questionAnswerResult');
            
            // Improved answer matching for Malay language
            const correctAnswer = qObj.answer.toLowerCase();
            const answerWords = answer.split(/\s+/);
            const correctWords = correctAnswer.split(/\s+/);
            
            // Check if answer contains key words from the correct answer
            const keyWords = correctWords.filter(word => word.length > 3); // Only consider words longer than 3 characters
            const matchedWords = keyWords.filter(word => answerWords.some(ansWord => ansWord.includes(word) || word.includes(ansWord)));
            
            // Consider correct if at least 60% of key words match
            const isCorrect = matchedWords.length >= Math.ceil(keyWords.length * 0.6);
            
            if (answer && isCorrect) {
                result.innerHTML = '<span style="color:green;">Correct! You may continue.</span>';
                // Add points for correct answer
                this.players[this.currentPlayerIndex].score += 200;
                setTimeout(() => {
                    modal.classList.remove('show');
                    this.nextPlayer();
                }, 1000);
            } else {
                attempts++;
                if (attempts >= 3) {
                    result.innerHTML = '<span style="color:red;">Incorrect 3 times. You are sent to PRISON!</span>';
                    setTimeout(() => {
                        modal.classList.remove('show');
                        // Remove player from current (question) position
                        this.removePlayerFromPosition(this.players[this.currentPlayerIndex].position);
                        // Move player to PRISON (position 11)
                        this.players[this.currentPlayerIndex].position = 11;
                        // Add player to PRISON position
                        this.addPlayerToPosition(11, this.currentPlayerIndex);
                        // Update board and player info
                        this.renderBoard();
                        this.renderPlayerInfo();
                        // Show PRISON modal
                        this.players[this.currentPlayerIndex].inPrisonRounds = 2;
                        this.players[this.currentPlayerIndex].justSentToPrison = true;
                        this.showPrisonModal();
                    }, 1200);
                } else {
                    result.innerHTML = `<span style="color:red;">Incorrect. Try again. (${3 - attempts} attempts left)</span>`;
                }
            }
        };
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.game = new TajwidWarriorGame();
});

// Global functions for HTML onclick handlers
function resetGame() {
    if (window.game) {
        window.game.resetGame();
    }
}

function showRules() {
    if (window.game) {
        window.game.showRules();
    }
}

function showLeaderboard() {
    if (window.game) {
        window.game.showLeaderboard();
    }
}

function closeModal() {
    if (window.game) {
        window.game.closeModal();
    }
}

function closeBonusModal() {
    if (window.game) {
        window.game.closeBonusModal();
    }
} 