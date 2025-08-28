document.addEventListener('DOMContentLoaded', () => {
    const pages = document.querySelectorAll('.page');
    const nextButtons = document.querySelectorAll('.next-page-btn');
    let currentPageIndex = 0;

    // Función para mostrar una página específica
    function showPage(index) {
        pages.forEach((page, i) => {
            if (i === index) {
                page.classList.add('active');
                page.classList.remove('previous');
                // Reiniciar animaciones de la página activa
                resetAnimations(page);
            } else if (i < index) {
                // Las páginas anteriores se "voltean" hacia atrás
                page.classList.add('previous');
                page.classList.remove('active');
            } else {
                // Las páginas futuras están ocultas
                page.classList.remove('active', 'previous');
            }
        });
        currentPageIndex = index;
    }

    // Función para reiniciar animaciones (elimina y vuelve a añadir clases)
    function resetAnimations(pageElement) {
        const animatedElements = pageElement.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .zoom-in, .swing-in, .flip-in, .rotate-in');
        animatedElements.forEach(el => {
            const classes = Array.from(el.classList).filter(cls => cls.startsWith('fade-in') || cls.startsWith('slide-in') || cls.startsWith('zoom-in') || cls.startsWith('swing-in') || cls.startsWith('flip-in') || cls.startsWith('rotate-in'));
            el.classList.remove(...classes);
            // Forzar un "reflow" para que la animación se reinicie
            void el.offsetWidth; 
            el.classList.add(...classes);
        });
         // Reiniciar animación del botón si existe
        const btn = pageElement.querySelector('.next-page-btn');
        if (btn && btn.classList.contains('pulse')) {
            btn.classList.remove('pulse');
            void btn.offsetWidth;
            btn.classList.add('pulse');
        }
    }


    nextButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (currentPageIndex < pages.length - 1) {
                showPage(currentPageIndex + 1);
            }
        });
    });

    // Inicializar mostrando la primera página
    showPage(0);
});