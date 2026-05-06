# Laço de Repetição com While
## Exercícios em JavasScript

## 1 Exercício
### Explicação:

O programa inicia solicitando ao usuário que digite um número positivo por meio da função `prompt()`. Em seguida, é utilizada uma estrutura de repetição `while` para verificar se o valor informado é negativo. Caso o usuário digite um número menor que zero, o sistema exibe uma mensagem de erro utilizando `alert()` e solicita novamente que seja inserido um valor válido. Esse processo se repete até que o usuário digite um número positivo. Quando isso acontece, o programa encerra a repetição e exibe uma mensagem final confirmando o número digitado.

## Código 

~~~~
let numero = prompt("Digite um número positivo:");
while (numero <0) {
    alert("Erro! Você digitou um número negativo");
    numero = prompt("Por favor, digite um número POSITIVO:");
}
alert("Parabéns! Você digitou o número: " + numero)
~~~~
## 2 Exercício
### Explicação:
O programa solicita ao usuário que digite notas e utiliza uma estrutura de repetição while para continuar recebendo valores enquanto forem maiores ou iguais a zero. Cada nota válida é somada e contabilizada. Quando um número negativo é digitado, o programa encerra a entrada de dados e verifica se houve notas válidas. Caso haja, calcula e exibe a média; caso contrário, informa que nenhuma nota foi inserida.

## Código

~~~
let somaDasNotas = 0;
let quantidadeDeNotas = 0;

let nota = prompt("Digite uma nota (de 0ba 10) ou um número negativo para parar:");

nota = Number(nota);

while (nota >= 0) {
    somaDasNotas = somaDasNotas + nota;
    quantidadeDeNotas = quantidadeDeNotas + 1;

    nota = prompt("Digite a próxima nota (ou um número negativo para sair):");
    nota = Number(nota);
}

if (quantidadeDeNotas > 0) {
    let media = somaDasNotas / quantidadeDeNotas;
    alert("A média das notas é:" + media);
}else {
    alert("Você não digitou nenhuma nota válida.");
}
~~~~
## 3 Exercício
### Explicação:

O programa solicita ao usuário que informe o valor de produtos e utiliza uma estrutura de repetição while para continuar recebendo valores enquanto forem diferentes de zero. Cada valor digitado é somado ao total da compra. Quando o usuário digita 0, o laço é encerrado e o programa exibe o valor total acumulado das compras.

## Código

~~~
let totalDaCompra = 0;
let valorProduto = prompt("Digite o valor do produto (ou 0 para encerrar):");


valorProduto = Number(valorProduto);

while (valorProduto !== 0) {
    totalDaCompra = totalDaCompra + valorProduto;
    valorProduto = prompt("Digite o próximo valor (ou 0 para ver o total):");
    valorProduto = Number(valorProduto);
}

alert("O valor total da sua compra é: R$ " + totalDaCompra);
~~~
## 4 Exercício
### Explicação:

O programa solicita ao usuário que digite o primeiro nome e verifica, por meio de uma estrutura while, se o campo foi deixado em branco. Caso esteja vazio, uma mensagem de erro é exibida e o sistema solicita o preenchimento novamente. O mesmo processo é realizado para o sobrenome. Quando ambos os campos são preenchidos corretamente, o programa exibe uma mensagem de confirmação com o nome completo do usuário.

## Código
~~~
let nome = prompt("Digite o seu primeiro nome:");

while (nome == "") {
    alert("O nome não pode ficar em branco!");
    nome = prompt("Por favor, digite o seu nome:");
}

let sobrenome = prompt("Digite o seu sobrenome:");

while (sobrenome == "") {
    alert("O sobrenome não pode ficar em branco!");
    sobrenome = prompt("Por favor, digite o seu sobrenome:");
}

alert("Olá, " + nome + " " + sobrenome + "! Cadastro realizado.");
~~~
## 5 Exercício
### Explicação:

O programa inicia com um saldo disponível definido e informa esse valor ao usuário. Em seguida, utiliza uma estrutura de repetição while para permitir saques enquanto houver saldo. A cada interação, o usuário informa o valor que deseja sacar, e o programa verifica se há saldo suficiente. Se houver, o saque é realizado e o saldo é atualizado; caso contrário, é exibida uma mensagem de saldo insuficiente. O processo se repete até que o saldo chegue a zero, momento em que o programa é encerrado.

## Código
~~~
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
~~~