const produtos = [
    {id: 1,nome: "Arroz", preco: 50.00, categoria:"comida"},
    {id: 2,nome: "Feijão", preco: 20.00, categoria:"comida"},
    {id: 3,nome: "Coca-Cola", preco: 8.00, categoria:"bebida"},
    {id: 4,nome: "Farofa", preco: 15.00, categoria:"comida"},
    {id: 5,nome: "Salgado", preco: 4.00, categoria:"comida"},
    {id: 6,nome: "Doces", preco: 5.00, categoria:"sobremesa"},
]

const lista = document.getElementById("lista-produtos");

for(const produto of produtos){
    const item = document.createElement("li");
    item.textContent = `${produto.nome} custa R$ ${produto.preco}`;
    lista.appendChild(item);
}
console.log("Rodou tudo 100%")