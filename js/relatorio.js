const CHAVE_API_NINJAS = 'AO7hUWZgCJl0RnZt4QduHR1xkfE76pqclMwRtyo7';

const botaoExportar = document.getElementById('exportar-pdf');

const tabela = new DataTable('#tabela-relatorio', {
    language: { url: 'https://cdn.datatables.net/plug-ins/2.1.8/i18n/pt-BR.json' },
    order: []
});

function montarHtmlRelatorio() {
    let resumo = '';
    document.querySelectorAll('#resumo .caixa').forEach(function (card) {
        resumo += `<li>${card.querySelector('p').textContent}: <b>${card.querySelector('strong').textContent}</b></li>`;
    });

    let linhas = '';
    [document.querySelector('#tabela-relatorio thead tr')]
        .concat(tabela.rows({ search: 'applied' }).nodes().toArray())
        .forEach(function (linha) {
            let colunas = '';
            linha.querySelectorAll('th, td').forEach(function (celula) {
                const tag = celula.tagName.toLowerCase();
                colunas += `<${tag}>${celula.textContent}</${tag}>`;
            });
            linhas += `<tr>${colunas}</tr>`;
        });

    return `
        <html>
        <head>
            <meta charset="UTF-8">
            <style>
                body { font-family: Arial, sans-serif; font-size: 12px; }
                table { width: 100%; border-collapse: collapse; }
                th, td { padding: 6px; text-align: left; border-bottom: 1px solid #ccc; }
                th { background: #eee; }
            </style>
        </head>
        <body>
            <h1>Relatório de movimentação - Stoke</h1>
            <p>Gerado em ${dataHoraAtual()}</p>
            <ul>${resumo}</ul>
            <table>${linhas}</table>
        </body>
        </html>
    `;
}

botaoExportar.addEventListener('click', async function () {
    botaoExportar.textContent = 'Gerando...';
    botaoExportar.disabled = true;

    try {
        const resposta = await fetch('https://api.api-ninjas.com/v1/htmltopdf', {
            method: 'POST',
            headers: {
                'X-Api-Key': CHAVE_API_NINJAS,
                'Content-Type': 'application/json',
                'Accept': 'application/pdf'
            },
            body: JSON.stringify({ html: montarHtmlRelatorio() })
        });

        if (!resposta.ok) {
            throw new Error('Erro ' + resposta.status);
        }

        const pdf = await resposta.blob();
        const link = document.createElement('a');
        link.href = URL.createObjectURL(pdf);
        link.download = 'relatorio-stoke.pdf';
        link.click();
    } catch (erro) {
        alert('Não foi possível gerar o PDF. Verifique a chave da API Ninjas. (' + erro.message + ')');
    }

    botaoExportar.textContent = 'Exportar PDF';
    botaoExportar.disabled = false;
});
