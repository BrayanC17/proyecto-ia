document.addEventListener('DOMContentLoaded', () => {
    // 1. Obtener referencias
    const chatMessages = document.getElementById('chat-messages');
    const entradaTexto = document.getElementById('texto-entrada');
    const botonEnviar = document.getElementById('peticion');

    // Muestra errores en la consola si los elementos no se encuentran
    if (!chatMessages) console.error("Error JS: Contenedor de mensajes no encontrado (ID: chat-messages).");
    if (!entradaTexto) console.error("Error JS: Área de texto no encontrado (ID: texto-entrada).");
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
        // NOTA: 'text' ya contiene los <br> necesarios y se inyecta directamente.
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

        // Lógica de MÚSICA
        const isMusica = lowerText.includes('musica') || lowerText.includes('género') || lowerText.includes('genero') || lowerText.includes('rola') || lowerText.includes('rola'); // Incluimos "rola" para que no se pierda la intención
        const isAlbum = lowerText.includes('album') || lowerText.includes('álbum') || lowerText.includes('albumes') || lowerText.includes('álbumes');
        
        // **NUEVA LÓGICA:** Si dice canciones, temas o rolas, se activa la lista de canciones (default si no dice album).
        const isCanciones = lowerText.includes('cancion') || lowerText.includes('canciones') || lowerText.includes('tema') || lowerText.includes('temas') || lowerText.includes('rola') || lowerText.includes('rolas');


        // ----------------------------------------------------
        // Lógica General
        // ----------------------------------------------------
        if (lowerText.includes('hola') || lowerText.includes('buenas')) {
            return `¡Hola! ¿Qué tal estás? ¿Sobre qué quieres que te recomiende hoy? ¿Películas o Música?`;
        }


        // ==========================================
        // MÚSICA - LÓGICA PRINCIPAL (CON PRIORIDAD A ÁLBUMES)
        // ==========================================
        if (isMusica || isAlbum || isCanciones) { // Ahora verificamos si se pide música, álbum o canciones
            
            // --- CORRIDOS ---
            if (lowerText.includes('corrido') || lowerText.includes('corridos')) {
                // PRIORIDAD: Si se detecta "álbum" o "álbumes", mostramos 5 álbumes.
                if (isAlbum) {
                    return `Aquí tienes 5 álbumes clave de Corridos:<br>
                    1. Los Tigres del Norte - Jefe de Jefes<br>
                    2. Chalino Sánchez - Corridos Perros<br>
                    3. Ariel Camacho y Los Plebes del Rancho - El Karma<br>
                    4. Natanael Cano - Corridos Tumbados<br>
                    5. Peso Pluma - Génesis`;
                }
                // DEFAULT: Si no se detecta 'album', mostramos 20 canciones (cubre solo género, o género + canciones/temas/rolas).
                return `¡Claro! Aquí tienes 20 canciones esenciales de Corridos (Mezcla de Éxitos y Recientes):<br>
                --- **CLÁSICOS / ÉXITOS** ---<br>
                1. Los Tigres del Norte - Jefe de Jefes<br>
                2. Chalino Sánchez - Nieves de Enero<br>
                3. El Komander - El Viejón<br>
                4. Gerardo Ortíz - Dámaso<br>
                5. Ariel Camacho y Los Plebes del Rancho - El Karma<br>
                6. Los Tucanes de Tijuana - La Chona<br>
                7. Jenni Rivera - De Contrabando<br>
                8. Ramón Ayala - Tragos Amargos<br>
                9. Lalo Mora - El Rey de Mil Coronas<br>
                10. El As de la Sierra - El Muchacho Alegre<br>
                --- **RECIENTES / POPULARES** ---<br>
                11. Peso Pluma - Ella Baila Sola<br>
                12. Natanael Cano - Mi Nuevo Vicio<br>
                13. Junior H - Lady Gaga<br>
                14. Eslabon Armado - Conexión Trasnacional<br>
                15. Fuerza Regida - Sabor a Fresa<br>
                16. Luis R Conriquez - JGL<br>
                17. Grupo Frontera - No Se Va<br>
                18. Tito Torbellino Jr - La Pura Verdad<br>
                19. Gabito Ballesteros - LALALA<br>
                20. Edgardo Nuñez - De Boca en Boca`;
            } 
            // --- NORTEÑA ---
            else if (lowerText.includes('norteña') || lowerText.includes('nortena') || lowerText.includes('norteno') ) {
                if (isAlbum) {
                    return `Aquí tienes 5 álbumes esenciales de Música Norteña:<br>
                    1. Los Cadetes de Linares - Una Página Más<br>
                    2. Los Invasores de Nuevo León - La Leyenda Continúa<br>
                    3. Ramón Ayala y Sus Bravos del Norte - 40 Aniversario<br>
                    4. Intocable - Contigo<br>
                    5. Conjunto Primavera - Necesito Decirte`;
                }
                return `¡Claro! Aquí tienes 20 canciones esenciales de Música Norteña (Mezcla de Éxitos y Recientes):<br>
                --- **CLÁSICOS / ÉXITOS** ---<br>
                1. Los Tigres del Norte - La Puerta Negra<br>
                2. Los Invasores de Nuevo León - Mi Casa Nueva<br>
                3. Ramón Ayala y Sus Bravos del Norte - Un Rincón de mi Corazón<br>
                4. Conjunto Primavera - Necesito Decirte<br>
                5. Los Cadetes de Linares - No Hay Novedad<br>
                6. Intocable - Fuerte No Soy<br>
                7. El Duelo - El Ojo de Vidrio<br>
                8. Los Cardenales de Nuevo León - Belleza de Cantina<br>
                9. Los Mismos - Te Quiero Mucho<br>
                10. Límite - Te Aprovechas<br>
                --- **RECIENTES / POPULARES** ---<br>
                11. Grupo Frontera - Unx100to<br>
                12. Carín León - Primera Cita<br>
                13. Christian Nodal - Ya No Somos Ni Seremos<br>
                14. La Maquinaria Norteña - Te Amo (Para Siempre)<br>
                15. Calibre 50 - El Tóxico<br>
                16. Los Dos Carnales - El Envidioso<br>
                17. Marca MP - Ya Acabo<br>
                18. La Fiera de Ojinaga - Te Vas Arrepentir<br>
                19. Alta Consigna - El Sinaloense<br>
                20. Virlán García - En Donde Está Tu Amor`;
            }
            // --- MÚSICA MEXICANA / RANCHERA ---
            else if (lowerText.includes('mexicana') || lowerText.includes('mariachi') || lowerText.includes('ranchera')) {
                if (isAlbum) {
                    return `Aquí tienes 5 álbumes icónicos de Música Nacional Mexicana (Ranchera, Mariachi, etc.):<br>
                    1. Vicente Fernández - Para Siempre<br>
                    2. Juan Gabriel - Recuerdos, Vol. II<br>
                    3. José Alfredo Jiménez - El Rey<br>
                    4. Rocío Dúrcal - Amor Eterno<br>
                    5. Pedro Infante - 15 Inmortales de Pedro Infante`;
                }
                return `¡Claro! Aquí tienes 20 canciones esenciales de Música Nacional Mexicana (Mezcla de Éxitos y Recientes):<br>
                --- **CLÁSICOS / ÉXITOS** ---<br>
                1. Vicente Fernández - Volver Volver<br>
                2. Juan Gabriel - Abrázame Muy Fuerte<br>
                3. José Alfredo Jiménez - El Rey<br>
                4. Rocío Dúrcal - Amor Eterno<br>
                5. Pedro Infante - Amorcito Corazón<br>
                6. Lucha Villa - La Media Vuelta<br>
                7. Javier Solís - Sombras Nada Más<br>
                8. Lola Beltrán - Paloma Negra<br>
                9. Miguel Aceves Mejía - La Malagueña<br>
                10. Antonio Aguilar - Un Puño de Tierra<br>
                --- **RECIENTES / POPULARES** ---<br>
                11. Christian Nodal - De Los Besos Que Te Di<br>
                12. Pepe Aguilar - Prometiste<br>
                13. Angela Aguilar - La Llorona<br>
                14. Alejandro Fernández - Caballo Prieto Azabache<br>
                15. Banda MS - No Me Pidas Perdón<br>
                16. Julión Álvarez - Terrenal<br>
                17. Yuridia - Amigos No Por Favor<br>
                18. Mariachi Vargas de Tecalitlán - Cielito Lindo<br>
                19. Mon Laferte - Si Tú Me Quisieras<br>
                20. Pablo Montero - Gema`;
            }
            // --- REGGAETÓN ---
            else if (lowerText.includes('reggaeton') || lowerText.includes('regueton')) {
                if (isAlbum) {
                    return `Aquí tienes 5 álbumes esenciales de Reguetón:<br>
                    1. Daddy Yankee - Barrio Fino<br>
                    2. Bad Bunny - YHLQMDLG<br>
                    3. J Balvin - Vibras<br>
                    4. Tego Calderón - El Abayarde<br>
                    5. Don Omar - King of Kings`;
                }
                return `¡Claro! Aquí tienes 20 canciones esenciales de Reguetón (Mezcla de Éxitos y Recientes):<br>
                --- **CLÁSICOS / ÉXITOS** ---<br>
                1. Daddy Yankee - Gasolina<br>
                2. Don Omar - Dale Don Dale<br>
                3. Tego Calderón - Pa' Que Retozen<br>
                4. Wisin & Yandel - Rakata<br>
                5. Arcángel - Por Amar a Ciegas<br>
                6. Héctor & Tito - Felina<br>
                7. Baby Ranks, Daddy Yankee, Tony Tun Tun - Mayor Que Yo<br>
                8. Luny Tunes & Noriega - Reggaetón Mix<br>
                9. Alexis & Fido - Down<br>
                10. Plan B - Si No Le Contesto<br>
                --- **RECIENTES / POPULARES** ---<br>
                11. Bad Bunny - Moscow Mule<br>
                12. Karol G & Shakira - TQG<br>
                13. Feid - Hey Mor<br>
                14. Rauw Alejandro - Todo De Ti<br>
                15. J Balvin - In Da Getto<br>
                16. Anitta - Envolver<br>
                17. Myke Towers - Lala<br>
                18. Bizarrap & Young Miko - Bzrp Music Sessions, Vol. 58<br>
                19. Manuel Turizo - La Bachata<br>
                20. Ozuna - Monotonia`;
            } 
            // --- SALSA ---
            else if (lowerText.includes('salsa')) {
                if (isAlbum) {
                    return `Aquí tienes 5 álbumes icónicos de Salsa:<br>
                    1. Willie Colón & Héctor Lavoe - Asalto Navideño<br>
                    2. Rubén Blades & Willie Colón - Siembra<br>
                    3. Celia Cruz - Siempre Viviré<br>
                    4. Fania All-Stars - Live at Yankee Stadium<br>
                    5. Marc Anthony - Contra La Corriente`;
                }
                return `¡Claro! Aquí tienes 20 canciones esenciales de Salsa (Mezcla de Éxitos y Clásicos):<br>
                --- **CLÁSICOS / ÉXITOS** ---<br>
                1. Frankie Ruiz - La Rueda<br>
                2. Héctor Lavoe - Periódico de Ayer<br>
                3. Willie Colón & Rubén Blades - Pedro Navaja<br>
                4. Celia Cruz - La Vida Es Un Carnaval<br>
                5. Marc Anthony - Valió la Pena<br>
                6. El Gran Combo de Puerto Rico - Azuquita Pa'l Café<br>
                7. Joe Arroyo - En Barranquilla Me Quedo<br>
                8. Richie Ray & Bobby Cruz - Agúzate<br>
                9. Gilberto Santa Rosa - Conciencia<br>
                10. Maelo Ruiz - Regálame Una Noche<br>
                --- **RECIENTES / POPULARES** ---<br>
                11. Marc Anthony - Pa'lla Voy<br>
                12. Tito Nieves - Fabricando Fantasías<br>
                13. Víctor Manuelle - Tengo Ganas<br>
                14. Luis Enrique - Yo No Sé Mañana<br>
                15. Daniela Darcourt - Probablemente<br>
                16. N'Klabe - I Love Salsa<br>
                17. La Sonora Ponceña - Fuego en el 23<br>
                18. Tony Vega - Aparentemente<br>
                19. Jerry Rivera - Cara de Niño<br>
                20. Andy Montañez - Casi Te Envidio`;
            }
            // --- VALLENATO ---
            else if (lowerText.includes('vallenato')) {
                if (isAlbum) {
                    return `Aquí tienes 5 álbumes legendarios de Vallenato:<br>
                    1. Diomedes Díaz - Canta Conmigo<br>
                    2. Carlos Vives - Clásicos de la Provincia<br>
                    3. Los Hermanos Zuleta - Cien Días de Plata<br>
                    4. Jorge Oñate - El Jilguero<br>
                    5. Silvestre Dangond - Cantinero`;
                }
                return `¡Claro! Aquí tienes 20 canciones esenciales de Vallenato (Mezcla de Éxitos y Clásicos):<br>
                --- **CLÁSICOS / ÉXITOS** ---<br>
                1. Diomedes Díaz - Tres Canciones<br>
                2. Carlos Vives - La Gota Fría<br>
                3. Los Hermanos Zuleta - Tardes de Verano<br>
                4. Jorge Oñate - El Cóndor Herido<br>
                5. Rafael Orozco - No Pude Olvidarte<br>
                6. Binomio de Oro - Olvídala<br>
                7. Patricia Teherán - Tarde lo Conocí<br>
                8. Poncho Zuleta - Mañanitas de Invierno<br>
                9. Los Betos - La Reina de la Primavera<br>
                10. Los Pechichones - Los Caminos de la Vida<br>
                --- **RECIENTES / POPULARES** ---<br>
                11. Silvestre Dangond - Cásate Conmigo<br>
                12. Peter Manjarrés - Traga de Paseo<br>
                13. Felipe Peláez - El Amor Más Grande<br>
                14. Mono Zabaleta - La Dueña de la Tusa<br>
                15. Churo Díaz - La Santa<br>
                16. Elder Dayán Díaz - La Vallenata<br>
                17. Juancho de la Espriella - El Celoso<br>
                18. Jean Carlos Centeno - Tú Lloras<br>
                19. Jorge Celedón - Ay Hombe<br>
                20. Kvrass - Quédate Conmigo`;
            }
            // --- CUMBIA ARGENTINA ---
            else if (lowerText.includes('cumbia') && lowerText.includes('argentina')) {
                if (isAlbum) {
                    return `Aquí tienes 5 álbumes populares de Cumbia Argentina (Cumbia Santafesina/Villera):<br>
                    1. Gilda - Corazón Valiente<br>
                    2. Los Palmeras - A bailar!<br>
                    3. Damas Gratis - 10 años de oro<br>
                    4. Ráfaga - Imparables<br>
                    5. Leo Mattioli - Cuidado<br>`;
                }
                return `¡Claro! Aquí tienes 20 canciones esenciales de Cumbia Argentina (Mezcla de Éxitos y Recientes):<br>
                --- **CLÁSICOS / ÉXITOS** ---<br>
                1. Gilda - No Me Arrepiento de Este Amor<br>
                2. Los Palmeras - El Bombón Asesino<br>
                3. Damas Gratis - No Te Creas Tan Importante<br>
                4. Ráfaga - Una Cerveza<br>
                5. Antonio Ríos - Nunca Más<br>
                6. Leo Mattioli - Llorarás Más De Diez Veces<br>
                7. Yerba Brava - La Cumbia de los Trapos<br>
                8. Amar Azul - El Polvito del Amor<br>
                9. Sombras - La Ventanita<br>
                10. Walter Olmos - Amor De Adolescentes<br>
                --- **RECIENTES / POPULARES** ---<br>
                11. L-Gante - Cumbia 420 Pa' Los Negros<br>
                12. Ke Personajes - Un Finde (ft. Big One)<br>
                13. La K'onga - Te Mentiría<br>
                14. Luck Ra - La Morocha<br>
                15. Los Ángeles Azules & Nicki Nicole - Otra Noche<br>
                16. María Becerra - Ojalá<br>
                17. Dale Q' Va - Ya No Se Llama Amor<br>
                18. Q' Lokura - Miénteme<br>
                19. El Polaco - Deja de Llorar<br>
                20. Rodrigo - Soy Cordobés`;
            }
            // --- CARRANGA COLOMBIANA ---
            else if (lowerText.includes('carranga') || lowerText.includes('colombiana')) {
                if (isAlbum) {
                    return `Aquí tienes 5 álbumes de Carranga Colombiana:<br>
                    1. Jorge Velosa y Los Carrangueros - Guasca y Carranga<br>
                    2. Velosa y Los Carrangueros - Las Diez Carrangueras<br>
                    3. Los Doctores de la Carranga - El Viejito<br>
                    4. Los Káramo - Las Delicias de la Carranga<br>
                    5. San Miguelito - Las Canciones de la Tierra<br>`;
                }
                return `¡Claro! Aquí tienes 20 canciones esenciales de Carranga Colombiana (Mezcla de Éxitos y Clásicos):<br>
                --- **CLÁSICOS / ÉXITOS** ---<br>
                1. Jorge Velosa - La Cucharita<br>
                2. Jorge Velosa - El Baile del Corraleja<br>
                3. Los Carrangueros - Las Diez Carrangueras<br>
                4. El Viejito - Los Doctores de la Carranga<br>
                5. Los Hermanos Amaya - La Gallina Mellicera<br>
                6. Los Manguitos - El Cuchillo<br>
                7. Los Káramo - El Desquite<br>
                8. Los Pamperos - El Indio Sinuano<br>
                9. San Miguelito - La Música Carranguera<br>
                10. Los Del Campo - La Rosa de los Vientos<br>
                --- **RECIENTES / POPULARES** ---<br>
                11. Los Rolling Ruanas - El Diablo en el Botellón<br>
                12. Doctor Krápula - El Mico<br>
                13. Morat - Por Lo Que Reste De Vida (Versión Carranga)<br>
                14. Los Dotores de la Carranga - El Viejito (Nueva Versión)<br>
                15. San Miguelito - El Retorno de la Abeja<br>
                16. Jorge Velosa - La Múcura<br>
                17. Los Caminantes - La Vecina<br>
                18. La Carranga Sinfónica - Soy Campesino<br>
                19. Los Káramo - Las Delicias de la Carranga<br>
                20. Dueto de Antaño - El Campesino<br>`;
            }
            // --- ROCK EN ESPAÑOL ---
            else if (lowerText.includes('rock') && lowerText.includes('español')) {
                if (isAlbum) {
                    return `Aquí tienes 5 álbumes clásicos de Rock en Español:<br>
                    1. Soda Stereo - Canción Animal<br>
                    2. Héroes del Silencio - El Espíritu del Vino<br>
                    3. Caifanes - El Nervio del Volcán<br>
                    4. Los Fabulosos Cadillacs - Vasos Vacíos<br>
                    5. Maná - Dónde Jugarán los Niños?`;
                }
                return `¡Claro! Aquí tienes 20 canciones esenciales de Rock en Español (Mezcla de Éxitos y Recientes):<br>
                --- **CLÁSICOS / ÉXITOS** ---<br>
                1. Soda Stereo - De Música Ligera<br>
                2. Héroes del Silencio - Entre Dos Tierras<br>
                3. Caifanes - La Célula Que Explota<br>
                4. Los Fabulosos Cadillacs - Matador<br>
                5. Maná - Rayando el Sol<br>
                6. Andrés Calamaro - Flaca<br>
                7. Charly García - Demoliendo Hoteles<br>
                8. Fito Páez - Mariposa Tecknicolor<br>
                9. Café Tacvba - Eres<br>
                10. Enanitos Verdes - Lamento Boliviano<br>
                --- **RECIENTES / POPULARES** ---<br>
                11. Zoé - Azul<br>
                12. Babasónicos - Bye Bye<br>
                13. Mon Laferte - Tu Falta De Querer<br>
                14. Aterciopelados - Florecita Rockera<br>
                15. Gustavo Cerati - Crimen<br>
                16. León Larregui - Locos<br>
                17. Vetusta Morla - Consejo de Sabios<br>
                18. Love of Lesbian - Allí Donde Solíamos Gritar<br>
                19. Juanes - A Dios Le Pido<br>
                20. Cami - Querida Rosa`;
            }
            // --- ROCK EN INGLÉS ---
            else if (lowerText.includes('rock') && lowerText.includes('ingles')) {
                if (isAlbum) {
                    return `Aquí tienes 5 álbumes fundamentales de Rock en Inglés:<br>
                    1. The Beatles - Abbey Road<br>
                    2. Pink Floyd - The Dark Side of the Moon<br>
                    3. Led Zeppelin - Led Zeppelin IV<br>
                    4. Queen - A Night at the Opera<br>
                    5. Nirvana - Nevermind<br>`;
                }
                return `¡Claro! Aquí tienes 20 canciones esenciales de Rock en Inglés (Mezcla de Éxitos y Recientes):<br>
                --- **CLÁSICOS / ÉXITOS** ---<br>
                1. Queen - Bohemian Rhapsody<br>
                2. Led Zeppelin - Stairway to Heaven<br>
                3. Pink Floyd - Comfortably Numb<br>
                4. The Beatles - Hey Jude<br>
                5. Nirvana - Smells Like Teen Spirit<br>
                6. The Rolling Stones - Paint It Black<br>
                7. Jimi Hendrix - All Along the Watchtower<br>
                8. AC/DC - Back in Black<br>
                9. Guns N' Roses - Sweet Child O' Mine<br>
                10. Red Hot Chili Peppers - Under the Bridge<br>
                --- **RECIENTES / POPULARES** ---<br>
                11. Arctic Monkeys - Do I Wanna Know?<br>
                12. Foo Fighters - Shame Shame<br>
                13. Imagine Dragons - Radioactive<br>
                14. Muse - Starlight<br>
                15. Greta Van Fleet - Highway Tune<br>
                16. Tame Impala - The Less I Know The Better<br>
                17. Twenty One Pilots - Stressed Out<br>
                18. Maneskin - Beggin'<br>
                19. Paramore - This Is Why<br>
                20. The Killers - Mr. Brightside`;
            }
            // --- TRAP LATINO ---
            else if (lowerText.includes('trap') && (lowerText.includes('latino') || lowerText.includes('argentino') || lowerText.includes('dominicano'))) {
                if (isAlbum) {
                    return `Aquí tienes 5 álbumes clave de Trap Latino (Argentina y RD):<br>
                    1. Duki - Desde el Fin del Mundo (ARG)<br>
                    2. Eladio Carrión - Sauce Boyz 2 (PR/DOM)<br>
                    3. Khea - Trapicheo (ARG)<br>
                    4. Rochy RD - El Alcalde (DOM)<br>
                    5. Bizarrap - Bzrp Music Sessions, Vol. 50+<br>`;
                }
                 return `¡Claro! Aquí tienes 20 canciones esenciales de Trap Latino (Mezcla de Éxitos y Recientes):<br>
                --- **CLÁSICOS / ÉXITOS** ---<br>
                1. Bad Bunny - Soy Peor<br>
                2. Anuel AA - China<br>
                3. Ozuna - Te Vas<br>
                4. Duki - She Don't Give a F.O.<br>
                5. Khea - Loca (Remix)<br>
                6. Cazzu - Nada<br>
                7. Paulo Londra - Adán y Eva<br>
                8. Arcángel - La Ocasión<br>
                9. Eladio Carrión - Kemba Walker<br>
                10. J Balvin - Ginza (Trap Version)<br>
                --- **RECIENTES / POPULARES** ---<br>
                11. Bizarrap & Peso Pluma - Bzrp Music Sessions, Vol. 55<br>
                12. Karol G - Gato Malo<br>
                13. Tiago PZK - Piel<br>
                14. Trueno - Tierra Zanta<br>
                15. Young Miko - Lisa<br>
                16. Rochy RD - Coquito<br>
                17. Bryant Myers - Gan-Ga<br>
                18. Yailin La Más Viral - Narcisista<br>
                19. LIT killah - Flexin'<br>
                20. Rusherking - Antes de Ti`;
            }
            // --- DANCEHALL ---
            else if (lowerText.includes('dancehall')) {
                if (isAlbum) {
                    return `Aquí tienes 5 álbumes de Dancehall de artistas influyentes:<br>
                    1. Sean Paul - Dutty Rock<br>
                    2. Vybz Kartel - King of the Dancehall<br>
                    3. Shabba Ranks - X-tra Naked<br>
                    4. Yellowman - Mister Yellowman<br>
                    5. Beenie Man - Art and Life<br>`;
                }
                return `¡Claro! Aquí tienes 20 canciones esenciales de Dancehall (Mezcla de Éxitos y Recientes):<br>
                --- **CLÁSICOS / ÉXITOS** ---<br>
                1. Sean Paul - Get Busy<br>
                2. Vybz Kartel - Clarks<br>
                3. Shabba Ranks - Ting-A-Ling<br>
                4. Yellowman - Zungguzungguguzungguzeng<br>
                5. Beenie Man - Who Am I (Sim Simma)<br>
                6. Shaggy - It Wasn't Me<br>
                7. Busy Signal - Come Over (Missing You)<br>
                8. Mavado - Delilah<br>
                9. Elephant Man - Pon de River, Pon de Bank<br>
                10. Chaka Demus & Pliers - Murder She Wrote<br>
                --- **RECIENTES / POPULARES** ---<br>
                11. Shenseea - Lick<br>
                12. Koffee - Toast<br>
                13. Popcaan - Silence<br>
                14. Spice - Go Down Deh<br>
                15. Alkaline - City<br>
                16. Skillibeng - Crocodile Teeth<br>
                17. Masicka - Promise<br>
                18. Dexta Daps - Shabba Madda Pot<br>
                19. Jahshii - Cream Of The Crop<br>
                20. Ding Dong - Ravers Out`;
            }
            // --- BOLERO ---
            else if (lowerText.includes('bolero') || lowerText.includes('boleros')) {
                if (isAlbum) {
                    return `Aquí tienes 5 álbumes para escuchar grandes Boleros:<br>
                    1. Los Panchos - Cantan a México<br>
                    2. Armando Manzanero - Duetos<br>
                    3. José José - Secretos<br>
                    4. Lucho Gatica - Inolvidable<br>
                    5. Eydie Gormé & Los Panchos - Canta en Español<br>`;
                }
                return `¡Claro! Aquí tienes 20 canciones esenciales de Bolero (Mezcla de Éxitos y Clásicos):<br>
                --- **CLÁSICOS / ÉXITOS** ---<br>
                1. Los Panchos - Contigo Aprendí<br>
                2. Armando Manzanero - Somos Novios<br>
                3. José José - El Triste<br>
                4. Lucho Gatica - Sabor a Mí<br>
                5. Eydie Gormé - Piel Canela<br>
                6. Olga Guillot - Tú Me Acostumbraste<br>
                7. Trío Los Tres Reyes - El Reloj<br>
                8. Agustín Lara - Granada<br>
                9. Daniel Santos - Linda<br>
                10. Roberto Carlos - Detalles<br>
                --- **RECIENTES / POPULARES** ---<br>
                11. Mon Laferte - Si Tú Me Quisieras<br>
                12. Natalia Lafourcade - Hasta la Raíz<br>
                13. Luis Miguel - Sabor a Mí<br>
                14. Kany García - Alguien (Bolero)<br>
                15. Gaby Moreno - Bolero a la Vida<br>
                16. Manuel Mijares - Para Amarnos Más<br>
                17. Sin Bandera - Que Lloro<br>
                18. Carlos Rivera - Regrésame Mi Corazón<br>
                19. Ricardo Arjona - Señora de las Cuatro Décadas<br>
                20. Pablo Alborán - Solamente Tú`;
            }
            // --- MÚSICA POPULAR ---
            else if (lowerText.includes('popular') || lowerText.includes('cantina') || lowerText.includes('despecho')) {
                if (isAlbum) {
                    return `Aquí tienes 5 álbumes de Música Popular (o de Cantina):<br>
                    1. Darío Gómez - Nadie es Eterno<br>
                    2. Luis Alberto Posada - El Caballo y la Paloma<br>
                    3. Jhonny Rivera - El Solitario<br>
                    4. Alzate - Maldita Traición<br>
                    5. Vicente Fernández - Para Siempre<br>`;
                }
                return `¡Claro! Aquí tienes 20 canciones esenciales de Música Popular (Mezcla de Éxitos y Recientes):<br>
                --- **CLÁSICOS / ÉXITOS** ---<br>
                1. Darío Gómez - Nadie Es Eterno<br>
                2. Luis Alberto Posada - El Caballo y la Paloma<br>
                3. El Charrito Negro - Con la Tierra Encima<br>
                4. Jhonny Rivera - El Solitario<br>
                5. Alzate - Maldita Traición<br>
                6. Vicente Fernández - La Ley del Monte<br>
                7. Helenita Vargas - La Ronca de Oro<br>
                8. Pastor López - El Ausente<br>
                9. Rodolfo Aicardi - Cariñito<br>
                10. Galy Galiano - La Cita<br>
                --- **RECIENTES / POPULARES** ---<br>
                11. Jessi Uribe - Dulce Pecado<br>
                12. Paola Jara - Mala Mujer<br>
                13. Yeison Jiménez - Aventurero<br>
                14. Alan Ramírez - Qué Se Sienta<br>
                15. Francy - Lo Que Lleva La Vida<br>
                16. Pipe Bueno - No Voy a Morir<br>
                17. Luis Alfonso - Mi Enfermedad<br>
                18. El Andariego - El Amor Es Un Fantasma<br>
                19. Lady Yuliana - Fui Para Ti<br>
                20. Charrito Negro - No Neguemos Lo Que Somos`;
            }
            // --- MERENGUE ---
            else if (lowerText.includes('merengue')) {
                if (isAlbum) {
                    return `Aquí tienes 5 álbumes esenciales de Merengue:<br>
                    1. Juan Luis Guerra y 4.40 - Bachata Rosa<br>
                    2. Wilfrido Vargas - El Jardinero<br>
                    3. Fernando Villalona - El Mayimbe<br>
                    4. Los Hermanos Rosario - Bomba<br>
                    5. Eddy Herrera - Éxitos<br>`;
                }
                return `¡Claro! Aquí tienes 20 canciones esenciales de Merengue (Mezcla de Éxitos y Clásicos):<br>
                --- **CLÁSICOS / ÉXITOS** ---<br>
                1. Juan Luis Guerra - La Bilirrubina<br>
                2. Wilfrido Vargas - El Africano<br>
                3. Fernando Villalona - Tabaco y Ron<br>
                4. Los Hermanos Rosario - La Dueña del Swing<br>
                5. Eddy Herrera - Pegame Tu Vicio<br>
                6. Olga Tañón - Es Mentiroso<br>
                7. Sergio Vargas - La Ventanita<br>
                8. Rubby Pérez - Cuando El Amor Se Va<br>
                9. Jossie Esteban y la Patrulla 15 - El Baile del Perrito<br>
                10. Milly Quezada - Solo Contigo<br>
                --- **RECIENTES / POPULARES** ---<br>
                11. Juan Luis Guerra - Kitipun<br>
                12. Prince Royce - Darte un Beso (Merengue)<br>
                13. Hector Acosta "El Torito" - Me Llamada Mi Ex<br>
                14. Toño Rosario - Jenny<br>
                15. Manny Cruz - Sabes Enamorarme<br>
                16. Elvis Crespo - Suavemente<br>
                17. Rikarena - Te Dejé de Querer<br>
                18. Los Ilegales - La Morena<br>
                19. Chino y Nacho - Mi Niña Bonita (Merengue Remix)<br>
                20. Melina León - Un Hombre de Verdad`;
            }
            // --- BALADAS AMERICANAS ---
            else if (lowerText.includes('baladas') && lowerText.includes('americanas')) {
                if (isAlbum) {
                    return `Aquí tienes 5 álbumes de Baladas Americanas (Clásicas/Soft Rock):<br>
                    1. Whitney Houston - Whitney<br>
                    2. Lionel Richie - Can't Slow Down<br>
                    3. Celine Dion - Falling Into You<br>
                    4. Michael Bolton - Time, Love & Tenderness<br>
                    5. Elton John - Goodbye Yellow Brick Road<br>`;
                }
                return `¡Claro! Aquí tienes 20 canciones esenciales de Baladas Americanas (Mezcla de Éxitos y Clásicos):<br>
                --- **CLÁSICOS / ÉXITOS** ---<br>
                1. Whitney Houston - I Will Always Love You<br>
                2. Lionel Richie - Hello<br>
                3. Celine Dion - My Heart Will Go On<br>
                4. Michael Bolton - When a Man Loves a Woman<br>
                5. Elton John - Sacrifice<br>
                6. Mariah Carey - Hero<br>
                7. George Michael - Careless Whisper<br>
                8. Bryan Adams - Everything I Do (I Do It For You)<br>
                9. Foreigner - I Want to Know What Love Is<br>
                10. Aerosmith - I Don't Want to Miss a Thing<br>
                --- **RECIENTES / POPULARES** ---<br>
                11. Ed Sheeran - Perfect<br>
                12. Adele - Someone Like You<br>
                13. Lewis Capaldi - Someone You Loved<br>
                14. John Legend - All of Me<br>
                15. Sam Smith - Stay With Me<br>
                16. Lady Gaga & Bradley Cooper - Shallow<br>
                17. Shawn Mendes - Señorita<br>
                18. Billie Eilish - Ocean Eyes<br>
                19. The Weeknd - Save Your Tears<br>
                20. Olivia Rodrigo - Drivers License`;
            }
            // --- RAP LATINO/ESPAÑOL ---
            else if (lowerText.includes('rap') && lowerText.includes('latino')) {
                if (isAlbum) {
                    return `Aquí tienes 5 álbumes de Rap Latino influyentes:<br>
                    1. Calle 13 - Los De Atrás Vienen Conmigo<br>
                    2. Control Machete - Mucho Ojo<br>
                    3. Vico C - Aquel Que Había Muerto<br>
                    4. Canserbero - Vida<br>
                    5. Akapellah - Como Antes<br>`;
                }
                return `¡Claro! Aquí tienes 20 canciones esenciales de Rap Latino (Mezcla de Éxitos y Recientes):<br>
                --- **CLÁSICOS / ÉXITOS** ---<br>
                1. Vico C - La Recta Final<br>
                2. Control Machete - Comprendes Mendes<br>
                3. Calle 13 - Atrévete-te-te<br>
                4. Tego Calderón - Guasa Guasa<br>
                5. Canserbero - Es Épico<br>
                6. Orishas - A Lo Cubano<br>
                7. Cypress Hill - Insane in the Brain (Spanglish)<br>
                8. La Mala Rodríguez - Lujo Ibérico<br>
                9. Akapellah - Como Antes<br>
                10. Lápiz Conciente - Yo No Te Quiero Perder<br>
                --- **RECIENTES / POPULARES** ---<br>
                11. Trueno - Argentina<br>
                12. Bizarrap ft. Quevedo - Bzrp Music Sessions, Vol. 52<br>
                13. Duki - Goteo<br>
                14. Cazzu - Nena Trampa<br>
                15. Eladio Carrión - Mbappé<br>
                16. Khea - Como Le Digo<br>
                17. Rels B - A Mi<br>
                18. Santa Fe Klan - Debo Entender<br>
                19. Alemán - Grandes Ligas<br>
                20. Paulo Londra - Adán y Eva`;
            }
            // --- RAP EN INGLÉS ---
            else if (lowerText.includes('rap') && lowerText.includes('ingles')) {
                if (isAlbum) {
                    return `Aquí tienes 5 álbumes clásicos de Rap en Inglés:<br>
                    1. Dr. Dre - The Chronic<br>
                    2. The Notorious B.I.G. - Ready to Die<br>
                    3. Wu-Tang Clan - Enter the Wu-Tang (36 Chambers)<br>
                    4. Eminem - The Marshall Mathers LP<br>
                    5. Nas - Illmatic<br>`;
                }
                return `¡Claro! Aquí tienes 20 canciones esenciales de Rap en Inglés (Mezcla de Éxitos y Recientes):<br>
                --- **CLÁSICOS / ÉXITOS** ---<br>
                1. The Notorious B.I.G. - Juicy<br>
                2. Dr. Dre ft. Snoop Dogg - Nuthin' but a 'G' Thang<br>
                3. Wu-Tang Clan - C.R.E.A.M.<br>
                4. Nas - N.Y. State of Mind<br>
                5. Tupac - Changes<br>
                6. Eminem - Lose Yourself<br>
                7. Run-DMC - It's Tricky<br>
                8. A Tribe Called Quest - Can I Kick It?<br>
                9. Missy Elliott - Get Ur Freak On<br>
                10. Snoop Dogg - Gin and Juice<br>
                --- **RECIENTES / POPULARES** ---<br>
                11. Kendrick Lamar - HUMBLE.<br>
                12. Travis Scott - SICKO MODE<br>
                13. Drake - God's Plan<br>
                14. Lil Nas X - Industry Baby<br>
                15. J. Cole - MIDDLE CHILD<br>
                16. Cardi B - WAP<br>
                17. Future - Mask Off<br>
                18. Megan Thee Stallion - Savage<br>
                19. Nicki Minaj - Super Bass<br>
                20. Post Malone - Sunflower`;
            }
            // --- HIP HOP ---
            else if (lowerText.includes('hip hop')) {
                if (isAlbum) {
                    return `Aquí tienes 5 álbumes que definen el Hip Hop (incluyendo los '90s dorados):<br>
                    1. A Tribe Called Quest - Midnight Marauders<br>
                    2. Kendrick Lamar - good kid, m.A.A.d city<br>
                    3. Lauryn Hill - The Miseducation of Lauryn Hill<br>
                    4. Outkast - Aquemini<br>
                    5. Public Enemy - It Takes a Nation of Millions to Hold Us Back<br>`;
                }
                return `¡Claro! Aquí tienes 20 canciones esenciales de Hip Hop (Mezcla de Éxitos y Clásicos):<br>
                --- **CLÁSICOS / ÉXITOS** ---<br>
                1. Public Enemy - Fight The Power<br>
                2. Grandmaster Flash - The Message<br>
                3. Sugarhill Gang - Rapper's Delight<br>
                4. Run-DMC - Walk This Way<br>
                5. N.W.A - Straight Outta Compton<br>
                6. Beastie Boys - Sabotage<br>
                7. A Tribe Called Quest - Can I Kick It?<br>
                8. Gang Starr - Mass Appeal<br>
                9. Mos Def - Ms. Fat Booty<br>
                10. De La Soul - Me Myself and I<br>
                --- **RECIENTES / POPULARES** ---<br>
                11. Childish Gambino - This Is America<br>
                12. Lizzo - Good As Hell<br>
                13. Doja Cat - Kiss Me More<br>
                14. DaBaby - ROCKSTAR<br>
                15. Polo G - Rapstar<br>
                16. Lil Durk - Backdoor<br>
                17. Pop Smoke - Dior<br>
                18. Jack Harlow - First Class<br>
                19. Tyler, The Creator - Earfquake<br>
                20. Moneybagg Yo - Said Sum`;
            }
            // --- POP GLOBAL ---
            else if (lowerText.includes('pop')) {
                if (isAlbum) {
                    return `Aquí tienes 5 álbumes de Pop Global (General):<br>
                    1. Michael Jackson - Thriller<br>
                    2. Madonna - Like a Prayer<br>
                    3. Taylor Swift - 1989 (Taylor's Version)<br>
                    4. Adele - 21<br>
                    5. Beyoncé - Renaissance<br>`;
                }
                 return `¡Claro! Aquí tienes 20 canciones esenciales de Pop Global (Mezcla de Éxitos y Recientes):<br>
                --- **CLÁSICOS / ÉXITOS** ---<br>
                1. Michael Jackson - Billie Jean<br>
                2. Madonna - Like a Virgin<br>
                3. Britney Spears - ...Baby One More Time<br>
                4. Prince - Purple Rain<br>
                5. ABBA - Dancing Queen<br>
                6. Wham! - Wake Me Up Before You Go-Go<br>
                7. Queen - Don't Stop Me Now<br>
                8. Cher - Believe<br>
                9. Spice Girls - Wannabe<br>
                10. Backstreet Boys - I Want It That Way<br>
                --- **RECIENTES / POPULARES** ---<br>
                11. Taylor Swift - Cruel Summer<br>
                12. Dua Lipa - Levitating<br>
                13. Harry Styles - Watermelon Sugar<br>
                14. Ariana Grande - Thank U, Next<br>
                15. Billie Eilish - Bad Guy<br>
                16. Olivia Rodrigo - Good 4 U<br>
                17. The Weeknd - Blinding Lights<br>
                18. Doja Cat - Say So<br>
                19. BTS - Dynamite<br>
                20. Lizzo - About Damn Time`;
            }
            
            // Respuesta por defecto si el usuario solo dice "música" o "canciones" sin género
             return `¡Me encanta la música! ¿Qué género te apetece hoy? Intenta con **"Corridos"**, **"Reguetón"**, **"Salsa"**, o **"Rock en español"**.<br>
             Si quieres álbumes, añade la palabra **"álbumes"** (Ej: "álbumes de Corridos").`;
        }

        // ==========================================
        // 1. TERROR / MIEDO (Lógica de Películas existente)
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
            8. Atrapado sin Salida (One Fley Over the Cuckoo's Nest)<br>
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
        
        else if (lowerText.includes('gracias') || lowerText.includes('adiós')) {
            return `¡Ha sido un placer ayudarte! Que tengas un gran día de entretenimiento.`;
        }
        
        // Respuesta por defecto si no se encuentra NINGUNA coincidencia de palabras clave.
        return `Disculpa, aún estoy aprendiendo sobre ese tema. Por favor, sé más específico. Puedes preguntar por:
        - Películas: "acción reciente" o "terror sagas".
        - Música: **"Corridos"**, **"Reguetón"**, **"Rock en español"**, o **"Pop"**.`;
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