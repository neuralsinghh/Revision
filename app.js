const quotes = [
  "Dream big, start small, but start.",
  "Consistency beats motivation every time.",
  "Code, break, learn, repeat.",
  "Your future is created by what you do today.",
  "Progress, not perfection.",
  "Make it work, then make it better.",
  "Hard work compounds like interest.",
  "Focus on improvement, not comparison.",
  "Every expert was once a beginner.",
  "Small steps lead to big results.",
  "Don’t wait for opportunity, build it.",
  "Learning never exhausts the mind.",
  "Discipline creates freedom.",
  "Failure is feedback, not defeat.",
  "Stay curious, stay sharp.",
  "One line of code can change everything.",
  "Trust the process.",
  "Growth begins outside comfort zones.",
  "Think less, do more.",
  "You are one decision away from progress."
];

const quote = document.querySelector('h1');
const button = document.querySelector("button");

const ansdo = function (){
  const index = Math.floor(Math.random()*20);
  quote.textContent = quotes[index];
}

button.addEventListener('click' , ansdo );