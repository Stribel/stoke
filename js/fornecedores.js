let fornecedores = carregar('fornecedores', fornecedoresIniciais);
const produtos = carregar('produtos', produtosIniciais);

const busca = document.getElementById('busca');
const filtroStatus = document.getElementById('filtro-status');
const filtroCidade = document.getElementById('filtro-cidade');

const tabela = new DataTable('#tabela-fornecedores', {
    language: { url: 'https://cdn.datatables.net/plug-ins/2.1.8/i18n/pt-BR.json' },
    layout: { topEnd: null },
    initComplete: function () {
        listar();
    }
});

const cidades = [];
fornecedores.forEach(function (f) {
    if (!cidades.includes(f.cidade)) {
        cidades.push(f.cidade);
        filtroCidade.innerHTML += `<option>${f.cidade}</option>`;
    }
});

function listar() {
    const termo = normalizar(busca.value);

    const filtrados = fornecedores.filter(function (f) {
        const textoOk = normalizar(f.razao).includes(termo) || f.cnpj.includes(busca.value.trim());
        const statusOk = !filtroStatus.value || f.status === filtroStatus.value;
        const cidadeOk = !filtroCidade.value || f.cidade === filtroCidade.value;
        return textoOk && statusOk && cidadeOk;
    });

    const linhas = filtrados.map(function (f) {
        return [
            f.razao,
            f.cnpj,
            f.contato,
            f.telefone,
            f.email,
            `<span class="tag">${f.status}</span>`,
            `<a href="manuseioFornecedores.html?id=${f.id}" class="acao">Editar</a>
             <button type="button" class="acao" onclick="excluir(${f.id})">Excluir</button>`
        ];
    });

    tabela.clear().rows.add(linhas).draw();
}

function excluir(id) {
    const fornecedor = fornecedores.find(function (f) {
        return f.id === id;
    });

    const temProdutos = produtos.some(function (p) {
        return p.fornecedor === fornecedor.razao;
    });

    if (temProdutos) {
        alert('Este fornecedor possui produtos no estoque e não pode ser excluído. Você pode deixá-lo como Inativo.');
        return;
    }

    if (confirm(`Deseja excluir o fornecedor "${fornecedor.razao}"?`)) {
        fornecedores = fornecedores.filter(function (f) {
            return f.id !== id;
        });
        salvar('fornecedores', fornecedores);
        listar();
    }
}

document.getElementById('filtros').addEventListener('submit', function (evento) {
    evento.preventDefault();
});

busca.addEventListener('input', listar);
filtroStatus.addEventListener('change', listar);
filtroCidade.addEventListener('change', listar);
