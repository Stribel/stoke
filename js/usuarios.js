const usuarios = carregar('usuarios', usuariosIniciais);

const busca = document.getElementById('busca');
const filtroPerfil = document.getElementById('filtro-perfil');
const filtroStatus = document.getElementById('filtro-status');

const tabela = new DataTable('#tabela-usuarios', {
    language: { url: 'https://cdn.datatables.net/plug-ins/2.1.8/i18n/pt-BR.json' },
    layout: { topEnd: null },
    initComplete: function () {
        listar();
    }
});

function listar() {
    const termo = normalizar(busca.value);

    const filtrados = usuarios.filter(function (u) {
        const textoOk = normalizar(u.nome).includes(termo) || normalizar(u.email).includes(termo);
        const perfilOk = !filtroPerfil.value || u.perfil === filtroPerfil.value;
        const statusOk = !filtroStatus.value || u.status === filtroStatus.value;
        return textoOk && perfilOk && statusOk;
    });

    const linhas = filtrados.map(function (u) {
        const textoBotao = u.status === 'Ativo' ? 'Desativar' : 'Reativar';

        return [
            u.nome,
            u.email,
            `<span class="tag">${u.perfil}</span>`,
            u.ultimoAcesso,
            `<span class="tag">${u.status}</span>`,
            `<a href="manuseioUsuario.html?id=${u.id}" class="acao">Editar</a>
             <button type="button" class="acao" onclick="alternarStatus(${u.id})">${textoBotao}</button>`
        ];
    });

    tabela.clear().rows.add(linhas).draw();
}

function alternarStatus(id) {
    const usuario = usuarios.find(function (u) {
        return u.id === id;
    });

    if (usuario.status === 'Ativo') {
        usuario.status = 'Inativo';
    } else {
        usuario.status = 'Ativo';
    }

    salvar('usuarios', usuarios);
    listar();
}

document.getElementById('filtros').addEventListener('submit', function (evento) {
    evento.preventDefault();
});

busca.addEventListener('input', listar);
filtroPerfil.addEventListener('change', listar);
filtroStatus.addEventListener('change', listar);
