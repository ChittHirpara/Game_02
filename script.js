const colorDisplay = document.querySelector('#colorDisplay');
const messageDisplay = document.querySelector('#message');
const currentStreakDisplay = document.querySelector('#currentStreak');
const bestStreakDisplay = document.querySelector('#bestStreak');
const livesLeftDisplay = document.querySelector('#livesLeft');
const colorBoxes = document.querySelectorAll('.color-box');
const newRoundBtn = document.querySelector('#newRoundBtn');
const easyBtn = document.querySelector('#easyBtn');
const hardBtn = document.querySelector('#hardBtn');
const resetStreakBtn = document.querySelector('#resetStreakBtn');
const btnTrack = document.querySelector('.color-box-container');

let currentStreak = 0;
let bestStreak = 0;
let pickCorrectColor = "";
let num = 6;
let color = [];
let lives = 3;
let gameOver = false;
let firstWinShown = false; // CHANGE: Track if "First Win!" has been shown

function webLoad() {
    onLoad();
    setGame();
    displayContent();
}

function onLoad() {
    const temp = localStorage.getItem('highBestStreak');
    if (temp != null) {
        bestStreak = parseInt(temp);
    }
}

function displayContent() {
    currentStreakDisplay.textContent = currentStreak;
    bestStreakDisplay.textContent = bestStreak;
    livesLeftDisplay.innerHTML = "💘".repeat(lives);
}

function statusMsg(msg, color = '') {
    messageDisplay.textContent = msg;
    messageDisplay.style.color = color; //  CHANGE: Allow custom color for messages
}

function colorGenerate() {
    const a = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    const c = Math.floor(Math.random() * 256);
    return `rgb(${a}, ${b}, ${c})`;
}

function generateColor(num) {
    const arr = [];
    for (let i = 0; i < num; i++) {
        arr.push(colorGenerate());
    }
    return arr;
}

function pickGenerator() {
    const math = Math.floor(Math.random() * color.length);
    return color[math];
}

function setGame() {
    color = generateColor(num);
    pickCorrectColor = pickGenerator();
    colorDisplay.textContent = pickCorrectColor;
    colorDisplay.style.fontWeight = 'normal'; //  CHANGE: Reset bold on new game
    statusMsg("Pick the correct color!", '');

    // Reset all boxes
    for (let i = 0; i < colorBoxes.length; i++) {
        if (i < num) {
            colorBoxes[i].style.display = '';
            colorBoxes[i].style.backgroundColor = color[i];
            colorBoxes[i].style.opacity = '1';
            colorBoxes[i].style.pointerEvents = 'auto';
            colorBoxes[i].classList.remove('glow', 'shake'); // CHANGE: Remove old animations
        } else {
            colorBoxes[i].style.display = 'none';
        }
    }
}

function getHeartMessage(lives) {
    if (lives === 0) return "Game Over! Out of lives.";
    return `Wrong! ${"❤️".repeat(lives)}`;
}

//  CHANGE: Split logic into separate functions for clarity
function handleCorrectGuess(clickedBox) {
    clickedBox.classList.add('glow'); //  CHANGE 1: Correct box glows yellow

    // CHANGE 4: Show "First Win!" only once
    if (!firstWinShown && currentStreak === 0) {
        statusMsg("First Win!", 'gold');
        firstWinShown = true;
    }
    //  CHANGE 2: Show "Streak!" when ≥3
    else if (currentStreak + 1 >= 3) {
        statusMsg("Streak!", 'limegreen');
    } else {
        statusMsg("Correct!", 'green');
    }

    currentStreak++;
    if (currentStreak > bestStreak) {
        bestStreak = currentStreak;
        localStorage.setItem('highBestStreak', bestStreak);
        colorDisplay.style.fontWeight = 'bold'; // CHANGE 5: Bold header on new best
    }

    lives = 3;
    displayContent();
    setTimeout(setGame, 800); // Delay to see glow
}

function handleWrongGuess(clickedBox) {
    clickedBox.classList.add('shake'); //  CHANGE 6: Wrong box shakes
    setTimeout(() => clickedBox.classList.remove('shake'), 500);

    lives--;
    statusMsg(getHeartMessage(lives), 'red');

    if (lives <= 0) {
        gameOver = true;
        for (let box of colorBoxes) {
            box.style.pointerEvents = 'none';
            box.style.opacity = '0.5';
        }
    }
    displayContent();
}

function trackBtn(event) {
    if (gameOver) return;

    const element = event.target;
    if (!element.classList.contains('color-box')) return;

    const rgb = element.style.backgroundColor;
    if (!rgb) return;

    if (pickCorrectColor === rgb) {
        handleCorrectGuess(element); // CHANGE: Use new handler
    } else {
        handleWrongGuess(element);   // CHANGE: Use new handler
    }
}

function newRound() {
    lives = 3;
    gameOver = false;
    firstWinShown = false; // CHANGE: Reset first win flag
    statusMsg("New round started. Pick the color!");
    displayContent();
    setGame();
}

// CHANGE: Renamed & improved mode functions
function setEasyMode() {
    num = 3;
    easyBtn.classList.add('mode-active');    //  CHANGE 3: Easy button turns green
    hardBtn.classList.remove('mode-active');
    statusMsg("Easy mode activated!");
    newRound();
    for (let j = 3; j <= 5; j++) {
        colorBoxes[j].style.display = 'none';
    }
}

function setHardMode() {
    num = 6;
    hardBtn.classList.add('mode-active');    // Keep hard button styled
    easyBtn.classList.remove('mode-active'); //  CHANGE: Remove green from easy
    statusMsg("Hard mode activated!");
    newRound();
    for (let j = 0; j < colorBoxes.length; j++) {
        colorBoxes[j].style.display = '';
    }
}

function resetStreak() {
    currentStreak = 0;
    bestStreak = 0;
    lives = 3;
    gameOver = false;
    firstWinShown = false; //  CHANGE: Reset first win
    localStorage.removeItem('highBestStreak');
    easyBtn.classList.remove('mode-active');  // CHANGE: Reset button styles
    hardBtn.classList.remove('mode-active');
    statusMsg("Streaks reset!");
    displayContent();
    setGame();
}

// Initialize
webLoad();

// Event Listeners
btnTrack.addEventListener('click', trackBtn);
newRoundBtn.addEventListener('click', newRound);
easyBtn.addEventListener('click', setEasyMode);     //  CHANGE: Use new function
hardBtn.addEventListener('click', setHardMode);     // CHANGE: Use new function
resetStreakBtn.addEventListener('click', resetStreak);