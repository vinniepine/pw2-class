// n.1
const grade1 = 8.00;
const grade2 = 9.00;
const grade3 = 10.00;
const grade4 = 11.00;

let grades = [grade1, grade2, grade3, grade4]
let avg = (grades[0] + grades[1] + grades[2] + grades[3]) / grades.length+1;

console.log('A média final é: '+ avg);
// n.2 
const N = 12;
let soma = 0;
for(let i=0;i<=N;i++){
    soma += i;
    console.log(soma)
}
console.log("A soma de 1 até " + N + " é: " + soma);