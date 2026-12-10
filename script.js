var assentos = document.querySelectorAll('.assento.disponivel');
var listaAssentosDiv = document.getElementById('lista-assentos');
var quantidadeAssentosSpan = document.getElementById('quantidade-assentos');
var limparSelecaoBtn = document.getElementById('limpar-selecao');

var assentosSelecionados = [];

function atualizarResumo() {
    quantidadeAssentosSpan.textContent = assentosSelecionados.length;

    if (assentosSelecionados.length == 0) {
        listaAssentosDiv.textContent = 'Nenhum assento selecionado.';
    } else {
        listaAssentosDiv.textContent = assentosSelecionados.join(', ');
    }
}

for (var i = 0; i < assentos.length; i++) {
    var assento = assentos[i];

    assento.addEventListener('click', function() {
        var assentoId = this.dataset.id;
        var indice = assentosSelecionados.indexOf(assentoId);

        if (indice != -1) {
            assentosSelecionados.splice(indice, 1);
            this.classList.remove('selecionado');
            this.textContent = this.dataset.numero;
        } else {
            this.dataset.numero = this.textContent;
            assentosSelecionados.push(assentoId);
            this.classList.add('selecionado');
            this.textContent = 'X';
        }

        atualizarResumo();
    });
}

limparSelecaoBtn.addEventListener('click', function() {
    assentosSelecionados = [];

    for (var i = 0; i < assentos.length; i++) {
        assentos[i].classList.remove('selecionado');
        if (assentos[i].dataset.numero) {
            assentos[i].textContent = assentos[i].dataset.numero;
        }
    }

    atualizarResumo();
});

atualizarResumo();