//promise ko hum aise create krke kisi variable me bhi store kr skte hai
const promiseOne = new Promise(function (resolve, reject) {
    setTimeout(function () {
        console.log("first async task is completed")
        resolve()
    }, 2000)
})
//yaha pr hum promise ko consume kar rhe hai kyuki .then ka direct connection resolve ke sath hota hai
promiseOne.then(function () {
    console.log("first promise consumed")
})




//promise ko hum direct bhi create kr skte hai bina kisi variable me store kiye 
new Promise(function (resolve, reject) {
    setTimeout(function () {
        console.log("second async task is completed")
        resolve()
    }, 2000)
}).then(function () {
    console.log("Second promise consumed")
})




//kisi bhi promise me se data ko aise pass kiya jata hai .then ke andar 
const promiseThird = new Promise(function (resolve, reject) {
    setTimeout(function () {
        resolve({ username: "chai", email: "chai@example.com" })
    }, 2000)
}).then(function (userData) {
    console.log(userData)
    console.log("third promise resolved")
})



//aise error yani reject ka use kiya jata hai dono condition ko check krne ke liye error ko true ya false karke dekho
const promiseFourth = new Promise(function (resolve, reject) {
    setTimeout(function () {
        let error = false
        if (!error) {
            resolve({ username: "Dheeraj", password: "12345" })
        } else {
            reject('ERROR: Something went wrong')
        }
    }, 2000)
})
//yaha pr hum chaining kar rhe h matlab data ko chaining ke through transfer kr rhe hai
promiseFourth
    .then(function (userData) {
        console.log(userData)
        return userData.username
    })
    .then(function (username) {
        console.log(username)
    })
    .catch(function (e) {
        console.log(e)
    }).finally(() => {
        console.log("promise is either rejected or resolved ")
    })



const promiseFifth = new Promise(function (resolve, reject) {
    let error = false
    setTimeout(function () {
        if (!error) {
            resolve({ userName: "javascript", password: "1234" })
        } else {
            reject("ERROR: JS went wrong ")
        }
    }, 2000)
})

async function consumePromiseFive() {
    try {
        const response = await promiseFifth
        console.log(response)
        console.log("promise five is resolved")

    } catch (error) {
        console.log(error)
    }
}

consumePromiseFive()


//data ko access karne ke do tarike ya phir ye keh sakte hai ki promise ko consume krne ke do tarike hote hai 
// ek async await ka use karke or dusra .then ka use

//async await 

async function getAllUsers() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users') //fetch() khud ek Promise return karta hai
                                                                               //Isliye tumhe alag se promise banane ki zarurat nahi padti.
        const data = await response.json()
        console.log(data)

    } catch (error) {
        console.log("Error", error)
    }
}
getAllUsers()





fetch('https://jsonplaceholder.typicode.com/users')
    .then((response) => {       //	•	response.json() bhi Promise return karta hai
        //•	isliye next .then() me data milta hai
        return response.json()
    }).then((data) => {
        console.log(data)
    }).catch((error) => console.log(error))