let numeros = [];
let posicoesMultiplos = [];
for (let i = 0; i < 15; i++) {
    let num = parseInt(prompt(`Digite o ${i + 1}º número:`), 10);
    numeros.push(num);
    if (num % 10 === 0) {
        posicoesMultiplos.push(i);
    }
}
let mensagem = `Vetor completo: [${numeros.join(", ")}]\n\n`;
if (posicoesMultiplos.length > 0) {
    mensagem += `Valores múltiplos de 10 foram digitados nas posições: ${posicoesMultiplos.join(", ")}`;
} else {
    mensagem += "Nenhum número múltiplo de 10 foi digitado.";
}
alert(mensagem);