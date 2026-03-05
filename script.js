let Module = {};

Module.onRuntimeInitialized = function() {
    Module.ccall('initGame');
    updateAttempts();
};

function updateAttempts() {
    const attempts = Module.ccall('getAttemptsLeft', 'number');
    document.getElementById('attempts').textContent = `Attempts left: ${attempts}`;
}

document.getElementById('guessButton').addEventListener('click', function() {
    const guess = parseInt(document.getElementById('guessInput').value);
    if (isNaN(guess) || guess < 1 || guess > 100) {
        document.getElementById('result').textContent = 'Please enter a valid number between 1 and 100.';
        return;
    }
    const result = Module.ccall('checkGuess', 'number', ['number'], [guess]);
    let message = '';
    if (result === 0) {
        message = 'Correct! You guessed the number.';
    } else if (result === 1) {
        message = 'Too low! Try a higher number.';
    } else if (result === 2) {
        message = 'Too high! Try a lower number.';
    } else {
        message = 'Game over!';
    }
    document.getElementById('result').textContent = message;
    updateAttempts();
    if (result === 0 || Module.ccall('getAttemptsLeft', 'number') === 0) {
        // Reset game
        Module.ccall('initGame');
        document.getElementById('result').textContent += ' Starting a new game.';
        updateAttempts();
    }
});