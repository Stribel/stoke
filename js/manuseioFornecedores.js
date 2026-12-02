let fornecedores = carregar('fornecedores', fornecedoresIniciais);
const produtos = carregar('produtos', produtosIniciais);

const id = Number(parametroUrl('id'));
const fornecedor = fornecedores.find(function (f) {
    return f.id === id;
});

const formulario = document.getElementById('formulario');
const mensagem = document.getElementById('mensagem');
const campos = ['razao', 'cnpj', 'contato', 'telefone', 'email', 'status', 'cep', 'endereco', 'cidade', 'observacoes'];
const formatoCnpj = /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/;

if (fornecedor) {
    campos.forEach(function (campo) {
        document.getElementById(campo).value = fornecedor[campo] || '';
    });
    document.getElementById('caminho').textContent = `Fornecedores / Editar fornecedor / ${fornecedor.razao}`;
    document.getElementById('aba-editar').classList.add('ativa');
} else {
    document.getElementById('aba-criar').classList.add('ativa');
    document.getElementById('excluir').style.display = 'none';
    formulario.querySelector('input[type="submit"]').value = 'Cadastrar fornecedor';
}

const campoCep = document.getElementById('cep');

campoCep.addEventListener('input', async function () {
    const cep = campoCep.value.replace(/\D/g, '');

    if (cep.length !== 8) {
        return;
    }

    mensagem.textContent = 'Buscando CEP...';

    try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const dados = await resposta.json();

        if (dados.erro) {
            mensagem.textContent = 'CEP não encontrado.';
            return;
        }

        campoCep.value = dados.cep;
        document.getElementById('endereco').value = dados.logradouro;
        document.getElementById('cidade').value = `${dados.localidade} / ${dados.uf}`;
        mensagem.textContent = '';
        document.getElementById('endereco').focus();
    } catch (erro) {
        mensagem.textContent = 'Não foi possível buscar o CEP.';
    }
});

function produtosDoFornecedor(razao) {
    return produtos.filter(function (p) {
        return p.fornecedor === razao;
    });
}

formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const dados = {};
    campos.forEach(function (campo) {
        dados[campo] = document.getElementById(campo).value.trim();
    });

    if (!formatoCnpj.test(dados.cnpj)) {
        mensagem.textContent = 'CNPJ inválido. Use o formato 00.000.000/0000-00.';
        return;
    }

    const cnpjRepetido = fornecedores.some(function (f) {
        return f.cnpj === dados.cnpj && f.id !== id;
    });

    if (cnpjRepetido) {
        mensagem.textContent = 'Já existe um fornecedor com este CNPJ.';
        return;
    }

    if (fornecedor) {
        if (fornecedor.razao !== dados.razao) {
            produtosDoFornecedor(fornecedor.razao).forEach(function (p) {
                p.fornecedor = dados.razao;
            });
            salvar('produtos', produtos);
        }
        Object.assign(fornecedor, dados);
    } else {
        dados.id = proximoId(fornecedores);
        fornecedores.push(dados);
    }

    salvar('fornecedores', fornecedores);
    alert('Fornecedor salvo com sucesso!');
    window.location.href = 'fornecedores.html';
});

document.getElementById('excluir').addEventListener('click', function () {
    if (produtosDoFornecedor(fornecedor.razao).length > 0) {
        alert('Este fornecedor possui produtos no estoque e não pode ser excluído. Você pode deixá-lo como Inativo.');
        return;
    }

    if (confirm(`Deseja excluir o fornecedor "${fornecedor.razao}"?`)) {
        fornecedores = fornecedores.filter(function (f) {
            return f.id !== id;
        });
        salvar('fornecedores', fornecedores);
        window.location.href = 'fornecedores.html';
    }
});
