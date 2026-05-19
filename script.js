const produtos = [
    { id: 1, nome: "Cubo", preco: 3000 },
    { id: 2, nome: "Console", preco: 200 },
    { id: 3, nome: "Mickey", preco: 1999 },
    { id: 4, nome: "Derrame", preco: 67 }
];

let carrinho = [];

function mostrarProdutos() {
    const lista = document.getElementById("lista-produtos");
    lista.innerHTML = "";

    produtos.forEach(produto => {
        const div = document.createElement("div");
        div.className = "product";
        div.innerHTML = `
            <span>${produto.nome} - R$ ${produto.preco.toFixed(2)}</span>
            <button onclick="adicionarAoCarrinho(${produto.id})">Adicionar</button>
        `;
        lista.appendChild(div);
    });
}

mostrarProdutos();

function adicionarAoCarrinho(id) {
    const produto = produtos.find(prod => prod.id === id);
    const existe = carrinho.find(prod => prod.id === id);

    if (existe) {
        existe.quantidade++;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            quantidade: 1
        });
    }
    renderizarCarrinho();
}

function mudarQuantidade(id, delta) {
    const item = carrinho.find(prod => prod.id === id);
    if (!item) return;

    item.quantidade += delta;

    if (item.quantidade <= 0) {
        removerDoCarrinho(id);
        return;
    }
    renderizarCarrinho();
}

function removerDoCarrinho(id) {
    carrinho = carrinho.filter(prod => prod.id !== id);
    renderizarCarrinho();
}

function limparCarrinho() {
    carrinho = [];
    renderizarCarrinho();

    const textoComprar = document.getElementById("texto-comprar");
    textoComprar.textContent = "";
}

function comprar() {
    if (carrinho.length === 0) {
        document.getElementById("texto-comprar").textContent = "⚠️ Seu carrinho está vazio!";
        return;
    }

    const total = carrinho.reduce((soma, p) => soma + p.preco * p.quantidade, 0);
    document.getElementById("texto-comprar").textContent =
        `✅ Compra realizada com sucesso! Total pago: R$ ${total.toFixed(2)}`;

    carrinho = [];
    renderizarCarrinho();
}

function renderizarCarrinho() {
    const listaCarrinho = document.getElementById("lista-carrinho");
    const totalElemento = document.getElementById("total");
    let somaTotal = 0;

    listaCarrinho.innerHTML = "";

    if (carrinho.length === 0) {
        listaCarrinho.innerHTML = "<p style='color:#999; font-style:italic;'>Carrinho vazio.</p>";
    }

    carrinho.forEach(produto => {
        somaTotal += produto.preco * produto.quantidade;

        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <span>${produto.nome} (x${produto.quantidade}) - R$ ${(produto.preco * produto.quantidade).toFixed(2)}</span>
            <div>
                <button onclick="mudarQuantidade(${produto.id}, 1)">+</button>
                <button onclick="mudarQuantidade(${produto.id}, -1)">-</button>
                <button onclick="removerDoCarrinho(${produto.id})">Remover</button>
            </div>
        `;
        listaCarrinho.appendChild(div);
    });

    totalElemento.textContent = carrinho.length > 0 ? "Total: R$ " + somaTotal.toFixed(2) : "";
}

// Botões do HTML fixos
document.getElementById("limpar").addEventListener("click", limparCarrinho);
document.getElementById("comprar").addEventListener("click", comprar);

// Botões "Mais", "Menos" e "Remover" do HTML original
// (foram mantidos mas agora funcionam sobre o último item do carrinho como exemplo)
document.getElementById("aumentar").addEventListener("click", () => {
    if (carrinho.length > 0) mudarQuantidade(carrinho[carrinho.length - 1].id, 1);
});
document.getElementById("diminuir").addEventListener("click", () => {
    if (carrinho.length > 0) mudarQuantidade(carrinho[carrinho.length - 1].id, -1);
});
document.getElementById("remover").addEventListener("click", () => {
    if (carrinho.length > 0) removerDoCarrinho(carrinho[carrinho.length - 1].id);
});

renderizarCarrinho();