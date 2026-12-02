let produtos = carregar('produtos', produtosIniciais);
const fornecedores = carregar('fornecedores', fornecedoresIniciais);

const id = Number(parametroUrl('id'));
const produto = produtos.find(function (p) {
    return p.id === id;
});

const formulario = document.getElementById('formulario');
const mensagem = document.getElementById('mensagem');
const campos = ['nome', 'codigo', 'categoria', 'fornecedor', 'quantidade', 'minimo', 'preco', 'localizacao', 'descricao'];

const selectFornecedor = document.getElementById('fornecedor');
fornecedores.forEach(function (f) {
    if (f.status === 'Ativo' || (produto && produto.fornecedor === f.razao)) {
        selectFornecedor.innerHTML += `<option>${f.razao}</option>`;
    }
});

if (produto) {
    campos.forEach(function (campo) {
        document.getElementById(campo).value = produto[campo];
    });
    document.getElementById('caminho').textContent = `Estoque / Editar item / ${produto.nome}`;
    document.getElementById('aba-editar').classList.add('ativa');
} else {
    document.getElementById('aba-criar').classList.add('ativa');
    document.getElementById('excluir').style.display = 'none';
    document.getElementById('historico').style.display = 'none';
    formulario.querySelector('input[type="submit"]').value = 'Cadastrar item';
}

formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const dados = {};
    campos.forEach(function (campo) {
        dados[campo] = document.getElementById(campo).value.trim();
    });
    dados.quantidade = Number(dados.quantidade);
    dados.minimo = Number(dados.minimo);
    dados.preco = Number(dados.preco);

    const codigoRepetido = produtos.some(function (p) {
        return p.codigo.toLowerCase() === dados.codigo.toLowerCase() && p.id !== id;
    });

    if (codigoRepetido) {
        mensagem.textContent = 'Já existe um item com este código.';
        return;
    }

    if (produto) {
        Object.assign(produto, dados);
    } else {
        dados.id = proximoId(produtos);
        produtos.push(dados);
    }

    salvar('produtos', produtos);
    alert('Item salvo com sucesso!');
    window.location.href = 'estoque.html';
});

document.getElementById('excluir').addEventListener('click', function () {
    if (confirm(`Deseja excluir o item "${produto.nome}"?`)) {
        produtos = produtos.filter(function (p) {
            return p.id !== id;
        });
        salvar('produtos', produtos);
        window.location.href = 'estoque.html';
    }
});
