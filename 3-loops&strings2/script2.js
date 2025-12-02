//strings
let str = "ApnaCollege";

//to calculate position of string
console.log(str[0]);

//to calculate size of string
console.log(str.length);

//template literals-it is a special type of strings
let specialString = `This is a template literal`;
console.log(specialString);

//Example

let obj = {
    item: "pen",
    price: 10,
};
// console.log("The cost of",obj.item, "is ",obj.price,"rupees");
// to combine the above string in single sentence we use template literals

let output = `the cost of ${obj.item} is ${obj.price} rupees`;
console.log(output);

//escape character- 1) \n- next line 2) \t - tab space
console.log("Apna\nCollege")

//SLICE METHOD
let strr = "abcdefg";
console.log(strr.slice(1,3)); 

//concatanation-joins str2 with str1

let str1 = "apna";
let str2 = "college";

let result = str1.concat(str2);
console.log(result);

//search & replace

let str5 = "hello";

console.log(str5.replace("h" ,"y"));