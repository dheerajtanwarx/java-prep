 //sigleton (ye ek object bnane ka trika h )
//object.create
//ye hi hota hai constructur method ke through or isi ke andar singleton bnta hai


 //object literals(ye ek dusra trika hai objects bnane ka)


 const mySymbol = Symbol("key1") //ye ek special data type h

 const JsUser = {
    name:"Hitesh" , //by default system me jo humne key (name) di hai usko as a string treat krta hai name bhi likh skte hai or "name" aise bhi
    "full name":"Dheeraj saini", //isko access krne ke liye . opt ni use hota
    age:18,
    [mySymbol]: "mykey1", //symbol ka type string ni hota isiliye isko alg tarike se access krna pdta h jo ki niche diya h
    location:"Jaipur ",
    email:"Dheeraj@gmail.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
     }

     //ab object me values ko access kaise karte hai
     //values ko access krne ke do tarike hai
     //ek hai JsUser.email or dusra hai JsUser["email"] ye dusra tarika tbb kaam ata h jab apn key ke beech me space lga dete hai jaise "Full name"
       // console.log(JsUser.email)
//also
     //  console.log(JsUser["email"])
       // console.log(JsUser[mySymbol]) //symbol ko access kiya jata h kyuki iski key koi string type ki ni hoti

       // JsUser.email = "aman@gmail.com" //iss trh hum values ko overrite kr skte h
       // Object.freeze(JsUser) //iske baad hum value me koi bhi changes ni kr skte 
       // JsUser.email = "shiva@gamil.com" // ye value overrite ni hogi aman@gmail hi rhe ga email me
       // console.log(JsUser.email)




       const course = { 
              coursename: "js in hindi",
              price : "999",
              courseInstructor:"Hitesh"

       }

       const{courseInstructor:instructor} = course
//ye ek short mwethod hai values ko access krne ka isko destructure bolte hai
       console.log(instructor);
       