const form = document.getElementById('form-contato');
const contatos = [];
let linhas = '';

form.addEventListener('submit', function(e){
    e.preventDefault();
    adicionaLinha();
    atualizaTabela();
});

function adicionaLinha(){
    const inputNome = document.getElementById('nome-contato');
    const inputTelefone = document.getElementById('telefone-contato');

    // Evita contatos duplicados pelo nome
    if(contatos.some(contato => contato.nome === inputNome.value)){
        alert(`O contato ${inputNome.value} já está na lista!`);
    } else {
        contatos.push({
            nome: inputNome.value,
            telefone: inputTelefone.value
        });

        let linha = '<tr>';
        linha += `<td>${inputNome.value}</td>`;
        linha += `<td>${inputTelefone.value}</td>`;
        linha += '</tr>';

        linhas += linha;
    }

    // Limpa os campos
    inputNome.value = '';
    inputTelefone.value = '';
}

function atualizaTabela(){
    const corpoTabela = document.querySelector('tbody');
    corpoTabela.innerHTML = linhas;
}
