const formLogin = document.getElementById('form-login');
const campoEmail = document.getElementById('email');
const campoSenha = document.getElementById('senha');
const botaoMostrarSenha = document.getElementById('mostrar-senha');
const mensagem = document.getElementById('mensagem');

botaoMostrarSenha.addEventListener('click', function () {
    if (campoSenha.type === 'password') {
        campoSenha.type = 'text';
        botaoMostrarSenha.classList.add('visivel');
        botaoMostrarSenha.setAttribute('aria-label', 'Ocultar senha');
    } else {
        campoSenha.type = 'password';
        botaoMostrarSenha.classList.remove('visivel');
        botaoMostrarSenha.setAttribute('aria-label', 'Mostrar senha');
    }
});

formLogin.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const email = campoEmail.value.trim().toLowerCase();
    const senha = campoSenha.value;
    const usuarios = carregar('usuarios', usuariosIniciais);

    const usuario = usuarios.find(function (u) {
        return u.email === email && u.senha === senha;
    });

    if (!usuario) {
        mensagem.textContent = 'E-mail ou senha incorretos.';
        return;
    }

    if (usuario.status !== 'Ativo') {
        mensagem.textContent = 'Usuário inativo. Fale com o administrador.';
        return;
    }

    usuario.ultimoAcesso = dataHoraAtual();
    salvar('usuarios', usuarios);

    localStorage.setItem('usuarioLogado', JSON.stringify({ nome: usuario.nome, perfil: usuario.perfil }));
    window.location.href = 'dashboard.html';
});
