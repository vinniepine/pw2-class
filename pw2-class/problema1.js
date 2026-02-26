/*  Problema 1. Criar 4 variáveis para receber as notas de um aluno,
    calcular e mostrar a média desse aluno.
*/
const grade1 = 8.00;
const grade2 = 9.00;
const grade3 = 10.00;
const grade4 = 11.00;

let grades = [grade1, grade2, grade3, grade4]
let avg = (grades[0] + grades[1] + grades[2] + grades[3]) / grades.length+1;

console.log('A média final é: '+ avg);