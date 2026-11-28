
const nome = document.querySelector("#nome");
const nascimento = document.querySelector("#nascimento");
const vinculo = document.querySelector("#vinculo");
const turma = document.querySelector("#turma");
const cep = document.querySelector("#cep");
const logradouro = document.querySelector("#logradouro");
const numero = document.querySelector("#numero");
const complemento = document.querySelector("#complemento");
const bairro = document.querySelector("#bairro");
const cidade = document.querySelector("#cidade");
const uf = document.querySelector("#uf");

const formulario = document.querySelector("#formCadastro");
const tabela = document.querySelector("#listaCadastros");
const botao = document.querySelector("#btnCadastrar");
const mensagemCep = document.querySelector("#mensagemCep");

let cadastros = JSON.parse(localStorage.getItem("cadastros")) || [];

let editando = false;
let posicaoEdicao = 0;


// BUSCAR CEP

cep.addEventListener("blur", buscarCep);

async function buscarCep() {
    let valor = cep.value.replace(/\D/g, "");

    if (valor.length != 8) {
        mensagemCep.textContent = "CEP inválido!";
        return;
    }

    try {
        let resposta = await fetch("https://viacep.com.br/ws/" + valor + "/json/");
        let dados = await resposta.json();

        if (dados.erro) {
            mensagemCep.textContent = "CEP não encontrado!";
        } else {
            logradouro.value = dados.logradouro;
            bairro.value = dados.bairro;
            cidade.value = dados.localidade;
            uf.value = dados.uf;

            mensagemCep.textContent = "Endereço encontrado!";
        }

    } catch (erro) {
        mensagemCep.textContent = "Erro ao buscar CEP!";
    }
}


// MOSTRAR CADASTROS

function mostrarCadastros() {
    tabela.innerHTML = "";

    cadastros.forEach(function(cadastro, i) {
        let linha = tabela.insertRow();

        linha.insertCell().textContent = cadastro.nome;
        linha.insertCell().textContent = cadastro.nascimento;
        linha.insertCell().textContent = cadastro.vinculo;
        linha.insertCell().textContent = cadastro.turma;
        linha.insertCell().textContent = cadastro.cep;
        linha.insertCell().textContent = cadastro.logradouro;
        linha.insertCell().textContent = cadastro.numero;
        linha.insertCell().textContent = cadastro.complemento;
        linha.insertCell().textContent = cadastro.bairro;
        linha.insertCell().textContent = cadastro.cidade;
        linha.insertCell().textContent = cadastro.uf;

        let acoes = linha.insertCell();

        let editar = document.createElement("button");
        editar.textContent = "Editar";
        editar.onclick = function() {
            editarCadastro(i);
        };

        let excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.onclick = function() {
            excluirCadastro(i);
        };

        acoes.appendChild(editar);
        acoes.appendChild(excluir);
    });
}


// CADASTRAR

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    if (nome.value == "" || nascimento.value == "" ||
        vinculo.value == "" || turma.value == "" ||
        cep.value == "" || logradouro.value == "" ||
        numero.value == "" || bairro.value == "" ||
        cidade.value == "" || uf.value == "") {

        alert("Preencha os campos obrigatórios!");
        return;
    }

    let cadastro = {
        nome: nome.value,
        nascimento: nascimento.value,
        vinculo: vinculo.value,
        turma: turma.value,
        cep: cep.value,
        logradouro: logradouro.value,
        numero: numero.value,
        complemento: complemento.value,
        bairro: bairro.value,
        cidade: cidade.value,
        uf: uf.value
    };

    if (editando == false) {
        cadastros.push(cadastro);
    } else {
        cadastros[posicaoEdicao] = cadastro;
        editando = false;
        botao.textContent = "Cadastrar";
    }

    localStorage.setItem("cadastros", JSON.stringify(cadastros));

    mostrarCadastros();
    formulario.reset();
    mensagemCep.textContent = "";
});


// EDITAR

function editarCadastro(i) {
    let cadastro = cadastros[i];

    nome.value = cadastro.nome;
    nascimento.value = cadastro.nascimento;
    vinculo.value = cadastro.vinculo;
    turma.value = cadastro.turma;
    cep.value = cadastro.cep;
    logradouro.value = cadastro.logradouro;
    numero.value = cadastro.numero;
    complemento.value = cadastro.complemento;
    bairro.value = cadastro.bairro;
    cidade.value = cadastro.cidade;
    uf.value = cadastro.uf;

    editando = true;
    posicaoEdicao = i;

    botao.textContent = "Salvar alterações";
}


// EXCLUIR

function excluirCadastro(i) {
    if (confirm("Deseja realmente excluir?")) {
        cadastros.splice(i, 1);

        localStorage.setItem("cadastros", JSON.stringify(cadastros));

        editando = false;
        formulario.reset();
        botao.textContent = "Cadastrar";

        mostrarCadastros();
    }
}


// INICIAR

mostrarCadastros();