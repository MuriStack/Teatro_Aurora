var assentos = document.querySelectorAll('.assento.disponivel');
var listaAssentosDiv = document.getElementById('lista-assentos');
var quantidadeAssentosSpan = document.getElementById('quantidade-assentos');
var limparSelecaoBtn = document.getElementById('limpar-selecao');

var assentosSelecionados = [];

function atualizarResumo() {
    quantidadeAssentosSpan.textContent = assentosSelecionados.length;
    listaAssentosDiv.innerHTML = '';

    if (assentosSelecionados.length == 0) {
        listaAssentosDiv.innerHTML = '<p>Nenhum assento selecionado.</p>';
        return;
    }

    var texto = 'Assentos selecionados: ';

    if (assentosSelecionados.length == 1) {
        texto = 'Assento selecionado: ';
    }

    for (var i = 0; i < assentosSelecionados.length; i++) {
        if (i > 0) {
            texto = texto + ', ';
        }

        texto = texto + assentosSelecionados[i].dataset.id;
    }

    var p = document.createElement('p');
    p.textContent = texto;
    listaAssentosDiv.appendChild(p);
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
