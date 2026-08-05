'use strict';

//Selecting elements⬇️
const scoreEl0 = document.getElementById('score--0');
const scoreEl1 = document.getElementById('score--1');
const currentScoreEl0 = document.getElementById('current--0');
const currentScoreEl1 = document.getElementById('current--1');
const playerEl0 = document.querySelector('.player--0');
const playerEl1 = document.querySelector('.player--1');
const diceEl = document.querySelector('.dice');

const btnRollDice = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
const btnNew = document.querySelector('.btn--new');

//starting Conditions⬇️
// scoreEl0.textContent = scoreEl1.textContent = 0;
// diceEl.classList.add('hidden');
// const scores = [0, 0];
// let curScore = 0;
// let activePlayer = 0;
// let playing = true;

let scores, curScore, activePlayer, playing;

const init = function () {
  scores = [0, 0];
  curScore = 0;
  activePlayer = 0;
  playing = true;

  scoreEl0.textContent = scoreEl1.textContent = 0;
  currentScoreEl0.textContent = currentScoreEl1.textContent = 0;

  diceEl.classList.add('hidden');
  playerEl0.classList.remove('player--winner');
  playerEl1.classList.remove('player--winner');
  playerEl0.classList.add('player--active');
  playerEl1.classList.remove('player--active');
};

init();

//Refactoring⬇️
const switchPlayer = function () {
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  curScore = 0;
  playerEl0.classList.toggle('player--active');
  playerEl1.classList.toggle('player--active');
};

//Roll Dice🎲
btnRollDice.addEventListener('click', function () {
  if (playing) {
    //1.)Generate random dice number
    const randomDiceNumber = Math.trunc(Math.random() * 6) + 1;
    //   console.log(randomDiceNumber);

    //2.)Display Dice
    diceEl.classList.remove('hidden');
    diceEl.src = `dice-${randomDiceNumber}.png`;

    //3.)Check if it is 1,if not add dice roll to current score
    if (randomDiceNumber !== 1) {
      curScore += randomDiceNumber;
      document.getElementById(`current--${activePlayer}`).textContent =
        curScore;
    } else {
      //Switch to Next player
      switchPlayer();
    }
  }
});

//Hold📥
btnHold.addEventListener('click', function () {
  if (playing) {
    //1.) Add current score to active player's score
    scores[activePlayer] += curScore;
    document.getElementById(`score--${activePlayer}`).textContent =
      scores[activePlayer];

    //2.)Check if player's score is >= 100,if it is than
    if (scores[activePlayer] >= 100) {
      // finish the game
      playing = false;

      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');

      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player--active');

      diceEl.classList.add('hidden');
    } else {
      //3.)Switch to next player
      switchPlayer();
    }
  }
});

//New Game🔄
btnNew.addEventListener('click', init);
