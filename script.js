var assentos = document.querySelectorAll('.assento');
var assentosSelecionadosP = document.getElementById('assentos-selecionados');
var quantidadeAssentosP = document.getElementById('quantidade-assentos');
var valorTotalP = document.getElementById('valor-total');
var confirmarReservaBtn = document.getElementById('confirmar-reserva');
var limparSelecaoBtn = document.getElementById('limpar-selecao');
var mensagensDiv = document.getElementById('mensagens');

var valorUnitario = 15;
var assentosSelecionados = [];
var plateia = '';
var mezanino = '';
var camarote = '';

function mostrarMensagem(mensagem) {
    mensagensDiv.textContent = mensagem;
}

function adicionarNaLista(lista, id) {
    if (lista == '') {
        return id;
    }

    return lista + ', ' + id;
}

function atualizarResumo() {
    var quantidade = assentosSelecionados.length;
    var total = quantidade * valorUnitario;

    quantidadeAssentosP.textContent = quantidade;
    valorTotalP.textContent = 'R$ ' + total.toFixed(2).replace('.', ',');

    plateia = '';
    mezanino = '';
    camarote = '';

    for (var i = 0; i < quantidade; i++) {
        var id = assentosSelecionados[i].dataset.id;
        var setor = assentosSelecionados[i].closest('section');

        if (setor.classList.contains('setor-plateia')) {
            plateia = adicionarNaLista(plateia, id);
        } else if (setor.classList.contains('setor-mezanino')) {
            mezanino = adicionarNaLista(mezanino, id);
        } else {
            camarote = adicionarNaLista(camarote, id);
        }
    }

    var texto = '';

    if (plateia != '') {
        texto = adicionarNaLista(texto, 'Plateia: ' + plateia);
    }

    if (mezanino != '') {
        texto = adicionarNaLista(texto, 'Mezanino: ' + mezanino);
    }

    if (camarote != '') {
        texto = adicionarNaLista(texto, 'Camarote: ' + camarote);
    }

    if (quantidade == 0) {
        texto = 'Nenhum';
    }

    assentosSelecionadosP.textContent = texto;
}

for (var i = 0; i < assentos.length; i++) {
    assentos[i].addEventListener('click', function() {
        if (this.classList.contains('ocupado')) {
            mostrarMensagem('O assento ' + this.dataset.id + ' está ocupado.');
            return;
        }

        mostrarMensagem('');

        var indice = assentosSelecionados.indexOf(this);

        if (indice !== -1) {
            assentosSelecionados.splice(indice, 1);
            this.classList.remove('selecionado');
        } else {
            assentosSelecionados.push(this);
            this.classList.add('selecionado');
        }

        atualizarResumo();
    });
}

confirmarReservaBtn.addEventListener('click', function() {
    if (assentosSelecionados.length == 0) {
        mostrarMensagem('Nenhum assento selecionado.');
        return;
    }

    var mensagem = 'RESERVA CONFIRMADA!';

    if (plateia != '') {
        mensagem = mensagem + '<br>Assentos da plateia: ' + plateia;
    }

    if (mezanino != '') {
        mensagem = mensagem + '<br>Assentos do mezanino: ' + mezanino;
    }

    if (camarote != '') {
        mensagem = mensagem + '<br>Assentos dos camarotes: ' + camarote;
    }

    mensagensDiv.innerHTML = mensagem;

    for (var i = 0; i < assentosSelecionados.length; i++) {
        assentosSelecionados[i].classList.remove('selecionado', 'disponivel');
        assentosSelecionados[i].classList.add('ocupado');
    }

    assentosSelecionados = [];
    atualizarResumo();
});

limparSelecaoBtn.addEventListener('click', function() {
    if (assentosSelecionados.length == 0) {
        mostrarMensagem('Nenhum assento selecionado.');
        return;
    }

    mostrarMensagem('');

    for (var i = 0; i < assentosSelecionados.length; i++) {
        assentosSelecionados[i].classList.remove('selecionado');
    }

    assentosSelecionados = [];
    atualizarResumo();
});

limparSelecaoBtn.disabled = false;
atualizarResumo();
