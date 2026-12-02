const produtos = carregar('produtos', produtosIniciais);
const fornecedores = carregar('fornecedores', fornecedoresIniciais);

google.charts.load('current', { packages: ['corechart'] });
google.charts.setOnLoadCallback(desenharGrafico);

function desenharGrafico() {
    const escuro = document.body.classList.contains('dark');
    const corTexto = escuro ? '#eeeeee' : '#333333';

    const porCategoria = {};
    produtos.forEach(function (p) {
        porCategoria[p.categoria] = (porCategoria[p.categoria] || 0) + p.quantidade;
    });

    const linhas = [['Categoria', 'Quantidade']];
    Object.keys(porCategoria).forEach(function (categoria) {
        linhas.push([categoria, porCategoria[categoria]]);
    });

    const dados = google.visualization.arrayToDataTable(linhas);

    const opcoes = {
        colors: escuro ? ['#eeeeee'] : ['#222222'],
        legend: { position: 'none' },
        hAxis: { textStyle: { color: corTexto } },
        vAxis: { textStyle: { color: corTexto } },
        chartArea: { width: '90%', height: '75%' },
        backgroundColor: escuro ? '#1e1e1e' : '#fafafa'
    };

    const grafico = new google.visualization.ColumnChart(document.getElementById('grafico'));
    grafico.draw(dados, opcoes);
}

function atualizarResumo() {
    let totalItens = 0;
    let totalValor = 0;

    produtos.forEach(function (p) {
        totalItens += p.quantidade;
        totalValor += p.quantidade * p.preco;
    });

    const baixos = produtos.filter(function (p) {
        return statusProduto(p) !== 'Normal';
    });

    const ativos = fornecedores.filter(function (f) {
        return f.status === 'Ativo';
    });

    document.getElementById('total-itens').textContent = totalItens.toLocaleString('pt-BR');
    document.getElementById('total-baixo').textContent = baixos.length;
    document.getElementById('total-valor').textContent = totalValor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    document.getElementById('total-fornecedores').textContent = ativos.length;

    const lista = document.getElementById('lista-alertas');
    lista.innerHTML = '';

    baixos.slice(0, 5).forEach(function (p) {
        lista.innerHTML += `
            <li>
                <p><strong>${p.nome}</strong><small>Restam ${p.quantidade} un.</small></p>
                <span>${statusProduto(p)}</span>
            </li>
        `;
    });

    if (baixos.length === 0) {
        lista.innerHTML = '<li><p>Nenhum item abaixo do mínimo.</p></li>';
    }
}

document.getElementById('theme-toggle').addEventListener('click', desenharGrafico);
window.addEventListener('resize', desenharGrafico);

atualizarResumo();
