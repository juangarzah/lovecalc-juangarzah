// Function for Random Love Calculator similar to https://www.lovecalculator.com/
function loveCalc(name1, name2) {
  let comp = Math.floor(Math.random() * 100) + 1;
  console.log(`The love compability between ${name1} and ${name2} is ${comp} percent`)
}
// First trial test
loveCalc("John", "Sarah");
// Then 10 more couples
loveCalc("James", "Mary");
loveCalc("Robert", "Patricia");
loveCalc("John", "Jennifer");
loveCalc("Michael", "Linda");
loveCalc("William", "Elizabeth");
loveCalc("David", "Barbara");
loveCalc("Richard", "Susan");
loveCalc("Joseph", "Jessica");
loveCalc("Thomas", "Sarah");
loveCalc("Charles", "Karen");

// Tested at https://runjs.app/play