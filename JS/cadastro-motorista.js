const CHAVE_MOTORISTAS = 'motoristas';

function lerMotoristas() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_MOTORISTAS)) || [];
    } catch {
        return [];
    }
}

function valorCampo(id) {
    return document.getElementById(id)?.value.trim() || '';
}

const adicionarMotorista = document.getElementById('addMotorista');

if (adicionarMotorista) {
    if (localStorage.getItem('admin-logado') === 'true') {
        adicionarMotorista.addEventListener('click', function (event) {
            event.preventDefault();
            window.location.href = 'cadastro-motorista.html';
        });
    }
}

const formMotorista = document.getElementById('form-cadastro-motorista');

if (formMotorista) {

    if (localStorage.getItem('admin-logado') !== 'true') {
        alert('Apenas o administrador pode cadastrar motoristas.');
        window.location.href = 'vans_E_Fretados.html';
    }

    formMotorista.addEventListener('submit', function (event) {
        event.preventDefault();

        const motorista = {
            id: crypto.randomUUID(),
            nome: valorCampo('nome-motorista'),
            veiculo: valorCampo('veiculo'),
            cidades: valorCampo('cidades').toUpperCase(),
            rotas: valorCampo('rotas'),
            telefone: valorCampo('telefone')
        };

        const lista = lerMotoristas();
        lista.push(motorista);
        localStorage.setItem(CHAVE_MOTORISTAS, JSON.stringify(lista));

        window.location.href = 'vans_E_Fretados.html';
    });
}






function criarCardMotorista(motorista) {
    const modelo = document.getElementById('modelo-card-motorista');
    const card = modelo.content.firstElementChild.cloneNode(true);

    card.dataset.id = motorista.id;
    card.dataset.dinamico = 'true';

    card.querySelector('.nome-motorista').textContent = motorista.nome;
    card.querySelector('.veiculo').textContent = motorista.veiculo;
    card.querySelector('.cidades').textContent = motorista.cidades;
    card.querySelector('.rotas-motorista').textContent = motorista.rotas;
    card.querySelector('.telefone').textContent = motorista.telefone;

    const botaoExcluir = card.querySelector('.excBtn');
    botaoExcluir.hidden = localStorage.getItem('admin-logado') !== 'true';

    return card;
}

function renderizarMotoristas() {
    const lista = document.getElementById('lista-motoristas');
    const modelo = document.getElementById('modelo-card-motorista');

    if (!lista || !modelo) return;

    const emailUsuario = localStorage.getItem('emailCadastrado')?.toLowerCase();
    const usuarioLogado =
        localStorage.getItem('logado') === 'true' &&
        localStorage.getItem('admin-logado') !== 'true';

    const chaveVistos = usuarioLogado && emailUsuario
        ? `motoristas-vistos:${emailUsuario}`
        : null;

    let vistos = new Set();

    if (chaveVistos) {
        try {
            vistos = new Set(JSON.parse(localStorage.getItem(chaveVistos)) || []);
        } catch {
            vistos = new Set();
        }
    }

    lista.querySelectorAll('.card[data-dinamico="true"]')
        .forEach(card => card.remove());

    const observador = chaveVistos
        ? new IntersectionObserver((entradas, observer) => {
            entradas.forEach(entrada => {
                if (!entrada.isIntersecting || entrada.intersectionRatio < 0.5) {
                    return;
                }

                const card = entrada.target;
                const id = card.dataset.id;

                vistos.add(id);
                localStorage.setItem(chaveVistos, JSON.stringify([...vistos]));
                observer.unobserve(card);
            });
        }, { threshold: 0.5 })
        : null;

    lerMotoristas().forEach(motorista => {
        const card = criarCardMotorista(motorista);

        lista.prepend(card);

        if (chaveVistos && !vistos.has(motorista.id)) {
            card.classList.add('motorista-novo');
            observador.observe(card);
        }
    });

    lista.onclick = function (event) {
        const botao = event.target.closest('.excBtn');

        if (!botao || localStorage.getItem('admin-logado') !== 'true') {
            return;
        }

        if (!confirm('Excluir esse contato de motorista? essa ação não pode ser desfeita.')) return;

        const card = botao.closest('.card');
        const id = card.dataset.id;

        if (!id) return;

        const atualizados = lerMotoristas()
            .filter(motorista => motorista.id !== id);

        localStorage.setItem(CHAVE_MOTORISTAS, JSON.stringify(atualizados));
        card.remove();
    };
}

renderizarMotoristas();