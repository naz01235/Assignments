//This JavaScript Assignment is creative. We will look for and mark:
// 1.	Good code practices (e.g. comments, variable naming, formatting)
// 2.	Creativity that is taken to implement the answer
// 3.	Using constructs taught in all JavaScript lessons
// 4.	Effective use of coding constructs (correct location, choice makes sense)

//Create a web app that takes input from the user and updates the web page based on the input.
// The HTML and CSS should be simple but present. The primary focus is on JavaScript.

//Use boolean values
//and if..else statements to branch the logic of your program
// 	Use a data structure like an array to store values
// Use a loop or a while loop to reduce repetition
//Use functions to make code reusable
// Use console.log to display messages
// ●	Use some HTML and CSS to create a basic website.
// //   Use at least 4 different HTML tags and style at least 2 of them.
// //   This does not need to look good! It is just a demo of what is covered.
// Get input from the user on a web page
// Make changes to the HTML using JavaScript
// Make changes to the CSS using JavaScript
// Use an event to trigger a change to a web page

//
//
//
// A WEBSITE THAT ALLOWS USERS TO FIGURE OUT THEIR SKIN TYPE, BY SELECTING FROM SEVERAL
// OPTIONS. AFTER SELECTION, THE WEBSITE OFFERS TO MAKE A SKIN CARE REGIMEN, WHERE USERS
// CAN CHOOSE WHAT ITEMS THEY WANT ADDED TO THEIR BASKET. DEPENDING ON THE ITEMS CHOSEN
// THERE WILL BE A DIFFERENT TOTAL. THE WEBSITE HAS A SIMPLE STYLE WITH A
// COUPLE OF CSS RULES AND A SIMPLE UI. AN ALERT FOR DISCOUNTS POPS US AT SOME POINT
//
//
//Question 1 (32 marks)
// A. Knowledge and demonstrated use of JavaScript (11 marks)
// B. Knowledge and demonstrated use of HTML and CSS (12 marks)
// C. Code readability, layout, and use of best practices (4 marks)
// D. Creativity (5 marks)
//
//Questions 1 and 2
//A. Git Hygiene (3 marks)

let name;
let age;
let skincareAnswers = [];
let skincareRecommendations = [];
let addToBasket = [];
let prices = [];

//QUIZ PAGE

// change title name
document.getElementById("submitName").onclick = () => {
  name = document.getElementById("yourName").value;
  console.log(name);
  document.getElementById("quizName").textContent = `${name}'s SKIN CARE QUIZ`;
};

// enter button
const submitEnter = (propertyId, submitId) => {
  document.getElementById(propertyId).addEventListener("keyup", (enter) => {
    if (enter.key === "Enter") {
      document.getElementById(submitId).click();
    }
  });
};

submitEnter("yourName", "submitName");

//log age to check for retinoid use and mature skin
document.getElementById("submitAge").onclick = () => {
  age = document.getElementById("yourAge").value;
  console.log(age);

  if (age >= 45) {
    skincareAnswers.push("mature skin");
    console.log(skincareAnswers);
  }

  if (age >= 25) {
    document.getElementById("recommendRetinoid").style.display = "block";
  }
};

submitEnter("yourAge", "submitAge");

//used retinoids before
document.getElementById("retinoidYes").onclick = () => {
  document.getElementById("recommendRetinoid").style.display = "none";
  document.getElementById("usedRetinoid").style.display = "block";
  console.log("used retinoids before");
};

// have not used retinoids before
document.getElementById("retinoidNo").onclick = () => {
  document.getElementById("recommendRetinoid").style.display = "none";
  document.getElementById("interestedInRetinol").style.display = "block";
  console.log("has not used retinoids before");
};

// would like retinol recommendations
document.getElementById("recommendationsYes").onclick = () => {
  skincareRecommendations.push("retinol");
  console.log(skincareRecommendations);
  document.getElementById("interestedInRetinol").textContent = "Noted✅";
};

// would not like retinol recommendations
document.getElementById("recommendationsNo").onclick = () => {
  document.getElementById("interestedInRetinol").textContent = "Noted✅";
};

// want retinal
document.getElementById("strongerYes").onclick = () => {
  skincareRecommendations.push("retinal");
  console.log(skincareRecommendations);
  document.getElementById("usedRetinoid").textContent = "Noted✅";
};

// want retinol
document.getElementById("strongerNo").onclick = () => {
  skincareRecommendations.push("retinol");
  console.log(skincareRecommendations);
  document.getElementById("usedRetinoid").textContent = "Noted✅";
};

//select skin type
const addSkinAnswer = (answer) => {
  skincareAnswers.push(answer);
  console.log(skincareAnswers);
  document.getElementById("nextQuestion").textContent = "Noted✅";
};

document.getElementById("dry").onclick = () => {
  addSkinAnswer("dry skin type");
};
document.getElementById("normal").onclick = () => {
  addSkinAnswer("normal skin type");
};
document.getElementById("oily").onclick = () => {
  addSkinAnswer("oily skin type");
};
document.getElementById("combination").onclick = () => {
  addSkinAnswer("combination skin type");
};
document.getElementById("sensitive").onclick = () => {
  addSkinAnswer("sensitive skin type");
};

// collect all skin care concerns
document.getElementById("submitConcerns").onclick = () => {
  const selectedConcerns = document.querySelectorAll(".concern:checked");
  document.getElementById("lastQuestion").textContent = "Noted✅";

  for (let i = 0; i < selectedConcerns.length; i++) {
    skincareAnswers.push(selectedConcerns[i].value);
  }
  console.log(skincareAnswers);

  // check if skin type is true
  let isDry = false;
  let isNormal = false;
  let isOily = false;
  let isCombination = false;
  let isSensitive = false;

  for (let i = 0; i < skincareAnswers.length; i++) {
    if (skincareAnswers[i] === "dry skin type") {
      isDry = true;
    } else if (skincareAnswers[i] === "oily skin type") {
      isOily = true;
    } else if (skincareAnswers[i] === "combination skin type") {
      isCombination = true;
    } else if (skincareAnswers[i] === "sensitive skin type") {
      isSensitive = true;
    } else if (skincareAnswers[i] === "normal skin type") {
      isNormal = true;
    }
  }

  // if skintype is true these are cleanser and moisturiser recommendations
  if (isDry === true) {
    document.getElementById("recommendations").textContent =
      "hydrating cleanser + rich moisturiser";

    addToBasket.push(" moisturising cleanser");
    prices.push(9);

    addToBasket.push("rich moisturiser");
    prices.push(7);
  }

  if (isOily === true) {
    document.getElementById("recommendations").textContent =
      "oily skin cleanser + gel moisturiser";

    addToBasket.push("oily skin cleanser");
    prices.push(8);

    addToBasket.push("gel moisturiser");
    prices.push(6);
  }

  if (isCombination === true) {
    document.getElementById("recommendations").textContent =
      "rebalancing cleanser + gel moisturiser";

    addToBasket.push("rebalancing cleanser");
    prices.push(9);

    addToBasket.push("gel moisturiser");
    prices.push(7);
  }

  if (isSensitive === true) {
    document.getElementById("recommendations").textContent =
      "oat cleanser + oat moisturiser";

    addToBasket.push("oat cleanser");
    prices.push(8);

    addToBasket.push("oat moisturiser");
    prices.push(9);
  }

  if (isNormal === true) {
    document.getElementById("recommendations").textContent =
      "ordinary cleanser + moisturiser";

    addToBasket.push("ordinary cleanser");
    prices.push(6);

    addToBasket.push("ordinary moisturiser");
    prices.push(5);
  }

  addToBasket.push("SPF 50++");
  prices.push(9);

  for (let i = 0; i < skincareRecommendations.length; i++) {
    if (skincareRecommendations[i] === "retinol") {
      addToBasket.push("retinol");
      prices.push(14);
      document.getElementById("recommendations").textContent += " + retinol";
    } else if (skincareRecommendations[i] === "retinal") {
      addToBasket.push("retinal");
      prices.push(19);
      document.getElementById("recommendations").textContent += " + retinal";
    }
  }

  for (let i = 0; i < selectedConcerns.length; i++) {
    if (selectedConcerns[i].value === "acne") {
      addToBasket.push("acne cream");
      prices.push(14);
      document.getElementById("recommendations").textContent += " + acne cream";
    }
    if (selectedConcerns[i].value === "rosacea") {
      addToBasket.push("soothing toner");
      prices.push(9);
      document.getElementById("recommendations").textContent +=
        " + soothing toner";
    }
    if (selectedConcerns[i].value === "eczema") {
      addToBasket.push("emollient cream");
      prices.push(6);
      document.getElementById("recommendations").textContent +=
        " + emollient cream";
    }
    if (selectedConcerns[i].value === "aging") {
      addToBasket.push("firming serum");
      prices.push(12);
      document.getElementById("recommendations").textContent +=
        " + firming serum";
    }
    if (selectedConcerns[i].value === "hyperpigmentation") {
      addToBasket.push("azelaic acid");
      prices.push(9);
      document.getElementById("recommendations").textContent +=
        " + azelaic acid";
    }
    if (selectedConcerns[i].value === "blackheads") {
      addToBasket.push("pore strips");
      prices.push(7);
      document.getElementById("recommendations").textContent +=
        " + pore strips";
    }
    if (selectedConcerns[i].value === "barrier repair") {
      addToBasket.push("barrier repair cream");
      prices.push(8);
      document.getElementById("recommendations").textContent +=
        " + barrier repair cream";
    }
  }

  // total
  let total = 0;

  for (let i = 0; i < prices.length; i++) {
    total += prices[i];
    console.log(total);
  }

  let basketTotal = "";

  for (let i = 0; i < addToBasket.length; i++) {
    basketTotal += "--£" + prices[i] + "--  " + addToBasket[i] + "<br>";
  }

  document.getElementById("basketItems").innerHTML = basketTotal;
  document.getElementById("total").textContent = "Total: £" + total;

  console.log(addToBasket);
  console.log(prices);
  console.log(total);
};

//reveal results

document.getElementById("shareResults").onclick = () => {
  let result = "";

  for (let i = 0; i < skincareAnswers.length; i++) {
    result += skincareAnswers[i] + "<br>";
  }
  document.getElementById("results").innerHTML = result;
  document.getElementById("showBasket").style.display = "block";
};

//..skin care concerns..//

// for blackheads recommend pore strips
// for barrier repair recommend extra cream
// for rosacea recommend toner
// for hyperpigmentation recommend vitamin c and azelaic acid
// for eczema heavy duty cream
