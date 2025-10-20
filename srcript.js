document.addEventListener('DOMContentLoaded', () => {
    // 1. Obtener referencias
    const chatMessages = document.getElementById('chat-messages');
    const entradaTexto = document.getElementById('texto-entrada');
    const botonEnviar = document.getElementById('peticion');

    // Muestra errores en la consola si los elementos no se encuentran
    if (!chatMessages) console.error("Error JS: Contenedor de mensajes no encontrado (ID: chat-messages).");
    if (!entradaTexto) console.error("Error JS: Área de texto no encontrada (ID: texto-entrada).");
    if (!botonEnviar) console.error("Error JS: Botón de envío no encontrado (ID: peticion).");

    // 2. Funciones de Utilidad
    const scrollToBottom = () => {
        if (chatMessages) chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const getTimestamp = () => {
        const now = new Date();
        const hours = String(now.getHours() % 12 || 12);
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const ampm = now.getHours() >= 12 ? 'PM' : 'AM';
        return `${hours}:${minutes} ${ampm}`;
    };

    const addMessage = (text, type) => {
        console.log(`[DEBUG] Añadiendo mensaje: ${type}`); // Paso 1: Debugging
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.innerHTML = `<p>${text}</p><span class="time">${getTimestamp()}</span>`;
        
        if (chatMessages) {
            chatMessages.appendChild(messageDiv);
            scrollToBottom();
        }
    };

    // 3. Lógica de Respuesta de Palabras Clave
    const generateResponseByKeyword = (userText) => {
        // ... (Tu lógica de palabras clave es la misma y funciona bien)
        const lowerText = userText.toLowerCase();

        if (lowerText.includes('terror') && lowerText.includes('pelicula')) {
            return `¡Claro! Buscas emociones fuertes. Te sugiero estas 3 opciones de terror:
            1. El Exorcista
            2. Hereditary
            3. A Quiet Place`;
        } 
        if (lowerText.includes('feliz') || lowerText.includes('animada') || lowerText.includes('comedia')) {
            return `¡Excelente! Para un momento feliz, te recomiendo algo animado:
            1. Soul (Pixar)
            2. Inside Out
            3. Mi Vecino Totoro`;
        } 
        if (lowerText.includes('musica') && lowerText.includes('pop')) {
            return `Aquí tienes 3 álbumes populares de pop:
            1. Taylor Swift - 1989
            2. Dua Lipa - Future Nostalgia
            3. Harry Styles - Fine Line`;
        } 
        if (lowerText.includes('gracias') || lowerText.includes('adiós')) {
            return `¡Ha sido un placer ayudarte! Que tengas un gran día de entretenimiento.`;
        }
        
        return `Disculpa, aún estoy aprendiendo sobre ese tema. ¿Podrías intentar con "pelicula de terror" o "musica pop"?`;
    };

    // 4. Manejador de Envío Principal
    const handleSend = () => {
        console.log("[DEBUG] Función handleSend ejecutada."); // Paso 2: Debugging

        const userText = entradaTexto.value.trim();
        if (userText === '') {
            console.log("[DEBUG] Texto vacío. Deteniendo envío.");
            return; 
        }

        // 1. Añadir el mensaje del usuario (OUTGOING)
        addMessage(userText, 'outgoing');

        // 2. Generar y programar la respuesta de la IA (INCOMING)
        const iaResponse = generateResponseByKeyword(userText);
        
        setTimeout(() => {
            addMessage(iaResponse, 'incoming');
        }, 800);
        
        // 3. Limpiar y reajustar el área de texto
        entradaTexto.value = ''; // ⭐️ LÍNEA CLAVE DE LIMPIEZA ⭐️
        entradaTexto.style.height = '45px';
        console.log("[DEBUG] Texto limpiado y respuesta de IA programada."); // Paso 3: Debugging
    };

    // 5. Asignación de Eventos
    
    // A. Evento de Clic en el Botón
    if (botonEnviar) {
        botonEnviar.addEventListener('click', (e) => {
             e.preventDefault(); // Añadimos esto por si el botón estuviera implícitamente en un formulario.
             handleSend();
        });
    }
    
    // B. Evento de Tecla Enter
    if (entradaTexto) {
        entradaTexto.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault(); // Evita el salto de línea
                handleSend();
            }
        });
    }

    // 6. Ajuste dinámico de altura del textarea
    if (entradaTexto) {
        entradaTexto.addEventListener('input', () => {
            entradaTexto.style.height = 'auto'; 
            entradaTexto.style.height = Math.min(entradaTexto.scrollHeight, 100) + 'px';
        });
    }

    // 7. Configuración Inicial
    scrollToBottom();
});