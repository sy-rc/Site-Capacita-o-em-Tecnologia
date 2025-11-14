// CHUVA DE BLOCOS SCRATCH - Animação contínua com estado global
function iniciarChuvaBlocos() {
    console.log('🌧️ Iniciando chuva de blocos Scratch...');
    
    // Verifica se a chuva está habilitada no localStorage
    const chuvaHabilitada = localStorage.getItem('chuvaBlocos') !== 'false';
    
    // Cria container para a chuva
    const containerChuva = document.createElement('div');
    containerChuva.className = 'chuva-blocos';
    containerChuva.id = 'chuva-blocos';
    
    // Se a chuva não estiver habilitada, esconde o container
    if (!chuvaHabilitada) {
        containerChuva.style.display = 'none';
    }
    
    document.body.appendChild(containerChuva);
    
    const tiposBlocos = [
        { tipo: 'movimento', emoji: '↻', texto: '10' },
        { tipo: 'controle', emoji: '⌛', texto: '1s' },
        { tipo: 'aparencia', emoji: '✨', texto: 'Olá!' },
        { tipo: 'som', emoji: '🔊', texto: 'Som' },
        { tipo: 'eventos', emoji: '🚩', texto: 'Início' }
    ];
    
    let intervaloChuva;
    let estaChovendo = false;
    
    function criarBloco() {
        const bloco = document.createElement('div');
        bloco.className = 'bloco-caindo';
        
        // Escolhe tipo aleatório
        const tipoAleatorio = tiposBlocos[Math.floor(Math.random() * tiposBlocos.length)];
        bloco.setAttribute('data-tipo', tipoAleatorio.tipo);
        
        // Conteúdo aleatório (emoji ou texto)
        const usaEmoji = Math.random() > 0.5;
        bloco.textContent = usaEmoji ? tipoAleatorio.emoji : tipoAleatorio.texto;
        
        // Posição horizontal aleatória
        const left = Math.random() * (window.innerWidth - 60);
        bloco.style.left = `${left}px`;
        
        // Duração e delay aleatórios para efeito natural
        const duracao = 3 + Math.random() * 4; // 3-7 segundos
        const delay = Math.random() * 5; // 0-5 segundos de delay
        
        bloco.style.animationDuration = `${duracao}s`;
        bloco.style.animationDelay = `${delay}s`;
        
        // Tamanho aleatório leve
        const escala = 0.8 + Math.random() * 0.4; // 0.8-1.2
        bloco.style.transform = `scale(${escala})`;
        
        containerChuva.appendChild(bloco);
        
        // Remove o bloco após a animação
        setTimeout(() => {
            if (bloco.parentNode) {
                bloco.parentNode.removeChild(bloco);
            }
        }, (duracao + delay) * 1000);
    }
    
    function iniciarChuva() {
        if (estaChovendo) return;
        
        estaChovendo = true;
        console.log('🌧️ Chuva de blocos iniciada!');
        
        // Cria blocos em intervalos
        intervaloChuva = setInterval(() => {
            // Cria entre 1-3 blocos por intervalo
            const quantidade = 1 + Math.floor(Math.random() * 3);
            for (let i = 0; i < quantidade; i++) {
                criarBloco();
            }
        }, 800); // Novo bloco a cada 800ms
    }
    
    function pararChuva() {
        estaChovendo = false;
        clearInterval(intervaloChuva);
        console.log('⏹️ Chuva de blocos parada');
        
        // Remove todos os blocos após um tempo
        setTimeout(() => {
            const blocos = containerChuva.querySelectorAll('.bloco-caindo');
            blocos.forEach(bloco => {
                if (bloco.parentNode) {
                    bloco.parentNode.removeChild(bloco);
                }
            });
        }, 7000); // Tempo para última animação terminar
    }
    
    // Só inicia a chuva se estiver habilitada
    if (chuvaHabilitada) {
        // Ciclo: 15 segundos de chuva, 10 segundos de pausa
        function cicloChuva() {
            iniciarChuva();
            
            setTimeout(() => {
                pararChuva();
                
                // Reinicia após pausa
                setTimeout(() => {
                    cicloChuva();
                }, 20000); // 10 segundos de pausa
            }, 25000); // 15 segundos de chuva
        }
        
        // Inicia o primeiro ciclo após 2 segundos
        setTimeout(() => {
            cicloChuva();
        }, 2000);
    }
    
    // Controle por tecla (opcional - para desenvolvimento)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'c' && e.ctrlKey) {
            if (estaChovendo) {
                pararChuva();
            } else {
                iniciarChuva();
            }
        }
    });
    
    return {
        iniciar: iniciarChuva,
        parar: pararChuva
    };
}

// INICIALIZAÇÃO DA CHUVA
document.addEventListener('DOMContentLoaded', function() {
    // Inicia a chuva automaticamente (se habilitada)
    iniciarChuvaBlocos();
    
    // Adiciona o botão de controle APENAS na página inicial
    if (isPaginaInicial()) {
        adicionarControleChuva();
    }
});

// FUNÇÃO PARA VERIFICAR SE É A PÁGINA INICIAL
function isPaginaInicial() {
    // Verifica de várias formas possíveis:
    
    // 1. Pela URL (index.html, /, ou sem path)
    const path = window.location.pathname;
    const isIndex = path.endsWith('index.html') || 
                    path.endsWith('/') || 
                    path === '' ||
                    path.endsWith('/index.htm');
    
    // 2. Pela presença de elementos específicos da página inicial
    const elementosPaginaInicial = document.querySelector('.hero-section, .intro, [data-pagina="inicial"]');
    
    // 3. Se não encontrar elementos específicos, assume que é a inicial
    // (você pode ajustar esta lógica conforme sua estrutura HTML)
    
    return isIndex || !!elementosPaginaInicial;
}

// BOTÃO DE CONTROLE - AGORA COM ESTADO GLOBAL
function adicionarControleChuva() {
    const botaoChuva = document.createElement('button');
    botaoChuva.innerHTML = '🌧️';
    botaoChuva.title = 'Toggle Chuva de Blocos';
    botaoChuva.id = 'botao-chuva';
    botaoChuva.style.cssText = `
        position: fixed;
        top: 150px;
        left: 10px;
        z-index: 9999; /* Z-index menor que o botão de tema (9999) */
        background: var(--laranja);
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 1.5rem;
        cursor: pointer;
        opacity: 0.7;
        transition: all 0.3s ease;
        backdrop-filter: blur(10px);
        border: 1px solid var(--glass-border);
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    `;
    
    // Verifica o estado salvo no localStorage
    let chuvaAtiva = localStorage.getItem('chuvaBlocos') !== 'false';
    
    // Atualiza o ícone baseado no estado
    function atualizarEstadoBotao() {
        const container = document.getElementById('chuva-blocos');
        
        if (container) {
            if (chuvaAtiva) {
                container.style.display = 'block';
                botaoChuva.style.opacity = '0.7';
                botaoChuva.style.transform = 'scale(1)';
                botaoChuva.style.background = 'var(--laranja)';
            } else {
                container.style.display = 'none';
                botaoChuva.style.opacity = '0.4';
                botaoChuva.style.transform = 'scale(0.9)';
                botaoChuva.style.background = 'var(--roxo)';
            }
        }
    }
    
    // Aplica o estado inicial
    atualizarEstadoBotao();
    
    botaoChuva.addEventListener('click', function() {
        chuvaAtiva = !chuvaAtiva;
        
        // Salva a preferência no localStorage para todas as páginas
        localStorage.setItem('chuvaBlocos', chuvaAtiva);
        
        // Atualiza visualmente
        atualizarEstadoBotao();
        
        // Recarrega a página para aplicar as mudanças na animação
        setTimeout(() => {
            location.reload();
        }, 300);
    });
    
    botaoChuva.addEventListener('mouseenter', function() {
        this.style.opacity = '1';
        this.style.transform = 'scale(1.1)';
    });
    
    botaoChuva.addEventListener('mouseleave', function() {
        if (chuvaAtiva) {
            this.style.opacity = '0.7';
            this.style.transform = 'scale(1)';
        } else {
            this.style.opacity = '0.4';
            this.style.transform = 'scale(0.9)';
        }
    });
    
    document.body.appendChild(botaoChuva);
}

// Função auxiliar para verificar o estado da chuva
function obterEstadoChuva() {
    return localStorage.getItem('chuvaBlocos') !== 'false';
}

// Função para alterar o estado da chuva programaticamente
function alternarChuva(ativar) {
    if (typeof ativar === 'boolean') {
        localStorage.setItem('chuvaBlocos', ativar);
    } else {
        const estadoAtual = obterEstadoChuva();
        localStorage.setItem('chuvaBlocos', !estadoAtual);
    }
    location.reload();
}