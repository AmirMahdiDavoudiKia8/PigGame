'use strict';

const player0 = document.querySelector('.player--0');
const player1 = document.querySelector('.player--1');
const currentScore0 = document.querySelector('#current--0')
const currentScore1 = document.querySelector('#current--1')
const score0El = document.querySelector('#score--0')
const score1El = document.querySelector('#score--1')
const diceEl = document.querySelector('.dice')
const btnHold = document.querySelector('.btn--hold')
const btnRoll = document.querySelector('.btn--roll')
const btnNew = document.querySelector('.btn--new')

const switchlayer = function() {
  activePlayer = activePlayer === 0 ? 1 : 0
  player0.classList.toggle('player--active')
  player1.classList.toggle('player--active')
}

let score = [0 , 0]

let currentScore = 0
let activePlayer = 0
let  playing = true

score0El.textContent = 0
score1El.textContent = 0

diceEl.classList.add('hidden')

btnRoll.addEventListener('click', function() {
  if (playing) {
    const dice = Math.trunc(Math.random() * 6) + 1
    diceEl.classList.remove('hidden')
    diceEl.src = `dice-${dice}.png`
    if (dice !== 1) {
      currentScore = currentScore + dice
      score[activePlayer] = currentScore
      document.querySelector(`#current--${activePlayer}`).textContent = currentScore
    } else {
      document.querySelector(`#current--${activePlayer}`).textContent = 0
      currentScore = 0
      switchlayer()
    }
  }
})

btnHold.addEventListener('click', function() {

  document.querySelector(`#score--${activePlayer}`).textContent = Number(document.querySelector(`#score--${activePlayer}`).textContent) + score[activePlayer]
  document.querySelector(`#current--${activePlayer}`).textContent = 0

  let i = Number(document.querySelector(`#score--${activePlayer}`).textContent)
  if (i >= 100) {
    playing = false
    document.querySelector(`.player--${activePlayer}`).classList.add('player--winner')
  }
  switchlayer()
  currentScore = 0
})

 const init = function () {
   score = [0 , 0]
   currentScore = 0
   activePlayer = 0
   playing = true

   score0El.textContent = 0
   score1El.textContent = 0
   currentScore0.textContent = 0
   currentScore1.textContent = 0

   diceEl.classList.add('hidden')
   player0.classList.add('player--active')
   player1.classList.remove('player--active')
   player0.classList.remove('player--winner')
   player1.classList.remove('player--winner')
 }
btnNew.addEventListener('click', function() {
  init()
})
