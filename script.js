// Lógica do carrosel infinito
const logosContainer = document.querySelector(".logos");
const originalSlide = document.querySelector(".logos-slide");

// Clona os slides para dar a impressão de carrosel infinito em monitores ultra wide
logosContainer.appendChild(originalSlide.cloneNode(true));
logosContainer.appendChild(originalSlide.cloneNode(true));

const slides = document.querySelectorAll('.logos-slide');
const links = document.querySelectorAll('.logos-slide a');
const images = document.querySelectorAll('.logos-slide img');

// Para o comportamento de tentar salvar a imagem quando o carrosel é arrastado
images.forEach(img => img.addEventListener('dragstart', e => e.preventDefault()));

let isDragging = false;
let startPos = 0;
let currentTranslate = 0;
let prevTranslate = 0;
let animationID = 0;
let isHovered = false;
let isClick = true;

// Velocidade do carrosel
const speed = 0.5; 

function animation() {
    // Mexe automaticamente enquanto o usuario não está com o cursor encima ou arrastando
    if (!isDragging && !isHovered) {
        currentTranslate -= speed;
    }

    // Lógica do loop continuo
    const slideWidth = slides[0].offsetWidth;

    // Reseta automaticamente se arrastado todo para a esquerda
    if (currentTranslate <= -slideWidth) {
        currentTranslate += slideWidth;
        prevTranslate += slideWidth;
    } 
    // Reseta automaticamente se arrastado todo para a direita
    else if (currentTranslate > 0) {
        currentTranslate -= slideWidth;
        prevTranslate -= slideWidth;
    }

    // Adiciona movimento a imagem
    slides.forEach(slide => {
        slide.style.transform = `translateX(${currentTranslate}px)`;
    });

    animationID = requestAnimationFrame(animation);
}

// Mouse e efeito de arrastar
logosContainer.addEventListener('mousedown', dragStart);
logosContainer.addEventListener('touchstart', dragStart, { passive: true });

// Para caso o usuario clique fora da area permitida arrastar
window.addEventListener('mouseup', dragEnd);
window.addEventListener('mousemove', drag);
window.addEventListener('touchend', dragEnd);
window.addEventListener('touchmove', drag, { passive: true });

// Pausa a animacao com o cursor encima
logosContainer.addEventListener('mouseenter', () => isHovered = true);
logosContainer.addEventListener('mouseleave', () => isHovered = false);

// Previne clique acidental quando o usuario deseja arrastar
links.forEach(link => {
    link.addEventListener('click', (e) => {
        if (!isClick) e.preventDefault();
    });
});

function dragStart(event) {
    isDragging = true;
    isClick = true; 
    startPos = getPositionX(event);
    cancelAnimationFrame(animationID); 
}

function drag(event) {
    if (isDragging) {
        const currentPosition = getPositionX(event);
        const walk = currentPosition - startPos;
        
        // Se o mouse se mexer mais de 3 pixels é um arraste e não um clique
        if (Math.abs(walk) > 3) {
            isClick = false;
        }
        
        currentTranslate = prevTranslate + walk;
        
        slides.forEach(slide => {
            slide.style.transform = `translateX(${currentTranslate}px)`;
        });
    }
}

function dragEnd() {
    if (isDragging) {
        isDragging = false;
        prevTranslate = currentTranslate;
        animationID = requestAnimationFrame(animation); 
    }
}

function getPositionX(event) {
    return event.type.includes('mouse') ? event.pageX : event.touches[0].clientX;
}

// Inicia o carrosel quando a pagina abre
animationID = requestAnimationFrame(animation);

// Modo e escuro e header retratil
const darkModeBtn = document.getElementById('dark-mode-toggle');
darkModeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

const header = document.getElementById('main-header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        header.classList.add('retracted');
    } else {
        header.classList.remove('retracted');
    }
});