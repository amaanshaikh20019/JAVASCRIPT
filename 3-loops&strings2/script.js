// for loop
// //Print 1 to 5
for(let count = 1; count<=5; count++){
    console.log("Apna college")
}

for(i = 1; i<=5; i++){
    console.log("i = ", i)
}

//calculate sum of 1 to 5
let sum = 0;
let n = 10;
for(let s = 1; s <= n; s++){
    sum = sum + s;
}
console.log("sum = ", sum);

//while loop

let w = 1;
while(w <= 5) {
    console.log("w = ", w);
    w++;
}

//do while-guarantee atleast 1 run
 let d = 20;
 do{
    console.log("apna college");
    d++;
 }while(d <= 10);

 //for of loop-use to add loops on strings and arrays
let str = "ApnaCollege";
let size = 0;

for(let val of str){
    console.log(val);
    size++;
}
console.log("string size = ", size);

//for in loops-used to get keys from object and also used for arrays

let student = {
    name : "Amaan SHaikh",
    age : 20,
    cgpa : 7.50,
    isPass : true,
};
for(let key in student){
    console.log("key = ", key, "value = " ,student[key]);
} 

//practice-print all even numbers from 0 to 100
let num = 0;
for(num = 0; num <= 100; num++ ){
    if(num %2 === 0){                      //even number condition (!== 0)odd number condition
        console.log(num , "is even");
    

    }
}

// practice question-create a game where you start with any random number.
// ask the user to keep guessing the number until the user enter correct value

let gameNum = 25;

let userNum = prompt("Guess the game number : ");

while(userNum != gameNum){
userNum = prompt("you entered wrong number. guess gain : ")

}
console.log("congratulations,you entered the correct number");