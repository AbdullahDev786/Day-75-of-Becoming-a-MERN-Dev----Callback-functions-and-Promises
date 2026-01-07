// callback function simply aik function hota hai jo ksi function andar ja kr run hota hai
/// callback function means you want to call a function when a function executes


// javascript asynchronous nature ki language hai like normally aesy hona chhaiye k jo pehly likha hai wo execute hona chahiye and most hota bhi hai like abhi hum ye expect krty hain k sb sy pehly ye do console chaly gy then pehla timeout chaly ga then doosra then last wala console. but aesa nhi hai. ye pehly do console jis order sy likhy gye hain unko chalaye ga then ye pehyl tiemout or doosry timeout dno ko taal/skip kr dega or seedha last waly console ko chalae ga qk script rukti ni hai wo run hoti hi jayegi is liye last console k baad ye ab pehly waly timeout ko chalaye ga qk wo pehly likha gya hai and then ye doosry timeout ko chalaye ga
// console.log("The script is working...")
// console.log("Abdullah is Hacker")


// setTimeout(() => {
//     console.log("I am inside the setTimeout ")
// }, 0);
// setTimeout(() => {
//     console.log("I am inside the setTimeout 2")
// }, 0);


// console.log("The End")


                    // CALLBACK FUNCTION
// a callback function is a function passed into another function as an arguement, which is then invoked inside the outer function to complete the action

// for example
// so i have created a function laodScript which have src and callback as arguements itself. then i created a script ta using js inside loadscript and then provided the src as path and onload(when the script gets loaded) it should run the callback which is a function that i created just before it in which i am just printing the arguement provided in callback. and this is how callback functions work
// const callback = (arg) => {
//     console.log(arg)
// }
// const loadScript = (src, callback) => {
//     let sc = document.createElement("script")
//     sc.src = src
//     sc.onload = callback("Harry")
//     document.head.append(sc)
// }

// loadScript("https://cdnjs.cloudflare.com/ajax/libs/prism/9000.0.1/prism.min.js", callback)

// we can have callback and callbacks in functions but this makes the code very complex so here promise come. when there is a ladder of nested callbakcs we call it pyramid of doom. here is the exmaple of nested callbacks
// function anotherCallback() {
//     console.log("nothing")
// }
// function callback(arg, anotherCallback) {
//     console.log(arg)
//     anotherCallback()
// }
// function attachScript(src, callback) {
//     let sc = document.createElement("script")
//     sc.src = src
//     sc.onload = callback("Abdullah", anotherCallback)
//     document.head.append(sc)

// }
// attachScript("https://cdn.js",callback)

