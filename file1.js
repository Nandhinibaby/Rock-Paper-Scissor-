const userChoiceSpan = document.getElementById('user-choice');
const computerChoiceSpan = document.getElementById('computer-choice');
const winnerSpan = document.getElementById('winner');

function play(userChoice) {
  const choices = ['rock', 'paper', 'scissors'];
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  userChoiceSpan.textContent = userChoice;
  computerChoiceSpan.textContent = computerChoice;

  const result = getWinner(userChoice, computerChoice);
  winnerSpan.textContent = result;
}

function getWinner(user, computer) {
  if (user === computer) return "It's a Draw!";
  if (
    (user === 'rock' && computer === 'scissors') ||
    (user === 'paper' && computer === 'rock') ||
    (user === 'scissors' && computer === 'paper')
  ) {
    return "You Win!";
  } else {
    return "Computer Wins!";
  }
}
