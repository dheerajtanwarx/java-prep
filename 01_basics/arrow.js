const user = {
    username: "dheeraj",
    price: 999,
    
    //yaha pr hum this ka use current context ko refer krne ke liye use kr rhe h
    welcomeMessage: function(){
        console.log(`${this.username}, welcome to website`);
        // console.log(this)  
    }
    
}

// user.welcomeMessage()
// user.username="sam"
// user.welcomeMessage()

// console.log(this)


function chai(){
    let username = "Dheeraj"
    console.log(this.username)
}
chai()

const chai2 = function(){
    let username = "Dheeraj"
    console.log(this.username)
}
chai2()

const chai3 = () =>{
     let username = "Dheeraj"
    console.log(this.username)
}
chai3()

//hence : function me this keyword use ni ho skta

//arrow function ko likhne ke multiple ways hai

//const chai4 = (num1, num2) => {
   // return num1+num2;
//} //ye method hai return ke sath use karne ka
//console.log(chai4(3,4));

// const chai5 = (num1, num2) => num1+num2; //ye trika hai bina curly brackets ke use krne ka isme hum return satement ni lga skte
// console.log(chai5(4,5))

// const6 = () => ({username:"Dheeraj"}) //ye hai objects ke liye kyu ki function me object define krne ke liye hum humesa objects ko round brackets me hi define kr skte h
// console.log(const6()) 