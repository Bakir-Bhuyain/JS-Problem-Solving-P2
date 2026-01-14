// Find the friend with the smallest name.
// const heights2 = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];


const heights2 = ["rahim", "robin", "rafi", "ron", "rashed"];
function smallName(names){
      let lowestName = names[0];
      for(let name of names){
            if(name.length < lowestName.length){
                  lowestName = name;
            }
      }
      return lowestName;
}
const lowestNameIs = smallName(heights2);
console.log(lowestNameIs);