#include <emscripten.h>
#include <cstdlib>
#include <ctime>

int secretNumber;
int maxAttempts = 10;
int attemptsLeft = maxAttempts;

extern "C" {

EMSCRIPTEN_KEEPALIVE
void initGame() {
    srand(time(NULL));
    secretNumber = rand() % 100 + 1;
    attemptsLeft = maxAttempts;
}

EMSCRIPTEN_KEEPALIVE
int checkGuess(int userGuess) {
    if (attemptsLeft <= 0) return -1; // game over, but shouldn't happen
    attemptsLeft--;
    if (userGuess == secretNumber) return 0; // correct
    if (userGuess < secretNumber) return 1; // too low
    return 2; // too high
}

EMSCRIPTEN_KEEPALIVE
int getAttemptsLeft() {
    return attemptsLeft;
}

}