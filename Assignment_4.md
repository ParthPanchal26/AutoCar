# Assignment 4

## Part A: Answers

### Answer 1

#### index.html

```html
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>

<body>

    <p class="paragraph-one">First Paragraph</p>
    <h2 id="heading-two">Heading Content</h2>

    <div class="card">card</div>
    <div class="card">card</div>
    <div class="card">card</div>
    <div class="card">card</div>

    <input type="email">

    <div id="container">Some text</div>

    <div id="notification">notification</div>

    <p id="intro">paragraph of intro</p>

    <div class="text-box" style="color: green;">should be green</div>

    <div id="box">box</div>

    <button id="show-alert">click me</button>

    <form id="signup-form">
        <input type="text" name="firstname" id="firstname" placeholder="firstname">
        <input type="text" name="lastname" id="lastname" placeholder="lastname">
        <input type="submit" value="Submit">
    </form>

    <form id="name-email-form">
        <input type="text" name="name" id="name">
        <input type="email" name="email" id="email">
        <input type="submit" value="submit">
    </form>

    <script src="./index.js"></script>
</body>

</html>
```

#### index.js

```js
const HeadingElement = document.getElementById('heading-two');

HeadingElement.textContent = "Heading changed"
```

---

### Answer 2

```js
document.querySelector('p').textContent = "Parth Panchal"
```

---

### Answer 3

```js
const element = document.getElementByClassName('highlight');
element.style.color = "blue"
```

---

### Answer 4

```js
let cards = document.getElementsByClassName('card')
cards[0].style.backgroundColor = "lightgray"
```

---

### Answer 5

`getElementById:`

- It selects only one element across web page by using element ID.

`querySelector:`

- It selects only the first element from the web by using either css selectors or html tag names.

### Answer 6

```js
message-box.style.fontSize = "20px"
```

---

### Answer 7

```js
document.querySelector('input').placeholder = "Enter your email";
```

---

### Answer 8

```js
document.querySelector('#heading').textContent = "Welcome to 
JavaScript"
```

---

### Answer 9

```js
info-box.innerHTML = "Hello, this is a message!"
```

---

### Answer 10

```js
container.style.border = "2px solid black"
```

---

## Part B: Answers

### Answer 11

```js
let cards = document.querySelectorAll('.card')

cards.forEach((ele) => ele.style.backgroundColor = "lightblue")
```

---

### Answer 12

```js
notification.style.padding = "15px 30px"
```

---

### Answer 13

```js
intro.style.fontSize = "18px"
```

---

### Answer 14

```html
<div class="text-box" style="color: green;">should be green</div>
```

---

### Answer 15

```js
document.querySelector('.box').style.height = "200px"
```

---

## Part C: Answers

### Answer 16

```js
const button = document.getElementById('show-alert')

button.addEventListener('click', () => alert("Button was clicked!"))
```

---

### Answer 17

```js
const button = document.getElementById('show-alert')

button.addEventListener('click', () => console.log("Button was clicked!"))
```

---

### Answer 18

```js
document.addEventListener('mousemove', () => console.log("Mouse is moving!"));
```

---

### Answer 19

```js
document.addEventListener('click', (e) => console.log(e.clientX, e.clientY));
```

---

### Answer 20

```js
document.addEventListener('keypress', (e) => console.log(e.key));
```

---

### Answer 21

```js
let form = document.getElementById('signup-form');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    console.log("Submitted")
        
});
```

---

### Answer 22

```js
button.addEventListener('click', () => button.textContent = "Clicked!")
```

---

### Answer 23

```js
document.addEventListener('keypress', (e) => {
    if(e.key === "enter" || e.key === "escape")
        console.log(e.key)
});
```

---

### Answer 24

```js
window.addEventListener('resize', () => console.log("Window resized"))
```

---

### Answer 25

```js
document.addEventListener('click', () => console.log("You clicked the window"))
```

---

## Part D: Answers

### Answer 26

```js
let form = document.getElementById('signup-form')

form.addEventListener('click', (e) => {
    e.preventDefault();
})
```

---

### Answer 27

```js
let form = document.getElementById('signup-form')

form.addEventListener('submit', (e) => {
    e.preventDefault();
    console.log(e.target.firstname.value)
    console.log(e.target.lastname.value)
})
```

---

### Answer 28

```js
let form = document.getElementById('name-email-form')

form.addEventListener('submit', (e) => {
    e.preventDefault();
    console.log(e.target.name.value)
    console.log(e.target.email.value)
})
```

---

### Answer 29

- To prevent form submittion we use a method `preventDefault`.
- It called withing the event handler which prevents browser's default behavior of submitting form and refreshing entire page.

---

### Answer 30

```js
let form = document.getElementById('name-email-form')

form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Form successfully submitted");
})
```

---
