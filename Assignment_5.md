# Assignment 5

## Part A: Answers

### Answer 1

```js
setTimeout(() => console.log("Hello"), 5000)
```

---

### Answer 2

```js
setInterval(() => console.log("Goodbye"), 3000)
```

---

### Answer 3

`output`

```
Start
Timer finished
```

---

### Answer 4

```js

let logInterval = setInterval(logMessage, 4000)

let i = 0;

function logMessage() {
    
    if(i >= 20) clearInterval(logInterval)
    
    i += 5;
    console.log(`Message sent`);
}
```
---
### Answer 5
`ouptut`
```

```