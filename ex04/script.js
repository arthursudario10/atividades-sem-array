let vetor1 = [];
let vetor2 = [];
let intersecao = [];
let tamanho = 0;
let resultado = "Elementos em comum:\n\n";

for (let i = 0; i < 5; i++) {
    vetor1[i] = Number(prompt(`Digite o ${i + 1}º valor do Vetor 1:`));
}

for (let i = 0; i < 5; i++) {
    vetor2[i] = Number(prompt(`Digite o ${i + 1}º valor do Vetor 2:`));
}

for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
        if (vetor1[i] == vetor2[j]) {

            let repetido = false;

            for (let k = 0; k < tamanho; k++) {
                if (intersecao[k] == vetor1[i]) {
                    repetido = true;
                }
            }

            if (!repetido) {
                intersecao[tamanho] = vetor1[i];
                tamanho++;
            }
        }
    }
}

for (let i = 0; i < tamanho; i++) {
    resultado += intersecao[i] + "\n";
}

alert(resultado);