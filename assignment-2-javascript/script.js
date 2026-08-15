//This JavaScript Assignment is creative. We will look for and mark:
// 1.	Good code practices (e.g. comments, variable naming, formatting)
// 2.	Creativity that is taken to implement the answer
// 3.	Using constructs taught in all JavaScript lessons
// 4.	Effective use of coding constructs (correct location, choice makes sense)

//Create a web app that takes input from the user and updates the web page based on the input.
// The HTML and CSS should be simple but present. The primary focus is on JavaScript.

// ●	Use boolean values
// ●    and if..else statements to branch the logic of your program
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
if (document.getElementById("submitName")){
let name;
let age;
let skincareAnswers = [];
let skincareRecommendations = [];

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
};

//reveal results

document.getElementById("shareResults").onclick = () => {
  let result = "";

  for (let i = 0; i < skincareAnswers.length; i++) {
    result += skincareAnswers[i] + "<br>";
  }
  document.getElementById("results").innerHTML = result;
};
};
// BASKET PAGE
if (document.getElementById("showBasket")) {

document.getElementById("showBasket").textContent = "Here are your recommendations based on your results!";

}
//reveal results again with recommendations

// budget: low or high

// moisturiser + cleanser
//if skintype dry
//if skintype oily
//if skintype combination
//if skintype sensitive
//if skintype normal

//retinol, retinal or none

//everyone gets an SPF

//..skin care concerns..//

// for blackheads recommend pore strips
// for barrier repair recommend extra cream
// for rosacea recommend toner
// for hyperpigmentation recommend vitamin c and azelaic acid
// for excema heavy duty cream
