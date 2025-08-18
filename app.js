// Passo 1: Criar array para armazenar nomes
let amigo = [];
let historico = [];

// Passo 2 e 3: Criar função para adicionar amigo e validar entrada
function adicionarAmigo() {
    let nome = document.getElementById('amigo').value.trim();
    if (validarEntrada(nome)) {
        amigo.push(nome);
        document.getElementById('amigo').value = ''; // limpa o campo
        atualizarLista();
    }
}

function validarEntrada(nome) {
    if (nome === '') {
        alert('Por favor, insira um nome válido.');
        return false;
    }
    if (amigo.includes(nome)) {
        alert('Este nome já foi adicionado.');
        return false;
    }
    if (nome.length > 20) {
        alert('O nome não pode ter mais de 20 caracteres.');
        return false;
    }
    return true;
}

// Passo 4: Criar função para exibir lista com botão de remover
function atualizarLista() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = ''; // limpa a lista atual
    for (let i = 0; i < amigo.length; i++) {
        let item = document.createElement('li');
        item.textContent = amigo[i];

        let btnRemover = document.createElement('button');
        btnRemover.textContent = '❌';
        btnRemover.style.marginLeft = '10px';
        btnRemover.onclick = () => {
            amigo.splice(i, 1);
            atualizarLista();
        };

        item.appendChild(btnRemover);
        lista.appendChild(item);
    }
}

// Passo 5: Criar função para sortear amigo (com histórico)
function sortearAmigo() {
    if (amigo.length < 2) {
        alert('Adicione pelo menos dois amigos para sortear.');
        return;
    }
    let indiceSorteado = Math.floor(Math.random() * amigo.length);
    let amigoSorteado = amigo[indiceSorteado];

    historico.push(amigoSorteado);

    document.getElementById('resultado').innerHTML =
        `<li>O amigo secreto sorteado é: <strong>${amigoSorteado}</strong></li>` +
        `<p>Histórico: ${historico.join(', ')}</p>`;
}

// Passo 6: Criar função para reiniciar o sorteio
function reiniciarSorteio() {
    amigo = []; // limpa o array de nomes
    historico = []; // limpa o histórico
    atualizarLista();
    document.getElementById('resultado').innerHTML = '';
}

// Atalho: adicionar com Enter
document.getElementById('amigo').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        adicionarAmigo();
    }
});
