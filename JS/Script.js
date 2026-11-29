const formRota = document.getElementById('form-rota');

if (formRota) {
    formRota.addEventListener('submit', function (event) {
        event.preventDefault();

        const partida = document.getElementById('local-de-partida').value.trim();
        const chegada = document.getElementById('local-de-chegada').value.trim();

        if (!partida || !chegada) return;

        const url = 'https://www.google.com/maps/dir/?api=1'
            + '&origin=' + encodeURIComponent(partida)
            + '&destination=' + encodeURIComponent(chegada)
            + '&travelmode=transit';

        window.open(url, '_blank', 'noopener');
    });
}






const logarUsuario = () => {
    const botaoEntrar = document.getElementById('entrar');
    if (botaoEntrar){
        botaoEntrar.addEventListener('click', () => {
            if (localStorage.getItem('logado') !== 'true') {
                window.location.href = 'login.html';
            } else {
                if (!confirm('Retornar a página de login?')) return;
                window.location.href = 'login.html';
            }
        });
    }
}
logarUsuario();







const formUsuario = document.getElementById('form-cadastro-usuario');

if (formUsuario) {
    formUsuario.addEventListener('submit', function (event) {
        event.preventDefault();

        const emailCadastrado = document.getElementById('email').value.trim();
        const usuarioCadastrado = document.getElementById('usuario').value.trim();
        const senhaCasdastrada = document.getElementById('senha').value;

        if (localStorage.getItem('emailCadastrado') !== emailCadastrado) {
            localStorage.setItem('emailCadastrado', emailCadastrado);
            localStorage.setItem('usuarioCadastrado', usuarioCadastrado);
            localStorage.setItem('senhaCadastrada', senhaCasdastrada);
            localStorage.setItem('logado', 'true');
            localStorage.removeItem('admin-logado');
            window.location.href = 'inicio.html';
        } else {
            alert('E-mail já registrado, tente logar com sua conta.');
        }
    });
}


const formLogin = document.getElementById('form-login');

if (formLogin) {
    formLogin.addEventListener('submit', function (event) {
        event.preventDefault();

        const usuario = document.getElementById('usuario').value.trim();
        const senha = document.getElementById('senha').value;
        const admin = 'admin';
        const senhaPadrao = '12345';

        if (localStorage.getItem('usuarioCadastrado')) {
            const usuarioCadastrado = localStorage.getItem('usuarioCadastrado');
            const senhaCadastrada = localStorage.getItem('senhaCadastrada');

            if (senha === senhaCadastrada || senha === senhaPadrao) {
                if (usuario === usuarioCadastrado){
                    localStorage.setItem('logado', 'true');
                    localStorage.removeItem('admin-logado');
                    window.location.href = 'inicio.html';
                } else {
                    alert('Usuário incorreto.');
                }
            } else if (usuario === admin && senha === admin) {
                localStorage.setItem('admin-logado', 'true');
                window.location.href = 'inicio.html';
                localStorage.removeItem('logado');
            } else {
                alert('Senha incorreta.');
            }
        } else if (usuario === admin && senha === admin) {
            localStorage.setItem('admin-logado', 'true');
            window.location.href = 'inicio.html';
            localStorage.removeItem('logado');
        } else {
            alert('Realize seu cadastro.');
        }

        
    });
}






const nomearUsuario = () => {
    if (localStorage.getItem('logado') === 'true') {
        const usuarioNome = document.getElementById('nome-usuario');
        usuarioNome.textContent = localStorage.getItem('usuarioCadastrado');
    }
    if (localStorage.getItem('admin-logado') === 'true') {
        const botaoAddMotorista = document.getElementById('addMotorista');
        const botaoExcluirMotorista = document.querySelectorAll('.excBtn');
        const usuarioNome = document.getElementById('nome-usuario');
        usuarioNome.textContent = "admin";
        if (botaoAddMotorista) botaoAddMotorista.hidden = false;
        botaoExcluirMotorista.forEach(botao => {
            botao.hidden = false;
        });
    }
};
nomearUsuario();






const mapaGeral = { nome: 'Mapa geral', src: 'imagens/mapa.jpeg', piso: 1 };

const imagensMapa = [
    { nome: 'Laboratório 4F', termos: ['lab 4f', 'laboratorio 4f'], src: 'imagens/laboratorio 4F.jpeg', piso: 1 },
    { nome: 'Laboratório 2D', termos: ['lab 2d', 'laboratorio 2d'], src: 'imagens/laboratorio 2D.jpeg', piso: 3 },
    { nome: 'Laboratório 4A', termos: ['lab 4a', 'laboratorio 4a'], src: 'imagens/laboratorio 4A.jpeg', piso: 2 },
    { nome: 'Laboratório 4C', termos: ['lab 4c', 'laboratorio 4c'], src: 'imagens/laboratorio 4C.jpeg', piso: 2 },
    { nome: 'Laboratório 4D', termos: ['lab 4d', 'laboratorio 4d'], src: 'imagens/laboratorio 4D.jpeg', piso: 1 },
    { nome: 'Laboratório 4E', termos: ['lab 4e', 'laboratorio 4e'], src: 'imagens/laboratorio 4E.jpeg', piso: 1 },
    { nome: 'Laboratório 4G', termos: ['lab 4g', 'laboratorio 4g'], src: 'imagens/laboratorio 4G.jpeg', piso: 1 },
    { nome: 'Laboratório 4H', termos: ['lab 4h', 'laboratorio 4h'], src: 'imagens/laboratorio 4H.jpeg', piso: 1 },
    { nome: 'Laboratório 4I', termos: ['lab 4i', 'laboratorio 4i'], src: 'imagens/laboratorio 4i.jpeg', piso: 1 },
    { nome: 'Laboratório 4K', termos: ['lab 4k', 'laboratorio 4k'], src: 'imagens/laboratorio 4K.jpeg', piso: 1 },
    { nome: 'Laboratório 4L', termos: ['lab 4l', 'laboratorio 4l'], src: 'imagens/laboratorio 4L.jpeg', piso: 1 },
    { nome: 'Sala 406', termos: ['sala 406'], src: 'imagens/sala 406.jpeg', piso: 2 },
    { nome: 'Sala 213', termos: ['sala 213'], src: 'imagens/sala 213.jpeg', piso: 3 },
    { nome: 'Sala 214', termos: ['sala 214'], src: 'imagens/sala 214.jpeg', piso: 3 },
    { nome: 'Sala 401', termos: ['sala 401'], src: 'imagens/sala 401.jpeg', piso: 2 },
    { nome: 'Sala 402', termos: ['sala 402'], src: 'imagens/sala 402.jpeg', piso: 2 },
    { nome: 'Sala 405', termos: ['sala 405'], src: 'imagens/sala 405.jpeg', piso: 2 },
    { nome: 'Sala 407', termos: ['sala 407'], src: 'imagens/sala 407.jpeg', piso: 2 },
    { nome: 'Sala 408', termos: ['sala 408'], src: 'imagens/sala 408.jpeg', piso: 2 },
    { nome: 'Sala 409', termos: ['sala 409'], src: 'imagens/sala 409.jpeg', piso: 2 },
    { nome: 'Sala 410', termos: ['sala 410'], src: 'imagens/sala 410.jpeg', piso: 2 },
    { nome: 'Sala 411', termos: ['sala 411'], src: 'imagens/sala 411.jpeg', piso: 2 },
    { nome: 'Sala 416', termos: ['sala 416'], src: 'imagens/sala 416.jpeg', piso: 1 },
    { nome: 'Sala 417', termos: ['sala 417'], src: 'imagens/sala 417.jpeg', piso: 1 },
    { nome: 'Sala 418', termos: ['sala 418', 'samsung', 'sala samsung'], src: 'imagens/sala 418 samsung.jpeg', piso: 1 },
    { nome: 'Sala 419', termos: ['sala 419', 'serviço social', 'Serviço social'], src: 'imagens/sala 419 & serviço social.jpeg', piso: 1 },
    { nome: 'Sala 420', termos: ['sala 420'], src: 'imagens/sala 420.jpeg', piso: 1 },
    { nome: 'Sala dos professores', termos: ['sala dos professores'], src: 'imagens/sala dos professores.jpeg', piso: 3 },
    { nome: 'Achados e perdidos', termos: ['achados e perdidos'], src: 'imagens/achados e perdidos.jpeg', piso: 2 },
    { nome: 'Anfiteatro carlos pedro godoy', termos: ['anfiteatro carlos', 'anfiteatro pedro godoy'], src: 'imagens/anfiteatro carlos pedro godoy.jpeg', piso: 2 },
    { nome: 'Anfiteatro jan dec', termos: ['anfiteatro jan dec', 'jan dec'], src: 'imagens/anfiteatro Jan Dec.jpeg', piso: 2 },
    { nome: 'Atendimento integrado', termos: ['atendimento integrado'], src: 'imagens/atendimento integrado.jpeg', piso: 1 },
    { nome: 'Auditório são josé', termos: ['auditório são josé', 'auditório'], src: 'imagens/auditorio sao jose.jpeg', piso: 2 },
    { nome: 'Diretor de pastoral', termos: ['diretor de pastoral', 'diretor pastoral'], src: 'imagens/diretor de pastoral.jpeg', piso: 3 },
    { nome: 'Enfermaria', termos: ['enfermaria'], src: 'imagens/enfermaria.jpeg', piso: 3 },
    { nome: 'Gerente de unidade unisal', termos: ['gerente de unidade', 'gerente unisal'], src: 'imagens/gerente de unidade unisal.jpeg', piso: 2 },
    { nome: 'Oratório dom bosco', termos: ['oratório'], src: 'imagens/oratorio dom bosco.jpeg', piso: 3 },
    { nome: 'Pastoral da universidade', termos: ['pastoral universidade'], src: 'imagens/pastoral da universidade.jpeg', piso: 2 },
    { nome: 'Pastoral', termos: ['pastoral'], src: 'imagens/pastoral.jpeg', piso: 3 },
    { nome: 'Salão de jogos', termos: ['jogos', 'sala de jogos'], src: 'imagens/salão de jogos.jpeg', piso: 3 },
    { nome: 'Suporte academico', termos: ['suporte', 'suporte academico'], src: 'imagens/suporte academico.jpeg', piso: 2 },
    { nome: 'Cantina', termos: ['cantina'], src: 'imagens/cantina.jpeg', piso: 3 }
];

const normalizar = (texto) =>
    texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

const formBuscaSala = document.getElementById('form-busca-sala');
const imagemMapa = document.getElementById('imagem-mapa');
const campoSala = document.getElementById('campo-sala');
const mensagem = document.getElementById('mensagem-busca');
const botoesPiso = document.querySelectorAll('.cardPiso');

if (formBuscaSala) {
    function destacarPiso(piso) {
        botoesPiso.forEach(botao => {
            botao.classList.toggle('ativo', Number(botao.dataset.piso) === piso);
        });
    }

    function mostrarImagem(item) {
        imagemMapa.src = item.src;
        imagemMapa.alt = item.nome;
        destacarPiso(item.piso);
    }

    formBuscaSala.addEventListener('submit', function (event) {
        event.preventDefault();

        const busca = normalizar(campoSala.value);
        if (!busca) return;

        const encontrada = imagensMapa.find(item =>
            [item.nome, ...(item.termos || [])].some(texto => normalizar(texto).includes(busca))
        );

        if (encontrada) {
            mensagem.hidden = true;
            mostrarImagem(encontrada);
        } else {
            mensagem.textContent = 'Nenhuma sala encontrada com esse nome';
            mensagem.hidden = false;
            mostrarImagem(mapaGeral);
        }
    });

    campoSala.addEventListener('input', () => {
        if (campoSala.value.trim() === '') {
            mensagem.hidden = true;
            mostrarImagem(mapaGeral);
            destacarPiso(mapaGeral.piso);
        }
    });
}



const campoBusca = document.getElementById('busca-por-cidade');
const conteudoPrincipal = document.getElementById('lista-motoristas');
const secaoResultados = document.getElementById('resultados-busca');
const listaResultados = document.getElementById('listaResultados');
const semResultados = document.getElementById('sem-resultados');

function buscarCards() {
    const termo = normalizar(campoBusca.value);

    if (termo === '') {
        listaResultados.innerHTML = '';
        secaoResultados.hidden = true;
        conteudoPrincipal.hidden = false;

        return;
    }

    listaResultados.innerHTML = '';

    document.querySelectorAll('#lista-motoristas .card').forEach(card => {
        const nome = card.querySelector('h5')?.textContent || '';

        if (normalizar(nome).includes(termo)) {
            listaResultados.appendChild(card.cloneNode(true));
        }
    });

    conteudoPrincipal.hidden = true;
    secaoResultados.hidden = false;
    semResultados.hidden = listaResultados.children.length > 0;

}

if (campoBusca && conteudoPrincipal && secaoResultados) {
    campoBusca.addEventListener('input', buscarCards);
}