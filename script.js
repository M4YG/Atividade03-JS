// Atividade 1 – Lista de compras
let listaCompras = ["Arroz", "Feijão", "Leite", "Ovos", "Macarrão"];

function verificarItem(item) {
  if (listaCompras.includes(item)) {
    console.log("Item encontrado");
  } else {
    console.log("Item não está na lista");
  }
}

verificarItem("Leite");  // Item encontrado
verificarItem("Café");   // Item não está na lista



// Atividade 2 – Sistema de login simples
let usuarios = ["Levi", "joao", "maria"];

function login(nome) {
  if (usuarios.includes(nome)) {
    console.log(`Bem-vindo, ${nome}!`);
  } else {
    console.log("Usuário não encontrado");
  }
}

login("Levi");   // Bem-vindo, Levi!
login("Pedro");  // Usuário não encontrado



// Atividade 3 – Filtrar jogadores do time
let idades = [16, 18, 20, 22, 15, 30];

function jogadoresMaiores(idadeArray) {
  return idadeArray.filter(idade => idade >= 18);
}

console.log(jogadoresMaiores(idades)); // [18, 20, 22, 30]



// Atividade 4 – Trabalhando com .length
let times = ["Flamengo", "Corinthians", "São Paulo", "Palmeiras", "Santos"];

console.log("Times:", times);
console.log("Quantidade de times:", times.length);

times.push("Vasco", "Grêmio");

console.log("Times atualizados:", times);
console.log("Novo tamanho:", times.length);



// Atividade 5 – Usando includes + filter
let numeros = [1,2,3,4,5,6,7,8,9,10];

console.log("O número 7 está no array?", numeros.includes(7)); // true

let maioresQue5 = numeros.filter(num => num > 5);

console.log("Números maiores que 5:", maioresQue5); // [6,7,8,9,10]
