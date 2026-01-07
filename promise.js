
             // PROMISE in JS
// the solution to callback hell is promsie

// Promises JavaScript ka aik feature hain jo is baat ka wada kartay hain ke koi kaam abhi complete nahi hua, lekin future mein ya to successfully complete hoga ya fail hoga. Jab hum server se data mangwatay hain, database se query chalate hain ya file read kartay hain, to result foran nahi milta. Promise humein yeh handle karne mein madad deta hai bina code ko block kiye. Promise ke teen states hotay hain: pending (abhi kaam chal raha hai), fulfilled (kaam successfully ho gaya), aur rejected (kaam fail ho gaya).
// Example 1: Simple promise
// const promise1 = new Promise((resolve, reject) => {
//   resolve("Data mil gaya");
// });

// promise1.then(result => console.log(result));

// Example 2: Delay ke sath promise
// const promise2 = new Promise((resolve) => {
//   setTimeout(() => {
//     resolve("2 second baad response aaya");
//   }, 2000);
// });

// promise2.then(msg => console.log(msg));

// // Example 3: Error case
// const promise3 = new Promise((resolve, reject) => {
//   reject("Error aa gaya");
// });

// promise3.catch(err => console.log(err));


// console.log("This is Promises")

// // Promise means promise of code execution
let prom1 = new Promise((resolve, reject) => {
    let a = Math.random()
    // console.log(a)
    if (a>0.5) {
        reject("No random number was supporting you")
    } else {
        setTimeout(() => {
        console.log("Yes i am done")
        resolve("Abdullah")
    }, 1000);
    }
    
})

let prom2 = new Promise((resolve, reject) => {
    let a = Math.random()
    // console.log(a)
    if (a>0.5) {
        reject("No random number was supporting you 2")
    } else {
        setTimeout(() => {
        console.log("Yes i am done 2")
        resolve("Abdullah 2")
    }, 1000);
    }
    
})

// Promise.all() waits for all promises to resolve and returns the array of their results , if anyone fails it becomes error and all others results are ignored
// let prom3 = Promise.all([prom1,prom2])
// prom3.then((a) => {
//     console.log(a)
// }).catch(err => {
//     console.log(err)
// })

// Promise.allSettled() allSettled use krny sy apko apny sarry promises chahy wo resolve hon ya reject hon dono k status or reasons mil jayegy. like ye matter nhi krta k resolve ya rject ho rhy hain. agar rject ho gye to status or reason mil jaeygy or agar resolve ho gaye to status or values mil jayegyin
// let prom3 = Promise.allSettled([prom1,prom2])
// prom3.then((a)=> {
//     console.log(a)
// }).catch(err=>{
//     console.log(err)
// })

//Promise.race() promsie.race() ka mtlab ye k hum promises k darmyaan race krwa rhy hain jo pehly resolve ya reject ho rha hoga wo a jayega simple
// let prom3 = Promise.race([prom1,prom2])
// prom3.then((a)=>{
//     console.log(a)
// }).catch(err=>console.log(err))


// Promise.any() Promise.any sy apko wo first promsie mil jayega jo resolve hoga. waits for the first promise to be fullfilled and its result becomes the ouput if all promises got rejected it throws an aggregate error
// let prom3 = Promise.any([prom1,prom2])
// prom3.then((a)=>{
//     console.log(a)
// }).catch(err=>console.log(err))


// Promise.resolve(value) Promise.resolve() makes a resolved promise with the given value. mtlab apny jo value di usko resolved promise show kryga. to directly make a resolved promise
// let prom3 = Promise.resolve(prom1)
// prom3.then((a) => {
//     console.log(a)
// }).catch(err => {
//     console.log(err)
// })

// Promise.reject(value) Promise.reject() makes a rejected promise with the given value. mtlab apny jo value di usko rejected promise show kryga. to directly make a rejeted promise
// let prom3 = Promise.reject(prom1)
// prom3.then((a) => {
//     console.log(a)
// }).catch(err => {
//     console.log(err)
// })



// jb oper wala function run ho jaye mtlab resolve ho jaye to tb ye chala dena
// prom1.then((a) => { // agar promise sahi run hogya to then chala do
//     console.log(a)
// }).catch((err) => { // agar prmse mein koi error ata ha ya koi rola hota hai task mein to catch chala do
//     console.log(arr)
// }) 


// Exercise 1
// function loadScript(src){
//     return new Promise((resolve, reject) => {
//         let sc = document.createElement("script")
//         sc.src = src

//         sc.onload = () => resolve("The script loaded successfully.")
//         sc.onerror = () => reject("The script was unable to load.")

//         document.head.append(sc)
//     })
// }
// loadScript("./script.js").then(msg => console.log(msg))
// .catch(err=>console.log(err))


// Exercise 2
// let promise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         console.log("Hello World")
//         resolve("The Resolved worked successfully")
//         reject("The reject works")
//     }, 1000);
// })
// promise.then(msg=>console.log(msg))
// promise.catch(err=>console.log(err))

// Exercise 3 -- rejection practice
// const promise = new Promise((resolve, reject) => {
//     let randomNumber = Math.random()
//     if (randomNumber > 0.5) {
//         resolve("The random number is greater then 0.5")
//     }
//     else {
//         reject("The number is smaller then 0.5")

//     }
// })
// promise.then(msg=>console.log(msg)).catch(err=>console.log(err))