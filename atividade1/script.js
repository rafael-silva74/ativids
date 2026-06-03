let idades = [];
let posicoes = [];
for (let i = 0; i < 7; i++) {
    let idadesDigitada = parseInt(prompt(`Digite a idade da ${i + 1}ª pessoa:`), 10);
    idades.push(idadesDigitada);
    if (idadesDigitada > 25) {
        posicoes.push(i);
    }
}
let mensagem = `Idades digitadas: [${idades.join(", ")}]\n\n`;
if (posicoes.length > 0) {
    mensagem += `As pessoas com mais de 25 anos estão nas posições: ${posicoes.join(", ")}`;
} else {
    mensagem += "Nenhuma pessoa com mais de 25 anos foi cadastrada.";
}
alert(mensagem);