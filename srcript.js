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
        console.log(`[DEBUG] Añadiendo mensaje: ${type}`); 
        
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
        // 1. Definiciones de Variables Clave (para simplificar los if/else if)
        // ----------------------------------------------------
        const isReciente = lowerText.includes('reciente') || lowerText.includes('nueva') || lowerText.includes('estreno');
        const isClasica = lowerText.includes('clasica') || lowerText.includes('vieja') || lowerText.includes('antigua') || lowerText.includes('otras') || lowerText.includes('mas opciones');
        const isSagas = lowerText.includes('sagas') || lowerText.includes('franquicias'); 
        
        const isTerror = lowerText.includes('terror') || lowerText.includes('miedo');
        const isComedia = lowerText.includes('comedia') || lowerText.includes('chistosa') || lowerText.includes('divertida') || lowerText.includes('risas');
        const isAccion = lowerText.includes('accion') || lowerText.includes('aventura') || lowerText.includes('peleas');
        const isSciFi = lowerText.includes('ciencia ficcion') || lowerText.includes('sci-fi') || lowerText.includes('futuro');
        const isDrama = lowerText.includes('drama') || lowerText.includes('emocional') || lowerText.includes('triste');
        const isAnimacion = lowerText.includes('animacion') || lowerText.includes('infantil') || lowerText.includes('pixar') || lowerText.includes('disney');
        const isMisterio = lowerText.includes('misterio') || lowerText.includes('thriller') || lowerText.includes('suspenso');

        // ----------------------------------------------------
        // Lógica General
        // ----------------------------------------------------
        if (lowerText.includes('hola') || lowerText.includes('buenas')) {
            return `¡Hola! ¿Qué tal estás? ¿Sobre qué quieres que te recomiende hoy?`;
        }

        // ==========================================
        // 1. TERROR / MIEDO
        // ==========================================

        // 1.1. TERROR - SAGAS (Prioridad alta)
        if (isTerror && isSagas) {
            return `¡Grandes Franquicias del Miedo! Aquí tienes 5 sagas:<br>
            1. Expediente Warren (The Conjuring)<br>
            2. Saw (Juego Macabro)<br>
            3. Halloween (La Noche de Halloween)<br>
            4. Scream (Grita)<br>
            5. Viernes 13 (Friday the 13th)`;
        } 

        // 1.2. TERROR - CLÁSICA/VIEJA (Prioridad alta)
        else if (isTerror && isClasica) {
            return `¡Claro! Aquí tienes 10 películas de terror clásicas que te darán escalofríos:<br>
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

        // 1.3. TERROR - RESPUESTA PRINCIPAL (Activa si pide solo "terror" o "terror reciente")
        else if (isTerror) {
            return `¡Claro! Buscas emociones fuertes. Aquí tienes 10 opciones Recientes:<br>
            1. El Conjuro Ultimos ritos<br>
            2. Caminar Hasta morir<br>
            3. Telefono negro 2<br> 
            4. Five Nights at Freddy's 2<br>
            5. Un Lugar Tranquilo: Día 1<br>
            6. Depredador: Tierras Salvajes<br>
            7. No Hables con Extraños<br>
            8. Dollhouse: Muñeca Maldita<br>
            9. Dos Monjas, Exorcismos Prohibidos<br>
            10. Noise: Sonidos del Más Allá<br><br>
            
            ¿Quieres ver otras listas? Intenta preguntar por: "Terror clásica" o "Terror sagas".`;
        } 
        
        // ==========================================
        // 2. COMEDIA / DIVERTIDA
        // ==========================================
        
        // 2.1. COMEDIA - CLÁSICA/VIEJA (Prioridad alta)
        if (isComedia && isClasica) {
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
        
        // 2.2. COMEDIA - RESPUESTA PRINCIPAL (Activa si pide solo "comedia" o "comedia reciente")
        else if (isComedia) {
            return `¡Genial! Para un momento de risas, aquí tienes 10 comedias Recientes:<br>
            1. Barbie (2023)<br>
            2. Dungeons & Dragons: Honor entre ladrones (2023)<br>
            3. Todo en todas partes al mismo tiempo (2022)<br>
            4. Free Guy (2021)<br>
            5. Game Night (2018)<br>
            6. Jojo Rabbit (2019)<br>
            7. La Chica Danesa (2015)<br>
            8. El Dictador (2012)<br>
            9. El Gran Hotel Budapest (2014)<br>
            10. ¿Quién censuró a Roger Rabbit?<br><br>
            
            ¿Quieres ver más? Intenta preguntar por: "Comedia clásica".`;
        }

        // ==========================================
        // 3. ACCIÓN / AVENTURA
        // ==========================================

        // 3.1. ACCIÓN - SAGAS (Prioridad alta)
        if (isAccion && isSagas) {
            return `¡Sagas que te garantizan explosiones! Aquí tienes 5 franquicias de acción:<br>
            1. Misión Imposible<br>
            2. Fast & Furious (Rápido y Furioso)<br>
            3. James Bond 007<br>
            4. John Wick<br>
            5. Bourne`;
        }
        
        // 3.2. ACCIÓN - CLÁSICA/VIEJA (Prioridad alta)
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
        
        // 3.3. ACCIÓN - RESPUESTA PRINCIPAL (Activa si pide solo "accion" o "accion reciente")
        else if (isAccion) {
            return `¡Adrenalina pura! Échale un ojo a estas 10 películas de acción Recientes:<br>
            1. Misión Imposible: Sentencia Mortal (Parte 1)<br>
            2. John Wick 4<br>
            3. Top Gun: Maverick<br>
            4. Dune: Parte Dos<br>
            5. Furiosa: De la saga Mad Max<br>
            6. El Agente Invisible<br>
            7. Guardianes de la Galaxia Vol. 3<br>
            8. Bullet Train<br>
            9. Black Panther: Wakanda Forever<br>
            10. Nobody (Nadie)<br><br>
            
            ¿Quieres ver más? Intenta preguntar por: "Acción clásica" o "Acción sagas".`;
        }

        // ==========================================
        // 4. CIENCIA FICCIÓN (Sci-Fi)
        // ==========================================

        // 4.1. SCI-FI - SAGAS (Prioridad alta)
        if (isSciFi && isSagas) {
            return `¡Franquicias que expanden el universo! Aquí tienes 5 sagas de Ciencia Ficción:<br>
            1. Star Wars<br>
            2. Star Trek<br>
            3. Alien<br>
            4. El Planeta de los Simios<br>
            5. Matrix`;
        }
        
        // 4.2. SCI-FI - CLÁSICA/VIEJA (Prioridad alta)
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
        
        // 4.3. SCI-FI - RESPUESTA PRINCIPAL (Activa si pide solo "sci-fi" o "sci-fi reciente")
        else if (isSciFi) {
            return `¡El futuro te llama! 10 Recomendaciones Sci-Fi Recientes:<br>
            1. Blade Runner 2049<br>
            2. Interstellar<br>
            3. El Origen (Inception)<br>
            4. Arrival (La Llegada)<br>
            5. Gravity<br>
            6. Ad Astra<br>
            7. Tenet<br>
            8. The Martian (Misión Rescate)<br>
            9. Ex Machina<br>
            10. Annihilation<br><br>
            
            ¿Quieres ver más? Intenta preguntar por: "Ciencia Ficción clásica" o "Ciencia Ficción sagas".`;
        }
        
        // ==========================================
        // 5. DRAMA / EMOCIONAL
        // ==========================================

        // 5.1. DRAMA - SAGAS (Prioridad alta)
        if (isDrama && isSagas) {
            return `Aunque el drama no se presta a sagas largas, aquí hay 5 series de películas con gran peso dramático:<br>
            1. El Padrino (The Godfather)<br>
            2. Antes del Amanecer (Before Sunrise, Sunset, Midnight)<br>
            3. Rocky (y Creed)<br>
            4. The Before Trilogy (Linklater)<br>
            5. La Trilogía de la Venganza (Park Chan-wook)`;
        }

        // 5.2. DRAMA - CLÁSICA/VIEJA (Prioridad alta)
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
        
        // 5.3. DRAMA - RESPUESTA PRINCIPAL (Activa si pide solo "drama" o "drama reciente")
        else if (isDrama) {
            return `Para una buena reflexión, aquí tienes 10 dramas Recientes aclamados:<br>
            1. Oppenheimer<br>
            2. Los Fabelman<br>
            3. Parásitos (Corea del Sur)<br>
            4. El Poder del Perro<br>
            5. CODA: Señales del Corazón<br>
            6. Historia de un Matrimonio<br>
            7. The Father (El Padre)<br>
            8. El Juicio de los 7 de Chicago<br>
            9. Nomadland<br>
            10. Roma<br><br>
            
            ¿Quieres ver más? Intenta preguntar por: "Drama clásica" o "Drama sagas".`;
        }

        // ==========================================
        // 6. ANIMACIÓN / INFANTIL
        // ==========================================

        // 6.1. ANIMACIÓN - SAGAS (Prioridad alta)
        if (isAnimacion && isSagas) {
            return `¡Sagas animadas para toda la familia! Aquí tienes 5 franquicias:<br>
            1. Toy Story<br>
            2. Cómo entrenar a tu dragón<br>
            3. Shrek<br>
            4. Madagascar<br>
            5. Mi Villano Favorito (Despicable Me)`;
        }

        // 6.2. ANIMACIÓN - CLÁSICA/VIEJA (Prioridad alta)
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
        
        // 6.3. ANIMACIÓN - RESPUESTA PRINCIPAL (Activa si pide solo "animacion" o "animacion reciente")
        else if (isAnimacion) {
            return `¡Perfecto para la familia! 10 Películas de animación Recientes:<br>
            1. Intensamente 2 (Inside Out 2)<br>
            2. Spider-Man: Cruzando el Multiverso<br>
            3. Encanto<br>
            4. Pinocho de Guillermo del Toro<br>
            5. Soul<br>
            6. Raya y el Último Dragón<br>
            7. Luca<br>
            8. Wish: El Poder de los Deseos<br>
            9. Lightyear<br>
            10. El Gato con Botas: El Último Deseo<br><br>
            
            ¿Quieres ver más? Intenta preguntar por: "Animación clásica" o "Animación sagas".`;
        }

        // ==========================================
        // 7. MISTERIO / THRILLER
        // ==========================================

        // 7.1. MISTERIO/THRILLER - CLÁSICA/VIEJA (Prioridad alta)
        if (isMisterio && isClasica) {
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
        
        // 7.2. MISTERIO/THRILLER - RESPUESTA PRINCIPAL (Activa si pide solo "misterio" o "misterio reciente")
        else if (isMisterio) {
            return `Para un buen enigma, aquí tienes 10 thrillers/misterio Recientes:<br>
            1. Knives Out (Entre Navajas y Secretos)<br>
            2. El Secreto de sus Ojos (Argentina)<br>
            3. Perdida (Gone Girl)<br>
            4. El Faro (The Lighthouse)<br>
            5. Prisioneros (Prisoners)<br>
            6. Nightcrawler<br>
            7. El Juego de la Imitación<br>
            8. The Hateful Eight<br>
            9. Parasite (Parásitos)<br>
            10. Un Pequeño Favor<br><br>
            
            ¿Quieres ver más? Intenta preguntar por: "Misterio clásica".`;
        }

        // ==========================================
        // 8. OTRAS RESPUESTAS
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
        return `Disculpa, aún estoy aprendiendo sobre ese tema. Por favor, sé más específico (Ejemplo: "acción reciente" o "drama clásica").`;
    };
    // FIN: Lógica de Respuesta de Palabras Clave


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
        console.log("[DEBUG] Texto limpiado y respuesta de IA programada."); 
    };

    // 5. Asignación de Eventos
    
    // A. Evento de Clic en el Botón
    if (botonEnviar) {
        botonEnviar.addEventListener('click', (e) => {
             e.preventDefault(); 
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