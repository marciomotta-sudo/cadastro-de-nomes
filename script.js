const nomes = ["Ana", "Bruno", "Carla", "Diego"];

function pegarNome() {
    return document.getElementById("nomeInput").value.trim();
}

function mostrarMensagem(msg) {
    document.getElementById("mensagem").textContent = msg;
}

// 1. Verificar nome
function verificarNome() {
    const nome = pegarNome();

    if (nomes.includes(nome)) {
        mostrarMensagem("Nome encontrado");
    } else {
        mostrarMensagem("Nome não encontrado");
    }
}

// 2. Adicionar nome
function adicionarNome() {
    const nome = pegarNome();

    if (nome === "") {
        mostrarMensagem("Digite um nome válido");
        return;
    }

    nomes.push(nome);
    mostrarMensagem("Nome adicionado com sucesso");
}

// 3. Excluir último nome
function removerUltimo() {
    if (nomes.length === 0) {
        mostrarMensagem("Lista já está vazia");
        return;
    }

    nomes.pop();
    mostrarMensagem("Último nome removido");
}

// 4. Mostrar quantidade
function mostrarQuantidade() {
    mostrarMensagem("Quantidade: " + nomes.length);
}

// 5. Limpar lista
function limparLista() {
    nomes.length = 0;
    mostrarMensagem("Lista apagada com sucesso");
}