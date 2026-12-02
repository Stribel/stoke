let produtos = carregar('produtos', produtosIniciais);
const fornecedores = carregar('fornecedores', fornecedoresIniciais);

const busca = document.getElementById('busca');
const filtroCategoria = document.getElementById('filtro-categoria');
const filtroStatus = document.getElementById('filtro-status');
const filtroFornecedor = document.getElementById('filtro-fornecedor');

const tabela = new DataTable('#tabela-estoque', {
    language: { url: 'https://cdn.datatables.net/plug-ins/2.1.8/i18n/pt-BR.json' },
    layout: { topEnd: null },
    initComplete: function () {
        listar();
    }
});

fornecedores.forEach(function (f) {
    filtroFornecedor.innerHTML += `<option>${f.razao}</option>`;
});

if (parametroUrl('status')) {
    filtroStatus.value = parametroUrl('status');
}

function listar() {
    const termo = normalizar(busca.value);

    const filtrados = produtos.filter(function (p) {
        const textoOk = normalizar(p.nome).includes(termo) || normalizar(p.codigo).includes(termo);
        const categoriaOk = !filtroCategoria.value || p.categoria === filtroCategoria.value;
        const statusOk = !filtroStatus.value || statusProduto(p) === filtroStatus.value;
        const fornecedorOk = !filtroFornecedor.value || p.fornecedor === filtroFornecedor.value;
        return textoOk && categoriaOk && statusOk && fornecedorOk;
    });

    const linhas = filtrados.map(function (p) {
        return [
            p.codigo,
            p.nome,
            p.categoria,
            p.quantidade.toLocaleString('pt-BR'),
            p.minimo.toLocaleString('pt-BR'),
            p.fornecedor,
            `<span class="tag">${statusProduto(p)}</span>`,
            `<a href="manuseioEstoque.html?id=${p.id}" class="acao">Editar</a>
             <button type="button" class="acao" onclick="excluir(${p.id})">Excluir</button>`
        ];
    });

    tabela.clear().rows.add(linhas).draw();
}

function excluir(id) {
    const produto = produtos.find(function (p) {
        return p.id === id;
    });

    if (confirm(`Deseja excluir o item "${produto.nome}"?`)) {
        produtos = produtos.filter(function (p) {
            return p.id !== id;
        });
        salvar('produtos', produtos);
        listar();
    }
}

document.getElementById('filtros').addEventListener('submit', function (evento) {
    evento.preventDefault();
});

busca.addEventListener('input', listar);
filtroCategoria.addEventListener('change', listar);
filtroStatus.addEventListener('change', listar);
filtroFornecedor.addEventListener('change', listar);
