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

    for (var i = 0; i < assentosSelecionados.length; i++) {
        var p = document.createElement('p');
        p.textContent = 'Assento selecionado: ' + assentosSelecionados[i];
        listaAssentosDiv.appendChild(p);
    }
}

for (var i = 0; i < assentos.length; i++) {
    var assento = assentos[i];

    assento.addEventListener('click', function() {
        var assentoId = this.dataset.id;
        var indice;
        var encontrado = false;

        for (var j = 0; j < assentosSelecionados.length; j++) {
            if (assentosSelecionados[j] == assentoId) {

                assentosSelecionados.splice(j, 1);
                assento.classList.remove('selecionado');
                encontrado = true;
                break;
            }
        }

        if (encontrado == false) {
            assentosSelecionados.push(assentoId);
            assento.classList.add('selecionado');
        }

        atualizarResumo();
    });
}

limparSelecaoBtn.addEventListener('click', function() {
    assentosSelecionados = [];

    for (var i = 0; i < assentos.length; i++) {
        assentos[i].classList.remove('selecionado');
    }
    atualizarResumo();
});

atualizarResumo();