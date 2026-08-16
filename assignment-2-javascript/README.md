# Assignment 2 - Javascript

## Question 1.

### Custom skin care routine with recommended items put in a basket, total added with discount included!

#### These are my files:

[index.html](https://github.com/naz01235/CFG-Assignments/blob/71d7b5804c422acc44055ef21847f72fcea03df3/assignment-2-javascript/index.html)
[quiz.html](https://github.com/naz01235/CFG-Assignments/blob/71d7b5804c422acc44055ef21847f72fcea03df3/assignment-2-javascript/quiz.html)
[script.js](https://github.com/naz01235/CFG-Assignments/blob/71d7b5804c422acc44055ef21847f72fcea03df3/assignment-2-javascript/script.js)
[style.css](https://github.com/naz01235/CFG-Assignments/blob/71d7b5804c422acc44055ef21847f72fcea03df3/assignment-2-javascript/style.css)

## Question 2.

I have also created an [assignmentpart2.js](https://github.com/naz01235/CFG-Assignments/blob/3b598af7b388647e4590549cc5148576aa1746f0/assignment-2-javascript/assignmentpart2.js) file to demonstrate my understanding

### 2.1

- Define unshift(), shift() and split()

unshift(), shift() are methods used to manipulate arrays where as the split() method is used to manipulate strings.

The .unshift() method is used to add items to the beginning of the array. You can add as many items as you want.

The .shift() method is used to remove the first item of an array.

.split() method is used to divide a string into an array of substrings, based on the separator of your choice. It does not change the original string.

- Using the topic of “CFGdegree”, provide an example of unshift(), shift() and split(). (E.g.The theme could be the different CFGdegree streams.)

If we have an array named CFGdegree with the two streams Software Engineering and Data Analytics

`const CFGdegree = ["Software Engineering", "Data Analytics"];`

We can add "Full Stack" to it using the .unshift() method. For example:

`CFGdegree.unshift("Full Stack");`

We can check this using console.log before and after to see it update to "[ 'Full Stack', 'Software Engineering', 'Data Analytics' ]"

Next, we can use the .shift() method to remove the first item, which has now been updated to "Full Stack" from the CFGdegree array:

`CFGdegree.shift()`

This will leave us with the original array! "[ 'Software Engineering', 'Data Analytics' ]"

Moving onto .split(), if we start with the string, and log the string on the console:

`let cfgDegree = "Software Engineering, Full Stack, and Data Analytics"`

We are able to see "Software Engineering, Full Stack, and Data Analytics". When applying the .split () For example:

`const newArray = cfgDegree.split(",");`

When we log it on the console it returns "[ 'Software Engineering', ' Full Stack', ' and Data Analytics' ]"

### 2.2

- Define object methods

Objects are data structures that store information using key value pairs and methods define what they can do. An object method is a function stored as a property of an object which means it can access and manipulate the object's data

- Using the topic of “Programming Languages”, create a new object and object methods.

This is displayed in [my assignmentpart2.js](https://github.com/naz01235/CFG-Assignments/blob/3b598af7b388647e4590549cc5148576aa1746f0/assignment-2-javascript/assignmentpart2.js) file.

### 2.3

- Explain the onmouseover event

This event gets triggered when the user moves their mouse pointer over a specific element on a webpage

- Explain two other DOM events of your choosing

_.onclick_

This event gets triggered when the user uses their mouse to click a specific element on a webpage

_keyup_

This event is triggered by the user letting go of a keyboard key after pressing it
