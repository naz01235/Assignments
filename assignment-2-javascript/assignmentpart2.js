// Question 2.1

//unshift

const CFGdegree = ["Software Engineering", "Data Analytics"];
console.log(CFGdegree);
CFGdegree.unshift("Full Stack");
console.log(CFGdegree);

//shift()

CFGdegree.shift();
console.log(CFGdegree);

//.split

let cfgDegree = "Software Engineering, Full Stack, and Data Analytics";
console.log(cfgDegree);

const newArray = cfgDegree.split(",");
console.log(newArray);

// Question 2.2

//- Using the topic of “Programming Languages”, create a new object and object methods.
const programmingLanguages = {
  name: "JavaScript",
  age: 30,
  creator: "Brendan Eich",
  originatedIn: "USA",
  popular: true,

  sayHi() {
    return `Hello I am ${this.name} and I am ${this.age} years old`;
  },

  isPopular() {
    if (this.popular) {
      return `It's ${this.popular}, I am popular`;
    } else {
      return `It's ${this.popular}, I am not popular`;
    }
  },

  addAge(newAge) {
    this.age += this.age + newAge;
    return `I have grown older, now I am ${this.age}`;
  },

  movedTo(newLocation) {
    this.originatedIn = newLocation;
    return `I have re-located to: ${this.originatedIn}`;
  },
};

console.log(programmingLanguages.sayHi());
console.log(programmingLanguages.isPopular());
console.log(programmingLanguages.addAge(1));
console.log(programmingLanguages.movedTo("United Kingdom"));
