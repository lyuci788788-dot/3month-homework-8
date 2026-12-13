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
//     arr.length = 0
//   for (let i = 0; i < result.length; i++) {
//     arr.push(result[i])
//   }
//   return removed
// }
// console.log(mySplice(arr, 1, 2, "X", "C"));
// console.log(arr);

//QO'SHIMCHA

//1-masala

// function reverseArray(arrNums) {

//   let revers = arrNums.reverse()

//   return revers
// }
// console.log(reverseArray([1, 2, 3, 4, 5]));

//2-masala

// function combineArrays(arr1, arr2) {
//   let result = arr1.concat(arr2)
//   return result
// }
// console.log(combineArrays(["A", "B"], ["C", "D"]));

//3-mashq

// function makeSentence(params) {
//   let result = params.join(" ")
//   return result
// }
// console.log( makeSentence(["JavaScript", "is", "fun"]));

//4-mashq

// function flattenArray(params) {
//   let result = params.flat(Infinity)
//   return result
// }
// console.log(flattenArray([1, [2, [3, 4]], [5, [6]]]));

//5-mashq

// function removeDuplicates(arr) {
// let result = [] 
//   for (let i = 0; i < arr.length; i++) {
//     if(!result.includes(arr[i])){
//       result.push(arr[i])
//     }
//   }
// return result
// }
// console.log(removeDuplicates([1, 2, 2, 3, 3, 4, 4]));

//6-mashq

// function splitNumbers(...nums) {

//   let positiv = nums.filter((num) => num > 0)
//   let negativ = nums.filter((num) => num < 0)
//   let obj = {
//   positiv: positiv,
//   negtiv: negativ
// }
//   return obj
// }
// console.log(splitNumbers(5, -2, 8, -7, 0));

// 7-masala

// function doubleValues(number) {
//   let result = number.flatMap(function(item){
//     return [item,item ** 2]
//   })
//   return result
// }
// console.log(doubleValues([2, 3, 4]));

//8-mashq

// function calculateTotal(arr) {
//   let sum = arr.reduce(function(num1, item){
//     return num1 + item
//   },0)
//   return sum
// }
// console.log(calculateTotal([10, 20, 30, 40]));

//9-mashq
// let user = {
//   name: "Lyuci",
//   age: 16
// }

// let additional = {
//   city: "Xorazm",
//   hobby: "Blender"
// }
// function combineObjects(item1, item2) {
//   let result = {...item1, ...item2}
//   return result
// }

// console.log(combineObjects(user, additional));

//10-mashq
// function longestWord(arr) {

// let result = arr.reduce((arr1, arr2) =>{
//   return arr2.length > arr1.length ? arr2 : arr1},"")

// return result
// }

// console.log(longestWord(["cat", "elephant", "dog", "tiger"]));

//11-mashq

// function removeDuplicates(arr) {
//   let result = []
//   for (let i = 0; i < arr.length; i++) {
//     if(!result.includes(arr[i])){
//       result.push(arr[i])
//     }
//   }
//   return result
// }
// console.log(removeDuplicates([5, 2, 5, 3, 2, 8, 3]));

//12-mashq

// function secondLargest(arr) {
// let filter = arr.toSorted(function(a,b){
//   return a - b
// })
// return filter.at(-2)
// }

// console.log(secondLargest([10, 5, 20, 8, 15]));

//13-mashq

// function countWords(str) {
//   let split = str.split(" ")
// let rsult = 0
//   for (let i = 0; i < split.length; i++) {
//     rsult += 1
//   }
//   return rsult
// }
// console.log(countWords("JavaScript is very interesting"));

//14-mashq

// function findCommon(arr1, arr2) {
// let result = []
// for (let i = 0; i < arr1.length; i++) {
//   if (arr2.includes(arr1[i])) {
//     result.push(arr1[i])
//   }
// }
// return result
// }
// console.log(findCommon([1, 2, 3, 4], [3, 4, 5, 6]));

//15-mashq

// function reverseWords(str) {
//   let words = str.split(' ')
//   let result = []

//   for (let i = 0; i < words.length; i++) {
//     let reversedWord = ""
//     for (let j = words[i].length - 1; j >= 0; j--) {
//       reversedWord += words[i][j]
//     }
//     result.push(reversedWord)
//   }
//   return result.join(' ')
// }

// console.log(reverseWords("hello world javascript"))


//16-mashq

// let users = [
//   { name: "Alex", skills: ["HTML", "CSS"] },
//   { name: "Sam", skills: ["JavaScript", "React"] },
//   { name: "Max", skills: ["Blender", "HTML"] }
// ]

// function getAllSkills(user) {
//   let sum = []
// let a = user.forEach(function(skil) {
//   sum.push(skil.skills)
// });
// let result = sum.flat(Infinity)
// return result
// }
// console.log(getAllSkills(users));

//17-mashq

// function findPairs(arr, num) {
//   let result = []
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i +1; j < arr.length; j++) {
//       if (arr[i] + arr[j] === num) {
//       result.push([arr[i], arr[j]])
//     }
//     }
//   }
//  return result
// }
// console.log(findPairs([1, 2, 3, 4, 5, 6], 7));

//18-mashq
// function groupWords(arr) {
//   let ABS = {
//     a: [],
//     b: [],
//     c: []
//   }
//   for (let i = 0; i < arr.length; i++) {

//   if (arr[i].startsWith("a")) {
//       ABS.a.push(arr[i])
//   } else if (arr[i].startsWith("b")) {
//       ABS.b.push(arr[i])
//     } else if (arr[i].startsWith("c")) {
//       ABS.c.push(arr[i])
//   }
//   }

//   return ABS
// }

// console.log(groupWords(["apple", "ant", "banana", "book", "cat"]));

//19-mashq

// function mostFrequent(arr) {
//   let counts = {}
//   let maxCount = 0
//   let mostFrequentItem = null

//   for (let i = 0; i < arr.length; i++) {
//     let item = arr[i]
    
//     counts[item] = (counts[item] || 0) + 1

//     if (counts[item] > maxCount) {
//       maxCount = counts[item]
//       mostFrequentItem = item
//     }
//   }
//   return mostFrequentItem
// }

// console.log(mostFrequent([1, 2, 2, 3, 3, 3, 4, 2]));

//20=mashq
