let nomes = [];
let idade = [];
let resultado = "Pessoas da sua idade:\n\n";

for(let i = 0;i < 9; i++) {
    nomes[i] = prompt (`Digite o nome da ${i + 1} pessoa: `);
    idade[i] = Number(prompt(`Digite a idade de ${nomes[i]}:`));
}
for(let i = 0;i < 9; i++) {
    if(idade[i] < 18) {
        resultado += " Nome: " + nomes[i] + " - idade " + idade[i] + "\n";
    }
}
alert(resultado);
