let numeros = [];
let soma = 0;
let media;
let resultado = "";

for(let i = 0;i < 8; i++) {
    numeros[i] = Number(prompt(`Digite o ${i + 1} número:`));
    soma += numeros[i];
}

media = soma / 8

resultado = "Média: " + media + "\n\n";
resultado += "Valores acima das médias:\n";

for(let i = 0;i < 8; i++) {
    if(numeros[i] > media) {
        resultado += numeros[i] + "\n";
    }
}
alert(resultado);