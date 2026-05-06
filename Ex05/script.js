let saldoDisponivel = 500;

alert("Bem-vindo ao Banco! Seu saldo atual é: R$ " + saldoDisponivel);

while (saldoDisponivel > 0) {
    let valorSaque = prompt("Quanto deseja sacar? (Saldo atual: R$ " + saldoDisponivel + ")");
    valorSaque = Number(valorSaque);

    if (valorSaque <= saldoDisponivel) {

        saldoDisponivel = saldoDisponivel - valorSaque;
        alert("Saque realizado com sucesso!");
    } else {

        alert("Saldo insuficiente! Você tentou sacar R$ " + valorSaque + ", mas só tem R$ " + saldoDisponivel);
    }
}
alert("Seu saldo acabou. Encerrando o programa.");
