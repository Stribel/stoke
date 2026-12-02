const produtosIniciais = [
    { id: 1, codigo: 'P-0001', nome: 'Memória RAM DDR4 8GB', categoria: 'Hardware', quantidade: 3, minimo: 10, fornecedor: 'TechSul Distribuidora', preco: 159.9, localizacao: 'Prateleira A3', descricao: 'Memória 3200MHz para desktop' },
    { id: 2, codigo: 'P-0002', nome: 'Mouse óptico USB', categoria: 'Periféricos', quantidade: 15, minimo: 30, fornecedor: 'PeriShop Periféricos', preco: 29.9, localizacao: 'Armário B1', descricao: '' },
    { id: 3, codigo: 'P-0003', nome: 'Cabo de rede Cat6 (m)', categoria: 'Redes', quantidade: 420, minimo: 100, fornecedor: 'NetLink Redes', preco: 2.9, localizacao: 'Prateleira C2', descricao: '' },
    { id: 4, codigo: 'P-0004', nome: 'Switch 8 portas Gigabit', categoria: 'Redes', quantidade: 0, minimo: 5, fornecedor: 'NetLink Redes', preco: 189.9, localizacao: 'Prateleira C4', descricao: '' },
    { id: 5, codigo: 'P-0005', nome: 'Conector RJ45 Cat6', categoria: 'Redes', quantidade: 40, minimo: 200, fornecedor: 'NetLink Redes', preco: 0.9, localizacao: 'Prateleira C1', descricao: '' },
    { id: 6, codigo: 'P-0006', nome: 'Teclado USB ABNT2', categoria: 'Periféricos', quantidade: 62, minimo: 20, fornecedor: 'PeriShop Periféricos', preco: 49.9, localizacao: 'Armário B2', descricao: '' },
    { id: 7, codigo: 'P-0007', nome: 'SSD 480GB SATA', categoria: 'Hardware', quantidade: 25, minimo: 10, fornecedor: 'TechSul Distribuidora', preco: 219.9, localizacao: 'Prateleira A1', descricao: '' },
    { id: 8, codigo: 'P-0008', nome: 'Headset com microfone', categoria: 'Periféricos', quantidade: 38, minimo: 15, fornecedor: 'PeriShop Periféricos', preco: 89.9, localizacao: 'Armário B3', descricao: '' },
    { id: 9, codigo: 'P-0009', nome: 'Fonte ATX 500W', categoria: 'Hardware', quantidade: 12, minimo: 8, fornecedor: 'TechSul Distribuidora', preco: 279.9, localizacao: 'Prateleira A2', descricao: '' }
];


const usuariosIniciais = [
    { id: 1, nome: 'Raniel Silva', email: 'raniel@stoke.com', cargo: 'Coordenador', telefone: '(47) 99999-0001', perfil: 'Administrador', status: 'Ativo', senha: '123456', ultimoAcesso: '01/12/2026 09:12', observacoes: '' },
    { id: 2, nome: 'Leonardo Stribel', email: 'leonardo@stoke.com', cargo: 'Almoxarife', telefone: '(47) 99999-0002', perfil: 'Gestor', status: 'Ativo', senha: '123456', ultimoAcesso: '01/12/2026 08:40', observacoes: 'Responsável pelo almoxarifado do turno da manhã' },
    { id: 3, nome: 'Mikhael Gollnick', email: 'mikhael@stoke.com', cargo: 'Auxiliar', telefone: '(47) 99999-0003', perfil: 'Operador', status: 'Ativo', senha: '123456', ultimoAcesso: '30/11/2026 17:05', observacoes: '' },
    { id: 4, nome: 'Airan', email: 'Airan@stoke.com', cargo: 'Auxiliar', telefone: '(47) 99999-0004', perfil: 'Operador', status: 'Ativo', senha: '123456', ultimoAcesso: '26/11/2026 14:20', observacoes: '' }
];

const versaoDados = '3';

if (localStorage.getItem('versaoDados') !== versaoDados) {
    localStorage.removeItem('produtos');
    localStorage.removeItem('usuarios');
    localStorage.removeItem('fornecedores');
    localStorage.removeItem('usuarioLogado');
    localStorage.setItem('versaoDados', versaoDados);
}

const fornecedoresIniciais = [
    { id: 1, razao: 'TechSul Distribuidora', cnpj: '12.345.678/0001-90', contato: 'Marcos Reis', telefone: '(47) 3333-1010', email: 'vendas@techsul.com', status: 'Ativo', endereco: 'Rua das Indústrias, 120', cidade: 'Joinville / SC', observacoes: 'Entrega em até 5 dias úteis' },
    { id: 2, razao: 'NetLink Redes', cnpj: '23.456.789/0001-01', contato: 'Juliana Melo', telefone: '(47) 3333-2020', email: 'contato@netlink.com', status: 'Ativo', endereco: 'Av. Brasil, 900', cidade: 'Joinville / SC', observacoes: '' },
    { id: 3, razao: 'PeriShop Periféricos', cnpj: '34.567.890/0001-12', contato: 'Rafael Costa', telefone: '(48) 3222-3030', email: 'comercial@perishop.com', status: 'Ativo', endereco: 'Rua XV de Novembro, 45', cidade: 'Florianópolis / SC', observacoes: '' },
    { id: 4, razao: 'ByteParts Componentes', cnpj: '45.678.901/0001-23', contato: 'Paula Dias', telefone: '(47) 3444-4040', email: 'paula@byteparts.com', status: 'Inativo', endereco: 'Rua do Vale, 300', cidade: 'Blumenau / SC', observacoes: '' },
    { id: 5, razao: 'InfoNorte Suprimentos', cnpj: '56.789.012/0001-34', contato: 'Bruno Alves', telefone: '(49) 3555-5050', email: 'bruno@infonorte.com', status: 'Ativo', endereco: 'Av. Getúlio Vargas, 77', cidade: 'Chapecó / SC', observacoes: '' },
    { id: 6, razao: 'Conecta Cabos', cnpj: '67.890.123/0001-45', contato: 'Carla Nunes', telefone: '(47) 3666-6060', email: 'carla@conectacabos.com', status: 'Ativo', endereco: 'Rua das Águas, 15', cidade: 'Blumenau / SC', observacoes: '' },
    { id: 7, razao: 'Chip Brasil', cnpj: '78.901.234/0001-56', contato: 'Diego Rocha', telefone: '(47) 3777-7070', email: 'diego@chipbrasil.com', status: 'Inativo', endereco: 'Rua Industrial, 500', cidade: 'Joinville / SC', observacoes: '' }
];

function carregar(chave, padrao) {
    const salvo = localStorage.getItem(chave);

    if (salvo) {
        return JSON.parse(salvo);
    }

    salvar(chave, padrao);
    return padrao;
}

function salvar(chave, lista) {
    localStorage.setItem(chave, JSON.stringify(lista));
}

function proximoId(lista) {
    let maior = 0;
    lista.forEach(function (item) {
        if (item.id > maior) {
            maior = item.id;
        }
    });
    return maior + 1;
}

function parametroUrl(nome) {
    return new URLSearchParams(window.location.search).get(nome);
}

function normalizar(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

function statusProduto(produto) {
    if (produto.quantidade === 0) {
        return 'Sem estoque';
    }
    if (produto.quantidade < produto.minimo) {
        return 'Baixo';
    }
    return 'Normal';
}

function dataHoraAtual() {
    return new Date().toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).replace(',', '');
}
