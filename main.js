// objective
// have the computer return a random choice (rock, paper or scissors)
// have the user select a choice
// if the player wins, add one to the total wins and display

// sudo code
// X create a function that returns a random choice
// create an input for the user to make a selection
// create a function to compare the two choices and return the winner
// if the user won, add 1 to their total wins counter
// add logic to reset the game after the current game is done

const choices = {
  0: 'rock',
  1: 'paper',
  2: 'scissors'
}

let humanScore = 0;
let computerScore = 0;

const getComputerChoice = () => choices[Math.floor(Math.random() * 3)]

const getHumanChoice = () => {
  const choice = prompt('Make a selection (rock, paper or scissors')
  return choice
}

