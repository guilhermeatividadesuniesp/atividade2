let numeroDeAulas = Number(prompt("Número de aulas: "));
let numeroDeFaltas = Number(prompt("Número de faltas: "));
let p1 = Number(prompt("Primeira nota: "));
let p2 = Number(prompt("Segunda nota: "));

let percentualDeFaltas = (numeroDeFaltas / numeroDeAulas) * 100;
let media = (p1 + p2) / 2;

let recuperacao = 0;

let situacao = "";

if (percentualDeFaltas > 25) {
    situacao = "reprovado, boy";

} else {
    if (media < 5) {
        situacao = "reprovado, boy";

    } else if (media < 7) {
        recuperacao = Number(prompt("Nota recuperação: "));

        let mediaFinal = media + recuperacao / 2;

        if (mediaFinal < 5) {
            situacao = "reprovado, boy";
        } else {
            situacao = "aprovado, boy";
        };

    } else {
        situacao = "aprovado, boy";
    };
};

console.log(`Número de aulas: ${numeroDeAulas}`);
console.log(`Númer de faltas: ${numeroDeFaltas}`);
console.log(`Percentual de presença: ${100 - percentualDeFaltas}%`);

console.log(`Primeira nota: ${p1}`);
console.log(`Segunda nota: ${p2}`);
console.log(`Recuperação: ${recuperacao}`);
console.log(`O aluno está... ${situacao}`);