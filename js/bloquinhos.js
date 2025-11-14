// ANIMAÇÃO DOS BLOCOS SCRATCH - Com sons e integrado com seu tema
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎮 Iniciando animação dos blocos Scratch...');
    
    // Seleciona todos os blocos
    const blocos = document.querySelectorAll('.bloco-scratch');
    
    if (blocos.length === 0) {
        console.log('⚠️ Nenhum bloco Scratch encontrado. Criando automaticamente...');
        criarBlocosAutomaticos();
        return;
    }
    
    // Configura cada bloco
    blocos.forEach((bloco, index) => {
        // Efeito de entrada escalonada
        setTimeout(() => {
            bloco.style.opacity = '0';
            bloco.style.transform = 'translateY(20px)';
            bloco.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                bloco.style.opacity = '1';
                bloco.style.transform = 'translateY(0)';
            }, 50);
        }, index * 100);
        
        // Efeito hover
        bloco.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
            this.style.borderColor = 'var(--laranja)';
        });
        
        bloco.addEventListener('mouseleave', function() {
            if (!this.classList.contains('clicado')) {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.borderColor = 'var(--glass-border)';
            }
        });
        
        // Efeito clique - PRINCIPAL
        bloco.addEventListener('click', function() {
            // Remove estados anteriores
            this.classList.remove('clicado', 'animando');
            
            // Efeito visual imediato
            this.style.transform = 'translateY(-8px) rotate(2deg)';
            this.classList.add('clicado');
            
            // Feedback tátil (se disponível)
            if (navigator.vibrate) {
                navigator.vibrate(30);
            }
            
            // Tocar som baseado no atributo data-som
            const som = this.getAttribute('data-som');
            reproduzirSom(som);
            
            // Efeito de onda
            criarEfeitoOnda(this);
            
            // Reset suave após animação
            setTimeout(() => {
                this.style.transform = 'translateY(-5px) rotate(0)';
                this.classList.remove('clicado');
                
                // Restaura border color após um tempo
                setTimeout(() => {
                    this.style.borderColor = '';
                }, 1000);
            }, 400);
            
            // Log para debug
            const categoria = this.getAttribute('data-categoria') || 'geral';
            console.log(`🔹 Bloco ${categoria} clicado!`);
        });
    });
    
    // Função para criar efeito de onda
    function criarEfeitoOnda(elemento) {
        const onda = document.createElement('div');
        const rect = elemento.getBoundingClientRect();
        
        onda.className = 'onda-clique';
        onda.style.cssText = `
            width: ${rect.width}px;
            height: ${rect.height}px;
            left: ${rect.left}px;
            top: ${rect.top}px;
        `;
        
        document.body.appendChild(onda);
        
        // Remove após animação
        setTimeout(() => {
            if (document.body.contains(onda)) {
                document.body.removeChild(onda);
            }
        }, 600);
    }
    
    // FUNÇÃO DE SOM - AGORA FUNCIONANDO!
    // FUNÇÃO DE SOM ATUALIZADA - COM NOVOS SONS
function reproduzirSom(tipo) {
    console.log(`🔊 Tocando som: ${tipo}`);
    
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        // Diferentes frequências para diferentes sons
        switch(tipo) {
            case 'pop':
                oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // Dó
                break;
            case 'click':
                oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime); // Mi
                break;
            case 'whistle':
                oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime); // Sol
                break;
            case 'bell':
                oscillator.frequency.setValueAtTime(1046.50, audioContext.currentTime); // Dó alto
                break;
            case 'beep':
                oscillator.frequency.setValueAtTime(880.00, audioContext.currentTime); // Lá
                oscillator.type = 'square'; // Som diferente
                break;
            case 'boop':
                oscillator.frequency.setValueAtTime(196.00, audioContext.currentTime); // Sol grave
                oscillator.type = 'sawtooth'; // Som diferente
                break;
            default:
                oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime); // Padrão
        }
        
        // Configuração do volume
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        
        // Tipo de onda padrão
        if (!tipo.includes('beep') && !tipo.includes('boop')) {
            oscillator.type = 'sine';
        }
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
        
    } catch (error) {
        console.log('🔇 Audio não suportado, usando fallback...');
        usarAudioHTML(tipo);
    }
}
    // Fallback para áudio HTML
    function usarAudioHTML(tipo) {
        const audio = new Audio();
        
        // Sons simples usando data URLs (sons embutidos)
        let fonteAudio = '';
        
        switch(tipo) {
            case 'pop':
                // Som de pop curto
                fonteAudio = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA==';
                break;
            case 'click':
                // Som de click
                fonteAudio = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA==';
                break;
            default:
                fonteAudio = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA==';
        }
        
        audio.src = fonteAudio;
        audio.volume = 0.3;
        
        audio.play().catch(e => {
            console.log('🔇 Não foi possível reproduzir som:', e);
        });
    }
    
    // Função de fallback - cria blocos se não existirem
    function criarBlocosAutomaticos() {
        const section = document.createElement('section');
        section.className = 'blocos-interativos';
        section.innerHTML = `
            <h2>Conheça os Blocos do Scratch!</h2>
            <p>Clique nos blocos para ver a animação - assim como as crianças vão aprender!</p>
            
            <div class="container-blocos">
                <div class="bloco-scratch" data-categoria="movimento" data-som="pop">
                    <div class="bloco-conteudo">
                        <span class="bloco-icone">↻</span>
                        <span class="bloco-texto">mover 10 passos</span>
                    </div>
                </div>

                <div class="bloco-scratch" data-categoria="controle" data-som="click">
                    <div class="bloco-conteudo">
                        <span class="bloco-icone">⌛</span>
                        <span class="bloco-texto">esperar 1 segundo</span>
                    </div>
                </div>

                <div class="bloco-scratch" data-categoria="aparencia" data-som="whistle">
                    <div class="bloco-conteudo">
                        <span class="bloco-icone">✨</span>
                        <span class="bloco-texto">dizer Olá!</span>
                    </div>
                </div>

                <div class="bloco-scratch" data-categoria="som" data-som="bell">
                    <div class="bloco-conteudo">
                        <span class="bloco-icone">🔊</span>
                        <span class="bloco-texto">tocar som miado</span>
                    </div>
                </div>
            </div>
        `;
        
        // Insere no main ou body
        const main = document.querySelector('main');
        if (main) {
            main.appendChild(section);
        } else {
            document.body.appendChild(section);
        }
        
        // Reinicia a configuração dos blocos
        setTimeout(() => {
            const novosBlocos = document.querySelectorAll('.bloco-scratch');
            novosBlocos.forEach(bloco => {
                bloco.addEventListener('click', function() {
                    const som = this.getAttribute('data-som');
                    reproduzirSom(som);
                    // ... resto do código de animação
                });
            });
            console.log(`✅ ${novosBlocos.length} blocos criados automaticamente!`);
        }, 100);
    }
});

// Inicialização alternativa caso o DOMContentLoaded já tenha passado
if (document.readyState === 'complete') {
    setTimeout(() => {
        const blocos = document.querySelectorAll('.bloco-scratch');
        if (blocos.length > 0) {
            console.log('🔹 Blocos Scratch detectados após carregamento');
            // Re-aplica os event listeners se necessário
            blocos.forEach(bloco => {
                bloco.addEventListener('click', function() {
                    const som = this.getAttribute('data-som');
                    // Chama a função reproduzirSom se existir
                    if (typeof reproduzirSom === 'function') {
                        reproduzirSom(som);
                    }
                });
            });
        }
    }, 1000);
}