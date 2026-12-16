
let equipe = JSON.parse(localStorage.getItem("equipeAmanda")) || [];

const formulario = document.getElementById("form-jogador");
const listaJogadores = document.getElementById("lista-jogadores");
const media = document.getElementById("media");
const campoBusca = document.getElementById("busca");
const botaoBuscar = document.getElementById("btn-buscar");
const resultadoBusca = document.getElementById("resultado-busca");

// Salvar equipe no navegador
function salvarEquipe() {
    localStorage.setItem("equipeAmanda", JSON.stringify(equipe));
}

// Cadastrar jogador
function cadastrarJogador(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const funcao = document.getElementById("funcao").value;
    const valorPontuacao = document.getElementById("pontuacao").value;
    const pontuacao = Number(valorPontuacao);

    if (!nome || !funcao || valorPontuacao === "") {
        alert("Preencha todos os campos!");
        return;
    }

    if (!Number.isFinite(pontuacao) || pontuacao < 0) {
        alert("Digite uma pontuação válida!");
        return;
    }

    // Verificar se o jogador já está cadastrado
    const jogadorExistente = equipe.find((jogador) => {
        return jogador.nome.toLowerCase() === nome.toLowerCase();
    });

    if (jogadorExistente) {
        alert("Jogador já cadastrado!");
        return;
    }

    equipe.push({
        nome: nome,
        funcao: funcao,
        pontuacao: pontuacao
    });

    salvarEquipe();
    formulario.reset();
    exibirJogadores();
    calcularMedia();
}

// Exibir jogadores cadastrados
function exibirJogadores() {
    listaJogadores.innerHTML = "";

    if (equipe.length === 0) {
        listaJogadores.innerHTML = "<p>Nenhum jogador cadastrado ainda.</p>";
        return;
    }

    equipe.forEach((jogador, indice) => {
        const card = document.createElement("div");
        card.classList.add("jogador");

        const nome = document.createElement("h3");
        nome.textContent = jogador.nome;

        const funcao = document.createElement("p");
        funcao.textContent = "Função: " + jogador.funcao;

        const pontuacao = document.createElement("p");
        pontuacao.textContent = "Pontuação: " + jogador.pontuacao;

        const botaoEditar = document.createElement("button");
        botaoEditar.textContent = "Editar pontuação";
        botaoEditar.type = "button";
        botaoEditar.classList.add("btn-editar");

        botaoEditar.addEventListener("click", () => {
            editarPontuacao(indice);
        });

        card.appendChild(nome);
        card.appendChild(funcao);
        card.appendChild(pontuacao);
        card.appendChild(botaoEditar);

        listaJogadores.appendChild(card);
    });
}

// Editar somente a pontuação
function editarPontuacao(indice) {
    const novaPontuacao = prompt(
        "Digite a nova pontuação de " + equipe[indice].nome + ":",
        equipe[indice].pontuacao
    );

    // Cancelar edição
    if (novaPontuacao === null) {
        return;
    }

    if (novaPontuacao.trim() === "") {
        alert("Digite uma pontuação!");
        return;
    }

    const valor = Number(novaPontuacao);

    if (!Number.isFinite(valor) || valor < 0) {
        alert("Digite uma pontuação válida!");
        return;
    }

    equipe[indice].pontuacao = valor;

    salvarEquipe();
    exibirJogadores();
    calcularMedia();
}

// Calcular média
function calcularMedia() {
    if (equipe.length === 0) {
        media.textContent = "0";
        return;
    }

    const soma = equipe.reduce((total, jogador) => {
        return total + jogador.pontuacao;
    }, 0);

    media.textContent = (soma / equipe.length).toFixed(2);
}

// Buscar jogador
function buscarJogador(nomeDesejado) {
    const nomeBusca = nomeDesejado.trim().toLowerCase();

    resultadoBusca.innerHTML = "";

    if (!nomeBusca) {
        resultadoBusca.textContent = "Digite um nome para pesquisar.";
        return;
    }

    const jogadorEncontrado = equipe.find((jogador) => {
        return jogador.nome.toLowerCase() === nomeBusca;
    });

    if (jogadorEncontrado) {
        const card = document.createElement("div");
        card.classList.add("jogador");

        const nome = document.createElement("h3");
        nome.textContent = jogadorEncontrado.nome;

        const funcao = document.createElement("p");
        funcao.textContent = "Função: " + jogadorEncontrado.funcao;

        const pontuacao = document.createElement("p");
        pontuacao.textContent = "Pontuação: " + jogadorEncontrado.pontuacao;

        card.appendChild(nome);
        card.appendChild(funcao);
        card.appendChild(pontuacao);

        resultadoBusca.appendChild(card);
    } else {
        resultadoBusca.textContent = "Jogador não encontrado.";
    }
}

// Eventos
formulario.addEventListener("submit", cadastrarJogador);

botaoBuscar.addEventListener("click", () => {
    buscarJogador(campoBusca.value);
});

// Carregar equipe ao abrir a página
exibirJogadores();
calcularMedia();
