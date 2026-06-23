
document.addEventListener('DOMContentLoaded', () => {
    // 1. Acordeón del Footer
    const trigger = document.querySelector('.accordion-trigger');
    const content = document.getElementById('footerMenuContent');
    
    if (trigger && content) {
        trigger.addEventListener('click', () => {
            content.style.maxHeight = content.style.maxHeight ? null : content.scrollHeight + "px";
        });
    }

    // 2. Formularios (Reserva y Contacto)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Acción realizada con éxito.");
            form.reset();
        });
    });

    // 3. WebApp Trigger
    const webappBtn = document.getElementById('webapp-trigger');
    if (webappBtn) {
        webappBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert("🎾 Muy pronto disponible nuestra WebApp.");
        });
    }
});