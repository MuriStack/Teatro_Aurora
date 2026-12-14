var assentos = document.querySelectorAll('.assento.disponivel');
var rotuloAssentos = document.querySelector('.rotulo-reserva');
var assentosSelecionadosP = document.getElementById('assentos-selecionados');
var quantidadeAssentosP = document.getElementById('quantidade-assentos');
var valorTotalP = document.getElementById('valor-total');
var limparSelecaoBtn = document.getElementById('limpar-selecao');

var valorUnitario = 15;
var assentosSelecionados = [];

function atualizarResumo() {
    var quantidade = assentosSelecionados.length;
    var total = quantidade * valorUnitario;

    quantidadeAssentosP.textContent = quantidade;
    valorTotalP.textContent = 'R$ ' + total.toFixed(2).replace('.', ',');

    if (quantidade == 1) {
        rotuloAssentos.textContent = 'Assento selecionado';
    } else {
        rotuloAssentos.textContent = 'Assentos selecionados';
    }

    var texto = '';

    for (var i = 0; i < quantidade; i++) {
        if (i > 0) {
            texto = texto + ', ';
        }

        texto = texto + assentosSelecionados[i].dataset.id;
    }

    if (quantidade == 0) {
        texto = 'Nenhum';
    }

    assentosSelecionadosP.textContent = texto;

    limparSelecaoBtn.disabled = quantidade == 0;
}

for (var i = 0; i < assentos.length; i++) {
    assentos[i].addEventListener('click', function() {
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

limparSelecaoBtn.addEventListener('click', function() {
    for (var i = 0; i < assentosSelecionados.length; i++) {
        assentosSelecionados[i].classList.remove('selecionado');
    }

    assentosSelecionados = [];
    atualizarResumo();
});

atualizarResumo();
