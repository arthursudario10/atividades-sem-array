let nomes = [];

for(let i = 0;i < 7; i++) {
    nomes[i] = prompt(`Digite o ${i + 1}º nome:`);
}
let resultado = "Nomes na ordem inversa:\n";

for(let i = 6; i >= 0; i--) {
    resultado += nomes[i] + "\n";
}
alert(resultado);
