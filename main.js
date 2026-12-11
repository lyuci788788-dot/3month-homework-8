//1-mashq

// function strCompare(strr) {
// let str = strr.replace(/\d/g, "")
// let nums = strr.match(/^\d+/)
// let nume = strr.match(/\d+$/)
// let numbersS = Number(nums)
// let numbersE = Number(nume)
// if(numbersS > numbersE){
//   return (`++${str}++`);
// }else{
//   return (`--${str}--`);
// }
// }
// console.log(strCompare("12Javascript21"));

//2-mashq

// function array(arr) {
//   let Barray = []
//   for (let i = 0; i < arr.length; i++) {
//     if(arr[i].startsWith("b")){
//       Barray.push(arr[i])
//     }
//   }
//   return Barray
// }
// console.log(array(["exam", "board", "right", "black"]));

//3-mashq

// function ssttrr(str) {
//   let result = ""
//   for (let i = 0; i < str.length; i++) {
//     result += str[i]
//     result += str[i]
//   }
//   return result
// }
// console.log(ssttrr("String"));


//4-mashq

// function srigToArry(str, num) {
//   let result = []
//   for (let i = 0; i < num; i++) {
//     result.push(str[i])
//   }
//   return result
// }
// console.log(srigToArry("Hello", 3));

//5-masala

// function testJackpot(arr) {
// for (let j = 1; j < arr.length; j++){
//   if(arr[j] !== arr[0]){
//     return false
//   }
// }
// return true
// }
// console.log(testJackpot(["@","@","@","@","@"]));


//6-masala

// function getSrtingLength(arr) {
//   let result = []
//   for (let i = 0; i < arr.length; i++) {
//     result.push(arr[i].length)
//   }
//   return result
// }
// console.log(getSrtingLength(["cat", "dog", "duck"]));

//7-masala

// function getString(arr) {
//   let result = []
//   for (let i = 0; i < arr.length; i++) {
//     if(!arr[i].match(/\d/ )){
//       result.push(arr[i])
//     }
//   }
//   return result
// }
// console.log(getString(["salom", "a12", "b", "3d3"]))

//8-masala

// let arr = [12, 33, 11, 5, 2, 7]
// let result = arr.toSorted(function(a,b){
//   return b-a
// })
// console.log(result);

//9-masala

// function aaaa(kavichki) {
//   const stack = [];
//   const pairs = {
//     ')': '(',
//     '}': '{',
//     ']': '[',
//   };

//   for (let char of kavichki) {
//     if (char === '(' || char === '{' || char === '[') {
//       stack.push(char);
//     } else if  
//       (stack.pop() !== pairs[char]) {
//         return false
//     } else {
//       return false
//     }
//   }

//   return stack.length === 0
// }
// console.log(aaaa("shhs"));

//10-masala

// let arr = ["A", "B", "C", "D", "E"]

// function mySplice(arr, start, deleteCount, ...items) {
//   let result = []
//   let removed = []

//   for (let i = 0; i < start; i++) {
//     result.push(arr[i])
//   }
//   for (let i = 0; i < items.length; i++) {
//     result.push(items[i])
//   }
//   for (let i = start + deleteCount; i < arr.length; i++) {
//     result.push(arr[i])
//   }
  
//   for (let i = start; i < start+deleteCount; i++) {
//     removed.push(arr[i])    
//   }
//   return arr
// }
// console.log(mySplice(arr, 1, 2, "X", "C"));

