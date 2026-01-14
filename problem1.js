// Find the lowest number in the array below.
// const heights2 = [167, 190, 120, 165, 137];


// const heights2 = [167, 190, 120, 165, 137];
// function lowestNumbers(numbers){
//       let lowest = numbers[0] ;
//       for(let i = 1; i < numbers.length ; i++){
//             if(numbers[i]<lowest){
//                   lowest = numbers[i];
//             }
//       }
//       return lowest;
// }
// const smallestNumber = lowestNumbers(heights2);
// console.log(smallestNumber);



const heights2 = [167, 190, 120, 165, 137];
function lowestNumbers(numbers){
      let lowest = numbers[0] ;
     for(let number of numbers){
      if(number< lowest){
            lowest =number;
      }
     }
      return lowest;
}
const smallestNumber = lowestNumbers(heights2);
console.log(smallestNumber);