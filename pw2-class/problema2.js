
/*  Problema 2.  Somatório 1 a N 
    Receba/armazene um valor N e exiba o resultado da soma de 1 até N. 
    O desafio deve ser feito utilizando estruturas de repetição.
*/
const N = 12;
let soma = 0;
for(let i=0;i<=N;i++){
    soma += i;
    console.log(soma)
}
console.log("A soma de 1 até " + N + " é: " + soma);