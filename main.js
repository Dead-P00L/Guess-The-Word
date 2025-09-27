let gameName = "Guess the Word";
document.title = gameName;
document.querySelector("h1").textContent = gameName;
document.querySelector("footer").innerHTML = `${gameName} Created by Muhammad`;

// game options

// game variables
let numberOfGuesses = 6;
let numberOfLetters = 6;
let currentGuess = 1;
let wordToGuess = "";
let words = [
  "python",
  "create",
  "delete",
  "window",
  "update",
  "branch",
  "master",
  "return",
  "export",
  "import",
];
wordToGuess = words[Math.floor(Math.random() * words.length)].toUpperCase();

let message = document.querySelector(".message");

// generating the inputs

function generateInput() {
  const inputsContainer = document.querySelector(".inputs");
  for (let i = 1; i <= numberOfGuesses; i++) {
    const tryDiv = document.createElement("div");
    tryDiv.classList.add(`try${i}`);
    tryDiv.innerHTML = `<span>Try ${i}</span>`;

    if (i !== 1) tryDiv.classList.add("disabled-inputs");
    for (let j = 1; j <= numberOfLetters; j++) {
      const input = document.createElement("input");
      input.type = "text";
      input.id = `guess-${i}-letter-${j}`;
      input.maxLength = 1;
      tryDiv.appendChild(input);
    }
    inputsContainer.appendChild(tryDiv);
  }
  inputsContainer.children[0].children[1].focus();

  // disable all inputs except the first one
  const inputsInDisabledDiv = document.querySelectorAll(
    ".disabled-inputs input"
  );
  inputsInDisabledDiv.forEach((input) => (input.disabled = true));

  const inputs = document.querySelectorAll("input");
  inputs.forEach((input, index) => {
    input.addEventListener("input", function () {
      this.value = this.value.toUpperCase();
      const nextInput = inputs[index + 1];
      if (nextInput) nextInput.focus();
    });

    // manage the arrows in keyboard
    input.addEventListener("keydown", function (e) {
      const currentIndex = Array.from(inputs).indexOf(e.target);
      if (e.key === "ArrowRight") {
        const nextInput = currentIndex + 1;
        if (nextInput < inputs.length) inputs[nextInput].focus();
      }
      if (e.key === "ArrowLeft") {
        const prevInput = currentIndex - 1;
        if (prevInput >= 0) inputs[prevInput].focus();
      }
    });
  });
}

// backspace function
document.addEventListener("keydown", handlingBackspace);

function handlingBackspace(e) {
  if (e.key === "Backspace") {
    const inputs = document.querySelectorAll("input:not([disabled])");
    const currentIndex = Array.from(inputs).indexOf(document.activeElement);
    const currentInput = inputs[currentIndex];
    if (currentInput.value === "") {
      const prevInput = inputs[currentIndex - 1];
      prevInput.value = "";
      prevInput.focus();
    } else {
      currentInput.value = "";
    }
  }
}

// check function

const checkButton = document.querySelector(".check");

checkButton.addEventListener("click", checking);

function checking() {
  let successGuess = true;

  for (let i = 1; i <= numberOfLetters; i++) {
    const inputField = document.getElementById(
      `guess-${currentGuess}-letter-${i}`
    );
    const letter = inputField.value.toUpperCase();
    const wordLetter = wordToGuess[i - 1];

    if (letter === wordLetter) {
      inputField.classList.add("yes-in-place");
    } else if (wordToGuess.includes(letter) && letter !== "") {
      inputField.classList.add("not-in-place");
      successGuess = false;
    } else {
      inputField.classList.add("no");
      successGuess = false;
    }
  }
  if (successGuess) {
    message.innerHTML = `Congratulations! You guessed the word and the word is <span>${wordToGuess}</span>`;
    if (numOfHints === 2) {
      message.innerHTML = `Congratulations! You guessed the word without using any hints and the word is <span>${wordToGuess}</span>`;
    }
    let allTries = document.querySelectorAll(".inputs > div");
    allTries.forEach((tryDiv) => tryDiv.classList.add("disabled-inputs"));
    checkButton.disabled = true;
    hintsButton.disabled = true;
  } else {
    document
      .querySelector(`.try${currentGuess}`)
      .classList.add("disabled-inputs");
    const currentGuessInputs = document.querySelectorAll(
      `.try${currentGuess} input`
    );
    currentGuessInputs.forEach((input) => (input.disabled = true));
    currentGuess++;

    const nextGuessInputs = document.querySelectorAll(`.try${currentGuess} input`);
    nextGuessInputs.forEach((input) => (input.disabled = false));    
    let element = document.querySelector(`.try${currentGuess}`);
    if (element) {
      document.querySelector(`.try${currentGuess}`).classList.remove("disabled-inputs");
      element.children[1].focus();
    }else {
      checkButton.disabled = true;
      hintsButton.disabled = true;
      message.innerHTML = `Game Over! The word was <span>${wordToGuess}</span>`;
  }
}
}
// hints button
let numOfHints = 2;
document.querySelector(".hint span").innerHTML = numOfHints;
const hintsButton = document.querySelector(".hint");

hintsButton.addEventListener('click',giveHint);

// give hint function

function giveHint() {
  if (numOfHints > 0) {
    numOfHints--;
    document.querySelector(".hint span").textContent = numOfHints;
  }
  if (numOfHints === 0) {
    hintsButton.disabled = true;
  }
  const enabledInputs = document.querySelectorAll("input:not([disabled])");
  const emptyInputs = Array.from(enabledInputs).filter(input => input.value === "");
if (emptyInputs.length > 0) {
  const randomIndex = Math.floor(Math.random() * emptyInputs.length);
  const randomInput = emptyInputs[randomIndex];
  const indexToFill = Array.from(enabledInputs).indexOf(randomInput);
  if (indexToFill !== -1) {
    randomInput.value = wordToGuess[indexToFill].toUpperCase();
}
}
}

window.onload = function () {
  generateInput();
};
