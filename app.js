console.log("Hello World!\n==========\n");
console.log(
  "Follow the steps in the README.md file to complete the exercises:\n==========\n"
);

const favoriteNumber = Math.floor(Math.random() * 100) + 1;
let maxGuesses = Number(window.prompt("To begin, please specify how many guesses you would like:"));

while (!Number.isInteger(maxGuesses) || maxGuesses <= 0) {
  maxGuesses = Number(window.prompt("Kindly enter a positive integer:"));
}
let guesses = 0;
let message = "Guess a number between 1 and 100:";
let guessedNumber;

while (true) {
  guessedNumber = Number(window.prompt(message));

  while (!Number.isInteger(guessedNumber)) {
    guessedNumber = Number(window.prompt("Kindly guess an integer:"))
  }

  guesses++;

  if (guessedNumber < favoriteNumber) {
    console.log("too low");
    message = `Your guess is too low. You have ${maxGuesses - guesses} guesses left:`;
  } else if (guessedNumber > favoriteNumber) {
    console.log("too high");
    message = `Your guess is too high. You have ${maxGuesses - guesses} guesses left:`;
  } else {
    console.log("Congratulations!!!");
    message = "Congratulations!!!"
    window.alert(message);
    break;
  }

  if (guesses >= maxGuesses) {
    console.log(`My favorite number was ${favoriteNumber}. The game is now over. Goodbye.`);
    message = `My favorite number was ${favoriteNumber}. The game is now over. Goodbye.`;
    window.alert(message);
    break;
  }
}

let invalidCount = 0;
const maxAttempts = 3;
let promptMessage = `You have ${maxAttempts} chances to tell me the month you were born in.`;

while (true) {
  const birthMonth = window.prompt(promptMessage);

  if (birthMonth === null || ["q", "quit"].includes(birthMonth.toLowerCase().trim())) {
    console.log("Goodbye.");
    break;
  }

  switch (birthMonth?.toLowerCase().trim()) {
    case "december":
    case "january":
    case "february":
      console.log("You were born in winter.");
      break;

    case "march":
    case "april":
    case "may":
      console.log("You were born in spring.");
      break;

    case "june":
    case "july":
    case "august":
      console.log("You were born in summer.");
      break;

    case "september":
    case "october":
    case "november":
      console.log("You were born in autumn.");
      break;

    default:
      invalidCount++;
      const remaining = maxAttempts - invalidCount;

      if (remaining === 0) {
        console.log(`You have used all ${maxAttempts} of your chances. Goodbye.`);
        break;
      }

      const chanceWord = remaining === 1 ? "chance" : "chances";
      promptMessage = `Kindly submit your birth month. You have ${remaining} ${chanceWord} left or should you wish to leave kindly type 'q' or 'quit'.`;
      continue;
  }

  break;
}

let typeId = "01";
let colorId = "PU";
let sizeId = "L";

let type = "";
let color = "";
let size = "";

switch (typeId) {
  case "01":
    type = "Tank top";
    break;
  case "02":
    type = "T-Shirt";
    break;
  case "03":
    type = "Long Sleeve";
    break;
  case "04":
    type == "Sweat Shirt";
    break;
  default:
    type = "Other";
    break;
}

switch (colorId) {
  case "BK":
    color = "Black";
    break;
  case "BL":
    color = "Blue";
    break;
  case "RD":
    color = "Red";
    break;
  case "PU":
    color = "Purple";
    break;
  default:
    color = "White";
    break;
}

switch (sizeId) {
  case "S":
    size = "Small";
    break;
  case "M":
    size = "Medium";
    break;
  case "L":
    size = "Large";
    break;
  case "XL":
    size = "Extra Large";
    break;
  default:
    size = "One Size Fits All";
    break;
}

console.log(`Product: ${size} ${color} ${type}`);
