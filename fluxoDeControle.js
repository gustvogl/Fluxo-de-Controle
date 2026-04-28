const menu = 17; // Altere este número para testar cada exercício

switch (menu) {
    case 1: 
        console.log("Executando Ex 1..."); 
        verificarPositivo(); 
        break;
    case 2: 
        console.log("Executando Ex 2..."); 
        parOuImpar(); 
        break;
    case 3: 
        console.log("Executando Ex 3..."); 
        saudarTurno(); 
        break;
    case 4: 
        console.log("Executando Ex 4..."); 
        maiorNumero(); 
        break;
    case 5: 
        console.log("Executando Ex 5..."); 
        ternarioPositivo(); 
        break;
    case 6: 
        console.log("Executando Ex 6..."); 
        menuSwitchInterno(); 
        break;
    case 7: 
        console.log("Executando Ex 7..."); 
        contadorWhile(); 
        break;  
    case 8: 
        console.log("Executando Ex 8..."); 
        regressivaDoWhile(); 
        break;
    case 9: 
        console.log("Executando Ex 9..."); 
        contarAteDez(); 
        break;
    case 10: 
        console.log("Executando Ex 10..."); 
        somarAteDez(); 
        break;
    case 11: 
        console.log("Executando Ex 11..."); 
        imprimirArray(); 
        break;
    case 12: 
        console.log("Executando Ex 12..."); 
        usarForOf(); 
        break;
    case 13: 
        console.log("Executando Ex 13..."); 
        usarForIn(); 
        break;
    case 14: 
        console.log("Executando Ex 14..."); 
        usarBreak(); 
        break;
    case 15: 
        console.log("Executando Ex 15..."); 
        usarContinue(); 
        break;
    case 16: 
        console.log("Executando Ex 16..."); 
        Tabuada(); 
        break;
    case 17: 
        console.log("Executando Ex 17..."); 
        ternario(); 
        break;
    case 18: 
        console.log("Executando Ex 18..."); 
        contarNumeros(); 
        break;
    case 19: 
        console.log("Executando Ex 19..."); 
        verificarPalindromo(); 
        break;
    case 20:
        console.log("Executando Ex 20...");
        menuInterativo();
        break;
    default: console.log("Exercício não encontrado.");
}


// 1. **Verificar se número é positivo**
    
//     Peça um número e use `if` para verificar se ele é positivo.

function verificarPositivo() {
    const numero = -5;
    if(numero >0) {
        console.log("O número é positivo");
    } else {
        console.log("O número não é positivo");
    }   
};


function parOuImpar() {
    const numero= 3;
    if(numero % 2 ===0 ) {
        console.log("O número é par");
    } else {
        console.log("O número é ímpar");
    }
};

function saudarTurno() {
    const turno = "M";
    if(turno=="M") {
    console.log("Bom dia!");
    } else if(turno=="V") {
        console.log("Boa tarde!");
    } else if(turno=="N") {
        console.log("Boa noite!");
    }
};

function maiorNumero() {
    const num1 = 10;
    const num2 = 20;
    if(num1 > num2) {
        console.log("O maior número é: " + num1);
    } else if(num2 > num1) {
        console.log("O maior número é: " + num2);
    } else {
        console.log("Os números são iguais.");
    }
};

function ternarioPositivo() {
    const numero = -3;
    const resultado = numero > 0 ? "Positivo" : "Não é positivo";
    console.log(resultado);
};

function menuSwitchInterno() {
    const opcao = 2;
    switch(opcao) {
        case 1:
            console.log("Opção 1 selecionada");
            break;
        case 2:
            console.log("Opção 2 selecionada");
            break;
        case 3:
            console.log("Opção 3 selecionada");
            break;
        default:
            console.log("Opção inválida");
    }
};

function contadorWhile() {
    let contador = 1;
    while(contador <= 5) {
        console.log(contador);
        contador++;
    }
};

function regressivaDoWhile() {
    let contador = 5;
    do {
        console.log(contador);
        contador--;
    } while(contador > 0);
};

function contarAteDez() {
    for(let i = 1; i <= 10; i++) {
        console.log(i);
    }
};

function somarAteDez() {
    let soma = 0;
    for(let i = 1; i <= 10; i++) {
        soma += i;
    }
    console.log("A soma de 1 a 10 é: " + soma);
};

function imprimirArray() {
    const frutas = ["maçã", "banana", "laranja"];
    for(let i = 0; i < frutas.length; i++) {
        console.log(frutas[i]);
    }   
};

function usarForOf() {
    const frutas = ["maçã", "banana", "laranja"];
    for(let fruta of frutas) {
        console.log(fruta);
    }
};

function usarForIn() {
    const pessoa = {
        nome: "Alice",
        idade: 30,
        cidade: "São Paulo"
    };
    for(let chave in pessoa) {
        console.log(chave + ": " + pessoa[chave]);
    }
};

function usarBreak() {
    for(let i = 1; i <= 10; i++) {
        if(i === 5) {
            break;
        }
        console.log(i);
    }
};

function usarContinue() {
    for(let i = 1; i <= 10; i++) {
        if(i % 2 === 0) {
            continue;
        }
        console.log(i);
    }
};



function classificarNota() {
    const nota = 7.5;
    if(nota < 6) {
        console.log("Reprovado");
    } else if(nota >= 6 && nota < 8) {
        console.log("Recuperação");
    } else {
        console.log("Aprovado");
    }
};

function Tabuada() {
    const numero = 5;
    console.log(`Tabuada de ${numero}:`);
    for(let i = 1; i <= 10; i++) {
        console.log(`${numero} x ${i} = ${numero * i}`);
    }
};



function contarNumeros() {
    const arrayMisto = [1, "texto", true, 3.14, null, 42];
    let contador = 0;
    for(let elemento of arrayMisto) {
        if(typeof elemento === "number") {
            contador++;
        }
    }
    console.log("Número de elementos numéricos: " + contador);
};


function verificarPalindromo() {
    const palavra = "arara";
    const reverso = palavra.split("").reverse().join(""); 
    if(palavra === reverso) {
        console.log(`${palavra} é um palíndromo.`);
    } else {
        console.log(`${palavra} não é um palíndromo.`);
    }
};

function menuInterativo() {
    let opcao = "";
    while(opcao !== "Sair") {
        console.log("Menu:");
        console.log("1. Opção 1");
        console.log("2. Opção 2");
        console.log("3. Sair");
        opcao = "Sair";
        switch(opcao) {
            case "1":
                console.log("Opção 1 selecionada");
                break;
            case "2":
                console.log("Opção 2 selecionada");
                break;
            case "Sair":
                console.log("Encerrando o menu...");
                break;
            default:
                console.log("Opção inválida");
        }
    }
};

