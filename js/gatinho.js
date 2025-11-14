// ANIMAÇÃO DO GATINHO DO SCRATCH - Adicione esta parte no FINAL do seu script.js
console.log('🐱 Gatinho do Scratch carregado!');

const scratchCat = document.createElement('div');
scratchCat.innerHTML = '🐱';
scratchCat.style.cssText = `
    position: fixed;
    font-size: 40px;
    pointer-events: none;
    z-index: 1000;
    transition: transform 0.3s ease;
    display: none;
`;
document.body.appendChild(scratchCat);

document.addEventListener('mousemove', (e) => {
    scratchCat.style.display = 'block';
    scratchCat.style.left = (e.pageX + 15) + 'px';
    scratchCat.style.top = (e.pageY + 15) + 'px';
    
    // Efeito de rotação divertida
    const rotation = Math.sin(Date.now() * 0.01) * 10;
    scratchCat.style.transform = `rotate(${rotation}deg)`;
});

// Efeito extra: piscar ocasionalmente
setInterval(() => {
    scratchCat.style.transform = 'scale(1.2)';
    setTimeout(() => {
        scratchCat.style.transform = 'scale(1)';
    }, 200);
}, 3000);