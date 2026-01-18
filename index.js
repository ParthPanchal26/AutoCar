// let logInterval = setInterval(logMessage, 4000)

// let i = 0;

// function logMessage() {
    
//     if(i >= 20) clearInterval(logInterval)
    
//     i += 5;
//     console.log(`Message sent`);
// }

let i = 0;

setInterval(() => {
    i += 5
    console.log("Message sent")

    if(i >= 20) clearInterval(this)

}, 4000)