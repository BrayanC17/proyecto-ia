document.addEventListener('DOMContentLoaded', () => {
    const chatMessages = document.getElementById('chat-messages');
    const entradaTexto = document.getElementById('texto-entrada');
    const botonEnviar = document.getElementById('peticion'); // ID del botón de envío

    // Función para desplazarse automáticamente al final del chat
    const scrollToBottom = () => {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    // Función para obtener la hora en formato HH:MM AM/PM
    const getTimestamp = () => {
        const now = new Date();
        const hours = String(now.getHours() % 12 || 12);
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const ampm = now.getHours() >= 12 ? 'PM' : 'AM';
        return `${hours}:${minutes} ${ampm}`;
    };

    // Función principal para añadir un nuevo mensaje
    const addMessage = (text, type) => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;

        // Contenido de la burbuja: texto y hora
        messageDiv.innerHTML = `<p>${text}</p><span class="time">${getTimestamp()}</span>`;
        chatMessages.appendChild(messageDiv);
        
        scrollToBottom(); // Desplazarse al final después de añadir el mensaje
    };

    // Simulación de la respuesta de la IA
    const simulateIAResponse = (userText) => {
        // En un proyecto real, aquí harías una petición (fetch) a tu servidor Python
        const iaResponse = `Procesando su solicitud sobre: "${userText.substring(0, 30)}...". Su respuesta está lista.`;

        // Simula el tiempo de procesamiento (e.g., 1 segundo)
        setTimeout(() => {
            addMessage(iaResponse, 'incoming'); // 'incoming' es el mensaje de la IA (izquierda)
        }, 1000); 
    };

    // Manejador del evento de envío
    const handleSend = () => {
        const userText = entradaTexto.value.trim();
        if (userText === '') return; 

        // 1. Añadir el mensaje del usuario
        addMessage(userText, 'outgoing'); // 'outgoing' es el mensaje del usuario (derecha)

        // 2. Simular la respuesta de la IA
        simulateIAResponse(userText);
        
        // 3. Limpiar y reajustar el área de texto
        entradaTexto.value = '';
        entradaTexto.style.height = '45px'; // Volver a la altura inicial
    };

    // Eventos de envío (clic en botón y tecla Enter)
    botonEnviar.addEventListener('click', handleSend);
    entradaTexto.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault(); 
            handleSend();
        }
    });

    // Ajuste dinámico de altura del textarea
    entradaTexto.addEventListener('input', () => {
        entradaTexto.style.height = 'auto'; 
        entradaTexto.style.height = Math.min(entradaTexto.scrollHeight, 100) + 'px'; // Límite de 100px
    });

    // Asegurarse de que el mensaje inicial se vea al cargar
    scrollToBottom();
});