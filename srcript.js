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
    const lowerText = userText.toLowerCase();

    // ----------------------------------------------------
    // Lógica General
    // ----------------------------------------------------
    if (lowerText.includes('hola') || lowerText.includes('buenas')) {
        return `¡Hola! ¿Qué tal estás? ¿Sobre qué quieres que te recomiende hoy?`;
    }

    // ==========================================
    // 1. TERROR / MIEDO
    // (Ahora se activa solo con el género y el tipo, o solo con el género)
    // ==========================================
    
    const isTerror = lowerText.includes('terror') || lowerText.includes('miedo');
    const isPelicula = lowerText.includes('pelicula') || lowerText.includes('peli');
    const isReciente = lowerText.includes('reciente') || lowerText.includes('nueva') || lowerText.includes('estreno');
    const isClasica = lowerText.includes('clasica') || lowerText.includes('vieja') || lowerText.includes('antigua') || lowerText.includes('otras') || lowerText.includes('mas opciones');
    
    // TERROR RECIENTE/NUEVA:
    // Se activa si (esTerror) Y (esReciente)
    if (isTerror && isReciente) {
        return `¡Claro! Buscas emociones fuertes y recientes. Aquí tienes 10 opciones:<br>
        1. El Conjuro Ultimos ritos <br>
        2. Caminar Hasta morir <br>
        3. Telefono negro 2 <br> 
        4. Five Nights at Freddy's 2<br>
        5. Un Lugar Tranquilo: Día 1<br>
        6. Depredador: Tierras Salvajes<br>
        7. No Hables con Extraños<br>
        8. Dollhouse: Muñeca Maldita<br>
        9. Dos Monjas, Exorcismos Prohibidos<br>
        10. Noise: Sonidos del Más Allá`;
    } 
    
    // TERROR CLÁSICA/VIEJA:
    // Se activa si (esTerror) Y (isClasica)
    else if (isTerror && isClasica) {
        return `¡Claro! Aquí tienes 10 películas de terror clásicas que podrían interesarte:
        1. El Exorcista<br>
        2. Psicosis<br>
        3. La Noche de Halloween<br>
        4. El Resplandor<br>
        5. Alien, el octavo pasajero<br>
        6. Scream (1996)<br>
        7. El Bebé de Rosemary<br>
        8. Viernes 13 (Friday the 13th)<br>
        9. Poltergeist<br>
        10. La Masacre de Texas (1974)`;
    } 
    
    // 🚨 CASO POR DEFECTO PARA TERROR:
    // Se activa si (isTerror) PERO no se ha especificado el tipo.
    else if (isTerror) {
        return `¡Perfecto! ¿Buscas una película de terror **reciente** o una **clásica**?`;
    }

    // ==========================================
    // 2. COMEDIA / DIVERTIDA
    // ==========================================
    
    const isComedia = lowerText.includes('comedia') || lowerText.includes('chistosa') || lowerText.includes('divertida') || lowerText.includes('risas');
    
    // COMEDIA RECIENTE/NUEVA:
    if (isComedia && isReciente) {
        return `¡Genial! Para un momento de risas recientes te recomiendo 10 comedias:<br>
        1. Barbie (2023)<br>
        2. Dungeons & Dragons: Honor entre ladrones (2023)<br>
        3. Todo en todas partes al mismo tiempo (2022)<br>
        4. Free Guy (2021)<br>
        5. Game Night (2018)<br>
        6. Jojo Rabbit (2019)<br>
        7. La Chica Danesa (2015)<br>
        8. El Dictador (2012)<br>
        9. El Gran Hotel Budapest (2014)<br>
        10. ¿Quién *censuró* a Roger Rabbit?`;
    } 
    
    // COMEDIA CLÁSICA/VIEJA:
    else if (isComedia && isClasica) {
        return `¡Excelente! Volvamos a 10 clásicos de la risa:<br>
        1. ¿Y dónde está el piloto? (Airplane!)<br>
        2. La vida de Brian<br>
        3. El Profesor Chiflado (1963)<br>
        4. La Máscara (1994)<br>
        5. El Gran Lebowski<br>
        6. Atrapado en el Tiempo (Groundhog Day)<br>
        7. Los Cazafantasmas (1984)<br>
        8. Tiempos Modernos (Charles Chaplin)<br>
        9. Algo pasa con Mary<br>
        10. Mary Poppins`;
    }
    
    // 🚨 CASO POR DEFECTO PARA COMEDIA:
    else if (isComedia) {
        return `¡Genial! ¿Buscas una comedia **reciente** o una **clásica**?`;
    }

    // ==========================================
    // 3. ACCIÓN / AVENTURA
    // ==========================================

    const isAccion = lowerText.includes('accion') || lowerText.includes('aventura') || lowerText.includes('peleas');
    
    // ACCIÓN RECIENTE/NUEVA:
    if (isAccion && isReciente) {
        return `¡Adrenalina pura! Échale un ojo a estas 10 películas de acción recientes:<br>
        1. Misión Imposible: Sentencia Mortal (Parte 1)<br>
        2. John Wick 4<br>
        3. Top Gun: Maverick<br>
        4. Dune: Parte Dos<br>
        5. Furiosa: De la saga Mad Max<br>
        6. El Agente Invisible<br>
        7. Guardianes de la Galaxia Vol. 3<br>
        8. Bullet Train<br>
        9. Black Panther: Wakanda Forever<br>
        10. Nobody (Nadie)`;
    }
    
    // ACCIÓN CLÁSICA/VIEJA:
    else if (isAccion && isClasica) {
        return `¡Viajemos a 10 clásicos de acción de culto!<br>
        1. Duro de Matar (Die Hard)<br>
        2. Terminator 2: El Juicio Final<br>
        3. Matrix (1999)<br>
        4. Indiana Jones: En busca del arca perdida<br>
        5. Mad Max 2: El Guerrero de la Carretera<br>
        6. Depredador (1987)<br>
        7. Punto de Quiebre (Point Break)<br>
        8. El Vuelo del Fénix<br>
        9. Armas Mortales (Lethal Weapon)<br>
        10. Desafío Total (Total Recall - 1990)`;
    }
    
    // 🚨 CASO POR DEFECTO PARA ACCIÓN:
    else if (isAccion) {
        return `¡Acción! ¿Buscas una película de acción **reciente** o una **clásica**?`;
    }

    // ==========================================
    // 4. CIENCIA FICCIÓN (Sci-Fi)
    // ==========================================
    
    const isSciFi = lowerText.includes('ciencia ficcion') || lowerText.includes('sci-fi') || lowerText.includes('futuro');

    // CIENCIA FICCIÓN RECIENTE/NUEVA:
    if (isSciFi && isReciente) {
        return `¡El futuro te llama! 10 Recomendaciones Sci-Fi recientes:<br>
        1. Blade Runner 2049<br>
        2. Interstellar<br>
        3. El Origen (Inception)<br>
        4. Arrival (La Llegada)<br>
        5. Gravity<br>
        6. Ad Astra<br>
        7. Tenet<br>
        8. The Martian (Misión Rescate)<br>
        9. Ex Machina<br>
        10. Annihilation`;
    }
    
    // CIENCIA FICCIÓN CLÁSICA/VIEJA:
    else if (isSciFi && isClasica) {
        return `Los 10 pilares de la Ciencia Ficción clásica:<br>
        1. 2001: Una Odisea del Espacio<br>
        2. Blade Runner (1982)<br>
        3. E.T. el Extraterrestre<br>
        4. Alien, el octavo pasajero<br>
        5. Regreso al Futuro (Back to the Future)<br>
        6. Star Wars: Una Nueva Esperanza<br>
        7. Encuentros Cercanos del Tercer Tipo<br>
        8. La Naranja Mecánica<br>
        9. Robocop (1987)<br>
        10. El Planeta de los Simios (1968)`;
    }
    
    // 🚨 CASO POR DEFECTO PARA SCI-FI:
    else if (isSciFi) {
        return `¡Ciencia Ficción! ¿Buscas una película **reciente** o una **clásica**?`;
    }
    
    // ==========================================
    // 5. DRAMA / EMOCIONAL
    // ==========================================

    const isDrama = lowerText.includes('drama') || lowerText.includes('emocional') || lowerText.includes('triste');

    // DRAMA RECIENTE/NUEVA:
    if (isDrama && isReciente) {
        return `Para una buena reflexión, aquí tienes 10 dramas recientes aclamados:<br>
        1. Oppenheimer<br>
        2. Los Fabelman<br>
        3. Parásitos (Corea del Sur)<br>
        4. El Poder del Perro<br>
        5. CODA: Señales del Corazón<br>
        6. Historia de un Matrimonio<br>
        7. The Father (El Padre)<br>
        8. El Juicio de los 7 de Chicago<br>
        9. Nomadland<br>
        10. Roma`;
    }

    // DRAMA CLÁSICA/VIEJA:
    else if (isDrama && isClasica) {
        return `10 Dramas que dejaron huella en la historia del cine:<br>
        1. Cadena Perpetua (Shawshank Redemption)<br>
        2. El Padrino (The Godfather)<br>
        3. Forrest Gump<br>
        4. La Lista de Schindler<br>
        5. Ciudadano Kane<br>
        6. Casablanca<br>
        7. La Milla Verde<br>
        8. Atrapado sin Salida (One Flew Over the Cuckoo's Nest)<br>
        9. Tiempos de Gloria (Glory)<br>
        10. Doce Hombres en Pugna`;
    }
    
    // 🚨 CASO POR DEFECTO PARA DRAMA:
    else if (isDrama) {
        return `¿Buscas una película de drama **reciente** o una **clásica**?`;
    }

    // ==========================================
    // 6. ANIMACIÓN / INFANTIL
    // ==========================================

    const isAnimacion = lowerText.includes('animacion') || lowerText.includes('infantil') || lowerText.includes('pixar') || lowerText.includes('disney');

    // ANIMACIÓN RECIENTE/NUEVA:
    if (isAnimacion && isReciente) {
        return `¡Perfecto para la familia! 10 Películas de animación recientes:<br>
        1. Intensamente 2 (Inside Out 2)<br>
        2. Spider-Man: Cruzando el Multiverso<br>
        3. Encanto<br>
        4. Pinocho de Guillermo del Toro<br>
        5. Soul<br>
        6. Raya y el Último Dragón<br>
        7. Luca<br>
        8. Wish: El Poder de los Deseos<br>
        9. Lightyear<br>
        10. El Gato con Botas: El Último Deseo`;
    }

    // ANIMACIÓN CLÁSICA/VIEJA:
    else if (isAnimacion && isClasica) {
        return `10 Joyas de la animación clásica:<br>
        1. Toy Story<br>
        2. El Rey León (Original)<br>
        3. Mi Vecino Totoro (Studio Ghibli)<br>
        4. La Bella y la Bestia (Disney)<br>
        5. Shrek<br>
        6. Cenicienta (1950)<br>
        7. Alicia en el País de las Maravillas (1951)<br>
        8. Pinocho (1940)<br>
        9. Dumbo (1941)<br>
        10. Peter Pan (1953)`;
    }
    
    // 🚨 CASO POR DEFECTO PARA ANIMACIÓN:
    else if (isAnimacion) {
        return `¡Genial! ¿Buscas una película animada **reciente** o una **clásica**?`;
    }

    // ==========================================
    // 7. MISTERIO / THRILLER
    // ==========================================

    const isMisterio = lowerText.includes('misterio') || lowerText.includes('thriller') || lowerText.includes('suspenso');

    // MISTERIO/THRILLER RECIENTE/NUEVA:
    if (isMisterio && isReciente) {
        return `Para un buen enigma, aquí tienes 10 thrillers/misterio recientes:<br>
        1. Knives Out (Entre Navajas y Secretos)<br>
        2. El Secreto de sus Ojos (Argentina)<br>
        3. Perdida (Gone Girl)<br>
        4. El Faro (The Lighthouse)<br>
        5. Prisioneros (Prisoners)<br>
        6. Nightcrawler<br>
        7. El Juego de la Imitación<br>
        8. The Hateful Eight<br>
        9. Parasite (Parásitos)<br>
        10. Un Pequeño Favor`;
    }

    // MISTERIO/THRILLER CLÁSICA/VIEJA:
    else if (isMisterio && isClasica) {
        return `10 Clásicos del misterio y el suspenso:<br>
        1. Vértigo (Hitchcock)<br>
        2. Psicosis (Hitchcock)<br>
        3. El Silencio de los Inocentes<br>
        4. Chinatown<br>
        5. Seven (Se7en)<br>
        6. Sospechosos Comunes<br>
        7. Memento<br>
        8. Fargo<br>
        9. Testigo de Cargo (Witness for the Prosecution)<br>
        10. El Tercer Hombre`;
    }
    
    // 🚨 CASO POR DEFECTO PARA MISTERIO:
    else if (isMisterio) {
        return `¡Suspenso! ¿Buscas una película de misterio **reciente** o una **clásica**?`;
    }

    // ==========================================
    // 8. OTRAS RESPUESTAS
    // (Estas sí requieren la palabra 'música')
    // ==========================================

    else if (lowerText.includes('musica') && lowerText.includes('pop')) {
        return `Aquí tienes 3 álbumes populares de pop:
        1. Taylor Swift - 1989
        2. Dua Lipa - Future Nostalgia
        3. Harry Styles - Fine Line`;
    } 
    
    else if (lowerText.includes('gracias') || lowerText.includes('adiós')) {
        return `¡Ha sido un placer ayudarte! Que tengas un gran día de entretenimiento.`;
    }
    
    // Respuesta por defecto si no se encuentra NINGUNA coincidencia de palabras clave.
    return `Disculpa, aún estoy aprendiendo sobre ese tema. Por favor, sé más específico (Ejemplo: "terror reciente" o "comedia clásica").`;
};

// 4. Manejador de Envío Principal
const handleSend = () => {
    console.log("[DEBUG] Función handleSend ejecutada."); 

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