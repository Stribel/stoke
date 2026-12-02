const usuarios = carregar('usuarios', usuariosIniciais);

const id = Number(parametroUrl('id'));
const usuario = usuarios.find(function (u) {
    return u.id === id;
});

const formulario = document.getElementById('formulario');
const mensagem = document.getElementById('mensagem');
const campos = ['nome', 'email', 'cargo', 'telefone', 'perfil', 'status', 'observacoes'];

if (usuario) {
    campos.forEach(function (campo) {
        document.getElementById(campo).value = usuario[campo];
    });
    document.getElementById('caminho').textContent = `Usuários / Editar funcionário / ${usuario.nome}`;
    document.getElementById('aba-editar').classList.add('ativa');
    document.getElementById('senha').placeholder = 'Deixe em branco para manter a atual';

    if (usuario.status === 'Inativo') {
        document.getElementById('desativar').style.display = 'none';
    }
} else {
    document.getElementById('aba-criar').classList.add('ativa');
    document.getElementById('desativar').style.display = 'none';
    formulario.querySelector('input[type="submit"]').value = 'Cadastrar funcionário';
}

formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const dados = {};
    campos.forEach(function (campo) {
        dados[campo] = document.getElementById(campo).value.trim();
    });
    dados.email = dados.email.toLowerCase();

    const senha = document.getElementById('senha').value;
    const confirmar = document.getElementById('confirmar-senha').value;

    const emailRepetido = usuarios.some(function (u) {
        return u.email === dados.email && u.id !== id;
    });

    if (emailRepetido) {
        mensagem.textContent = 'Já existe um usuário com este e-mail.';
        return;
    }

    if (!usuario && senha === '') {
        mensagem.textContent = 'Informe uma senha para o novo funcionário.';
        return;
    }

    if (senha !== '' && senha.length < 6) {
        mensagem.textContent = 'A senha precisa ter pelo menos 6 caracteres.';
        return;
    }

    if (senha !== confirmar) {
        mensagem.textContent = 'As senhas não conferem.';
        return;
    }

    if (senha !== '') {
        dados.senha = senha;
    }

    if (usuario) {
        Object.assign(usuario, dados);
    } else {
        dados.id = proximoId(usuarios);
        dados.ultimoAcesso = 'Nunca';
        usuarios.push(dados);
    }

    salvar('usuarios', usuarios);
    alert('Funcionário salvo com sucesso!');
    window.location.href = 'usuarios.html';
});

document.getElementById('desativar').addEventListener('click', function () {
    if (confirm(`Deseja desativar "${usuario.nome}"?`)) {
        usuario.status = 'Inativo';
        salvar('usuarios', usuarios);
        window.location.href = 'usuarios.html';
    }
});
