function perguntar(pergunta){
    const rl = require('readline').createInterface({
        input: process.stdin,
        output: process.stdout
    });
    
    return new Promise(resolve=>
        rl.question(pergunta, resposta=>{
            rl.close();
            resolve(resposta)
        }))
}

(async function(){

    let v1 = await perguntar("Digite o número da matrícula: ");
    let v2 = parseFloat(await perguntar("1ª nota: "));
    let v3 = parseFloat(await perguntar("2ª nota: "));

    console.log("\nValores digitados: ");
    console.log("Matrícula: ", v1);
    const avg = (v2+v3)/2;
    console.log("Média: ", avg);
    if(avg>7) {
        console.log("Aluno aprovado");
    }else if (avg===7){
        console.log("Aluno em recuperação");
    } else {
        console.log("Aluno reprovado");
    }
})
();
