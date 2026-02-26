
/*  Problema 3. Crie uma variável para receber o salário 
    de um funcionário e aumentá-lo em 20%. Após o aumento, 
    calcule o INSS desse funcionário que é de 8%. mostre o 
    salário inicial, o salário com o aumento e o desconto 
    do INSS o salário final.
*/ 

const rl = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Digite o salário do funcionário: ", function(valor){
        let initWage=parseFloat(valor);
        newWage = initWage *1.2;
        let SSdiscount = newWage * 0.08;
        let finalWage = newWage - SSdiscount;
    
        console.log("\nSalário inicial: R$ " + initWage.toFixed(2));
        console.log("Salário com aumento: R$ " + newWage.toFixed(2));
        console.log("Desconto INSS (8%): R$ " + SSdiscount.toFixed(2));
        console.log("Salário final: R$ " + finalWage.toFixed(2));

    rl.close();
})