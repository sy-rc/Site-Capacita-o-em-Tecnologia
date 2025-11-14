// Obtém tema inicial (localStorage > sistema > light padrão)
const obterTemaInicial = () => {
    // PRIORIDADE 1: Escolha do usuário (localStorage)
    const temaSalvo = localStorage.getItem("theme");
    if (temaSalvo) return temaSalvo;
    
    // PRIORIDADE 2: Preferência do sistema
    if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
        return "dark";
    }
    
    // PRIORIDADE 3: Padrão light
    return "light";
};

// Aplica tema no documento
// Se tema é "light", adiciona classe light-theme (ou mantém sem classe, já que padrão é light)
// Se tema é "dark", remove classe light-theme para aplicar dark
const aplicarTema = (tema) => {
    if (tema === "light") {
        document.documentElement.classList.add("light-theme");
    } else {
        document.documentElement.classList.remove("light-theme");
    }
};

// Atualiza ícone e tooltip do botão
const atualizarIconeTema = (tema) => {
    const botaoTema = document.getElementById('botao-tema');
    const iconeTema = botaoTema?.querySelector('.icone-tema');
    
    if (iconeTema) {
        iconeTema.textContent = tema === "light" ? '🌙' : '☀️';
    }
    
    if (botaoTema) {
        botaoTema.title = tema === "light" 
            ? 'Alternar para tema escuro' 
            : 'Alternar para tema claro';
    }
};

// Alterna entre dark e light
const toggleTheme = () => {
    const isLight = document.documentElement.classList.contains("light-theme");
    const novoTema = isLight ? "dark" : "light";
    
    aplicarTema(novoTema);
    localStorage.setItem("theme", novoTema);
    atualizarIconeTema(novoTema);
};

// Inicializa tema ao carregar página
const inicializarTema = () => {
    const tema = obterTemaInicial();
    aplicarTema(tema);
    atualizarIconeTema(tema);
    
    // Adiciona evento de clique no botão
    const botaoTema = document.getElementById('botao-tema');
    botaoTema?.addEventListener('click', toggleTheme);
};

// Observa mudanças na preferência do sistema (apenas se usuário não tiver escolhido)
const observarPreferenciaSistema = () => {
    if (!window.matchMedia) return;
    
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem("theme")) {
            const novoTema = e.matches ? "dark" : "light";
            aplicarTema(novoTema);
            atualizarIconeTema(novoTema);
        }
    });
};

// Aplica tema imediatamente (antes do DOMContentLoaded para evitar FOUC)
const temaInicial = obterTemaInicial();
aplicarTema(temaInicial);

// Marca link ativo na navbar baseado na URL atual
const marcarLinkAtivo = () => {
    const pathname = window.location.pathname;
    const links = document.querySelectorAll('.nav-link');
    
    // Normaliza pathname (remove trailing slash, trata raiz)
    const normalizarPath = (path) => {
        path = path.split('?')[0].split('#')[0]; // Remove query e hash
        path = path.replace(/\/$/, '') || '/';
        return path === '/' ? '/index.html' : path;
    };
    
    const pathAtual = normalizarPath(pathname);
    
    links.forEach(link => {
        const href = link.getAttribute('href');
        if (!href) return;
        
        link.classList.remove('active');
        
        const hrefNormalizado = normalizarPath(href);
        if (hrefNormalizado === pathAtual) {
            link.classList.add('active');
        }
    });
};

// Executa quando DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    inicializarTema();
    observarPreferenciaSistema();
    marcarLinkAtivo();
});
