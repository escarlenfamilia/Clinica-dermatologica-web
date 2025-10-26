/*
 * JavaScript Básico para Funcionalidades y Validaciones
 * Clínica Dermatológica Piel Sana y Radiante
 */

// Espera a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Scroll Suave (Implementado en CSS body scroll-behavior: smooth, pero se añade un fallback/refuerzo)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Evita el comportamiento de salto por defecto
            e.preventDefault();
            
            // Obtiene el destino del enlace
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Obtiene la altura de la barra de navegación fija
                const navbarHeight = document.getElementById('main-navbar').offsetHeight;
                
                // Calcula la posición de desplazamiento ajustada
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - navbarHeight - 10; // -10 para un pequeño margen

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Validación de Formulario de Contacto y Simulacro de Envío
    const contactForm = document.getElementById('contact-form');
    const emailInput = document.getElementById('email');
    const nombreInput = document.getElementById('nombre');
    const modalNombreCliente = document.getElementById('modal-nombre-cliente');
    const confirmacionModal = new bootstrap.Modal(document.getElementById('confirmacionModal'));

    // Función de validación de Email simple (HTML5 pattern ya hace la mayor parte)
    function isValidEmail(email) {
        // Regex básica para email (asegura al menos texto@texto.dominio)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Listener para el envío del formulario
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Detiene el envío por defecto

        let formIsValid = true;
        const nombreValue = nombreInput.value.trim();
        const emailValue = emailInput.value.trim();
        const mensajeInput = document.getElementById('mensaje');
        const mensajeValue = mensajeInput.value.trim();

        // Limpiar validaciones previas
        contactForm.querySelectorAll('.form-control').forEach(input => {
            input.classList.remove('is-invalid');
        });

        // Validación de Nombre (simple: no vacío)
        if (nombreValue === "") {
            nombreInput.classList.add('is-invalid');
            formIsValid = false;
        }

        // Validación de Email (Formato)
        if (!isValidEmail(emailValue)) {
            emailInput.classList.add('is-invalid');
            document.getElementById('email-feedback').textContent = "Por favor, introduce un correo electrónico válido (ej: usuario@dominio.com).";
            formIsValid = false;
        } else {
            // Validación de Email (No vacío)
             if (emailValue === "") {
                emailInput.classList.add('is-invalid');
                document.getElementById('email-feedback').textContent = "Por favor, introduce un correo electrónico.";
                formIsValid = false;
            }
        }
        
        // Validación de Mensaje (simple: no vacío)
        if (mensajeValue === "") {
            mensajeInput.classList.add('is-invalid');
            formIsValid = false;
        }
        
        // Si el formulario es válido, simular el envío
        if (formIsValid) {
            // SIMULACRO DE ENVÍO DE CORREO: Llama a la aplicación/protocolo mailto:
            // Esto intentará abrir el cliente de correo del usuario (ej: Outlook, Gmail)
            const subject = "Nueva Consulta desde la Web Piel Sana y Radiante";
            const body = `Nombre: ${nombreValue}%0AEmail: ${emailValue}%0AMensaje: ${mensajeValue}`;
            const mailtoLink = `mailto:info@pielsanaradiante.com?subject=${subject}&body=${body}`;

            // Abre el enlace mailto
            const mailtoWindow = window.open(mailtoLink, '_self');

            // Detectar la apertura y mostrar modal (Simulación: Esto es difícil de detectar con precisión)
            // Se usa un pequeño delay para simular el proceso de intento de apertura del cliente de correo
            setTimeout(() => {
                // Actualiza el nombre en el modal
                modalNombreCliente.textContent = nombreValue;
                
                // Muestra el modal de confirmación
                confirmacionModal.show();
                
                // Opcional: Resetear el formulario después de la simulación
                contactForm.reset();
                contactForm.querySelectorAll('.form-control').forEach(input => {
                    input.classList.remove('is-valid', 'is-invalid');
                });
            }, 100); 
            
            // Nota: La detección de si un 'mailto' abre un cliente de correo es imposible en JS por seguridad.
            // El `window.open` y el `setTimeout` simulan el flujo de usuario.
        }
    });
    
    // 3. Carousel: Ajustar el número de cards visibles por vista
    // Esto es manejado primariamente por las Media Queries en CSS, pero se asegura la inicialización correcta.
    const carouselElement = document.getElementById('testimonios-carousel');
    if (carouselElement) {
        // Inicialización y re-cálculo si fuera necesario (Bootstrap ya maneja el responsive básico del slide)
        // El CSS se encarga de mostrar/ocultar las cards basadas en el tamaño de pantalla.
        const carousel = new bootstrap.Carousel(carouselElement, {
            interval: false // Deshabilitar auto-avance por defecto
        });
    }

});