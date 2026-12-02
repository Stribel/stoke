function montarLayout() {
    const visitante = document.body.dataset.layout === 'visitante';
    const paginaAtual = document.body.dataset.pagina;
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));

    if (!visitante && !usuarioLogado) {
        window.location.href = 'login.html';
        return;
    }

    const header = document.createElement('header');
    header.className = 'topo';
    header.innerHTML = `
        <img class="logo" src="images/WhatsApp%20Image%202026-11-30%20at%2020.36.33.jpeg" alt="Logo Stoke">
        <h2>Stoke</h2>
        <div class="header-actions">
            <button id="theme-toggle" class="theme-toggle" aria-label="Alternar modo claro/escuro">
                <svg class="icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
                <svg class="icon-sun" width="16" height="16" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="4"/>
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
                </svg>
            </button>
            ${visitante ? '<a href="contato.html">Ajuda</a>' : `<p>${usuarioLogado.nome} · ${usuarioLogado.perfil}</p>`}
        </div>
    `;
    document.body.prepend(header);

    if (!visitante) {
        const paginas = [
            { id: 'dashboard', link: 'dashboard.html', nome: 'Dashboard' },
            { id: 'estoque', link: 'estoque.html', nome: 'Estoque' },
            { id: 'relatorio', link: 'relatorio.html', nome: 'Relatórios' },
            { id: 'fornecedores', link: 'fornecedores.html', nome: 'Fornecedores' },
            { id: 'usuarios', link: 'usuarios.html', nome: 'Usuários' }
        ];

        let links = '';
        paginas.forEach(function (pagina) {
            const classe = pagina.id === paginaAtual ? 'class="ativo"' : '';
            links += `<a href="${pagina.link}" ${classe}>${pagina.nome}</a>`;
        });

        const menu = document.createElement('nav');
        menu.className = 'menu';
        menu.innerHTML = `
            <div>
                <h2>Menu</h2>
                ${links}
            </div>
            <a href="login.html" id="sair">Sair</a>
        `;
        document.querySelector('.layout').prepend(menu);

        document.getElementById('sair').addEventListener('click', function () {
            localStorage.removeItem('usuarioLogado');
        });
    }

    const footer = document.createElement('footer');
    footer.innerHTML = `
        <p>© 2026 Stoke MVP</p>
        <div>
            <a href="#">Termos de uso</a> ·
            <a href="#">Privacidade</a> ·
            <a href="contato.html">Contato</a>
        </div>
    `;
    document.body.append(footer);
}

montarLayout();
