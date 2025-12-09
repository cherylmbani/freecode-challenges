/*Character Limit
In this challenge, you are given a string and need to determine if it fits in a social media post. Return the following strings based on the rules given:

"short post" if it fits within a 40-character limit.
"long post" if it's greater than 40 characters and fits within an 80-character limit.
"invalid post" if it's too long to fit within either limit. */


function canPost(message) {
  if (message.length <= 40) {
    return "short post";
  } else if (message.length > 40 && message.length <= 80) {
    return "long post";
  } else {
    return "invalid post";
  }
}

console.log(canPost("This message is too long to fit into either of the characters limit for a social media post hence should not be allowed"));

/* Given a matrix (an array of arrays) of single letters and a word to find, return the start and end indices of the word in the matrix.

The given matrix will be filled with all lowercase letters (a-z).
The word to find will always be in the matrix exactly once.
The word to find will always be in a straight line in one of these directions:
left to right
right to left
top to bottom
bottom to top
*/

function findWord(matrix, word) {
  let newArray=[];
  matrix.forEach((array, rowIndex)=>{
    let arrayWord=array.join("");
    let arrayReversed=[...array].reverse()
    let arrayReversedWord=arrayReversed.join("");
    if (arrayWord===word){
      newArray.push([rowIndex, 0], [rowIndex, word.length-1]);
    }
    if (arrayReversedWord===word){
      newArray.push([rowIndex, 0], [rowIndex, word.length-1]);
    

    }
  })

  /* create an empty array
  go from column at index 0 to last one one and for each create
  an empty array that you push to the empty array
  Now go through each row.
  take the value of each row and at specific  column Index, add the column value to the inner arrays
  now loop through each array and find the match to the word

   */
    
  let columns=[];
  for (let i=0; i<=matrix[0].length-1; i++){
    columns.push([]);
  }
  matrix.forEach(row=>{
    row.forEach((value, colIndex)=>{
      columns[colIndex].push(value);
    })
  })
  columns.forEach((colArray, colIndex)=>{
    let colWord=colArray.join("");
    let colReversedWord=[...colArray].reverse().join();

    if (colWord===word){
      newArray.push([0, colIndex], [word.length-1, colIndex])
    }
  })

  /*Extension Extractor
Given a string representing a filename, return the extension of the file.

The extension is the part of the filename that comes after the last period (.).
If the filename does not contain a period or ends with a period, return "none".
The extension should be returned as-is, preserving case.
   */

function getExtension(filename) {
  if (!filename.includes(".") || filename.endsWith(".")){
    return 'none'

  }else {
    let fileArray=filename.split(".");
    let last=fileArray[fileArray.length-1];
    return last;
  }


}
console.log(getExtension("document.TXT"))

  
 




  return newArray;
}
console.log(findWord([["a", "c", "t"], ["t", "a", "t"], ["c", "t", "c"]], "cat"))


/*
s It the Weekend?
Given a date in the format "YYYY-MM-DD", return the number of days left until the weekend.

The weekend starts on Saturday.
If the given date is Saturday or Sunday, return "It's the weekend!".
Otherwise, return "X days until the weekend.", where X is the number of days until Saturday.
If X is 1, use "day" (singular) instead of "days" (plural).
Make sure the calculation ignores your local timezon
 */

function daysUntilWeekend(dateString) {
  let date=new Date(dateString);
  let specificDay=date.getDay();
  
  let saturday=6
  let numDays=saturday-specificDay;
  if (numDays > 0 && numDays !==0){
    return `${numDays} until the weekend`
  } else 
    return "It's the weekend"
  



  return numDays;
}
console.log(daysUntilWeekend("2025-12-06"))

/*
GCD
Given two positive integers, return their greatest common divisor (GCD).

The GCD of two integers is the largest number that divides evenly into both numbers without leaving a remainder.
For example, the divisors of 4 are 1, 2, and 4. The divisors of 6 are 1, 2, 3, and 6. So given 4 and 6, return 2, the largest number that appears in both sets of divisors.
 */

function gcd(x, y) {
  let smallest =Math.min(x, y);
  let largest=Math.max(x, y)
  let gcd=1; // starts at 1
  for (let i=1; i<=smallest; i++){
    if (smallest % i===0 && largest % i===0){
      gcd =i // if you find a matching, overwrites 1 with it

    }
  }

  return gcd;
}
console.log(gcd(654, 456))