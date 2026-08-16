let userName;
let userAge;
let skincareAnswers = [];
let skincareRecommendations = [];
let addToBasket = [];
let productPrices = [];
let total = 0;

//QUIZ PAGE

// change title name
document.getElementById("submitName").onclick = () => {
  userName = document.getElementById("yourName").value;
  console.log(userName);
  document.getElementById("quizName").textContent =
    `${userName}'s SKIN CARE QUIZ`;
};

// be able to press enter after typing in name/age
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
  userAge = document.getElementById("yourAge").value;
  console.log(userAge);

  if (userAge >= 45) {
    skincareAnswers.push("mature skin");
    console.log(skincareAnswers);
  }

  if (userAge >= 25) {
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
  document.getElementById("interestedInRetinol").textContent = "Noted ✅";
};

// would not like retinol recommendations
document.getElementById("recommendationsNo").onclick = () => {
  document.getElementById("interestedInRetinol").textContent = "Noted ✅";
};

// want retinal
document.getElementById("strongerYes").onclick = () => {
  skincareRecommendations.push("retinal");
  console.log(skincareRecommendations);
  document.getElementById("usedRetinoid").textContent = "Noted ✅";
};

// want retinol
document.getElementById("strongerNo").onclick = () => {
  skincareRecommendations.push("retinol");
  console.log(skincareRecommendations);
  document.getElementById("usedRetinoid").textContent = "Noted ✅";
};

//select skin type
const addSkinAnswer = (answer) => {
  skincareAnswers.push(answer);
  console.log(skincareAnswers);
  document.getElementById("nextQuestion").textContent = "Noted ✅";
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
  document.getElementById("lastQuestion").textContent = "Noted ✅";
  alert("You have unlocked 10% off your skincare basket!🤩");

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

  const addProduct = (product, price) => {
    addToBasket.push(product);
    productPrices.push(price);
  };

  // if skintype is true these are cleanser and moisturiser recommendations
  if (isDry === true) {
    document.getElementById("recommendations").textContent =
      "hydrating cleanser + rich moisturiser";

    addProduct("moisturising cleanser", 9);
    addProduct("rich moisturiser", 7);
  } else if (isOily === true) {
    document.getElementById("recommendations").textContent =
      "oily skin cleanser + gel moisturiser";

    addProduct("oily skin cleanser", 8);
    addProduct("gel moisturiser", 6);
  } else if (isCombination === true) {
    document.getElementById("recommendations").textContent =
      "rebalancing cleanser + gel moisturiser";

    addProduct("rebalancing cleanser", 9);
    addProduct("gel moisturiser", 7);
  } else if (isSensitive === true) {
    document.getElementById("recommendations").textContent =
      "oat cleanser + oat moisturiser";

    addProduct("oat cleanser", 8);
    addProduct("oat moisturiser", 9);
  } else if (isNormal === true) {
    document.getElementById("recommendations").textContent =
      "ordinary cleanser + moisturiser";

    addProduct("ordinary cleanser", 9);
    addProduct("ordinary moisturiser", 5);
  }

  addProduct("SPF 50++", 9);

  // add retinoid choices

  for (let i = 0; i < skincareRecommendations.length; i++) {
    if (skincareRecommendations[i] === "retinol") {
      addProduct("retinol", 14);
      document.getElementById("recommendations").textContent += " + retinol";
    } else if (skincareRecommendations[i] === "retinal") {
      addProduct("retinal", 19);
      document.getElementById("recommendations").textContent += " + retinal";
    }
  }

  //add skin concern choices

  for (let i = 0; i < selectedConcerns.length; i++) {
    if (selectedConcerns[i].value === "acne") {
      addProduct("acne cream", 14);
      document.getElementById("recommendations").textContent += " + acne cream";
    }
    if (selectedConcerns[i].value === "rosacea") {
      addProduct("soothing toner", 9);
      document.getElementById("recommendations").textContent +=
        " + soothing toner";
    }
    if (selectedConcerns[i].value === "eczema") {
      addProduct("emollient cream", 6);
      document.getElementById("recommendations").textContent +=
        " + emollient cream";
    }
    if (selectedConcerns[i].value === "aging") {
      addProduct("firming serum", 12);
      document.getElementById("recommendations").textContent +=
        " + firming serum";
    }
    if (selectedConcerns[i].value === "hyperpigmentation") {
      addProduct("azelaic acid", 9);
      document.getElementById("recommendations").textContent +=
        " + azelaic acid";
    }
    if (selectedConcerns[i].value === "blackheads") {
      addProduct("pore strips", 7);
      document.getElementById("recommendations").textContent +=
        " + pore strips";
    }
    if (selectedConcerns[i].value === "barrier repair") {
      addProduct("barrier repair cream", 8);
      document.getElementById("recommendations").textContent +=
        " + barrier repair cream";
    }
  }

  // add up basket items

  let basketTotal = "";
  total = 0;

  for (let i = 0; i < productPrices.length; i++) {
    total += Number(productPrices[i]);
    console.log(total);
  }

  for (let i = 0; i < addToBasket.length; i++) {
    basketTotal += "--£" + productPrices[i] + "--  " + addToBasket[i] + "<br>";
  }

  document.getElementById("basketItems").innerHTML = basketTotal;
  document.getElementById("total").textContent = "Total: £" + total;

  console.log(addToBasket);
  console.log(productPrices);
  console.log(basketTotal);
};

//reveal skincare quiz results

document.getElementById("shareResults").onclick = () => {
  let result = "";

  for (let i = 0; i < skincareAnswers.length; i++) {
    result += skincareAnswers[i] + "<br>";
  }
  document.getElementById("results").innerHTML = result;
  document.getElementById("recommendationPart").style.display = "block";

  // apply discount

  let discount = total / 10;
  let totalWithDiscount = total - discount;

  console.log(discount);
  console.log(totalWithDiscount);

  document.getElementById("discount").innerHTML =
    "Your 10% discount is £" + discount.toFixed(2);

  document.getElementById("newTotal").innerHTML =
    "Your updated total is £" + totalWithDiscount.toFixed(2);

  document.getElementById("discount").style.display = "block";
  document.getElementById("discount").style.color = "hotpink";
};
