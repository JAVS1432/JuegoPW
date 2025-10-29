document.addEventListener('DOMContentLoaded', () => {

    // 0 = Camino, 1 = Muro, 2 = Jugador, 3 = Meta
    const niveles = [
        // Nivel 1
        [
            [1, 1, 1, 1, 1, 1, 1, 1],
            [1, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 1, 0, 1, 1, 0, 1],
            [1, 0, 0, 0, 1, 3, 0, 1],
            [1, 0, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1]
        ],
        // Nivel 2
        [
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 2, 0, 1, 0, 0, 0, 0, 3, 1],
            [1, 0, 0, 1, 0, 1, 1, 1, 0, 1],
            [1, 0, 1, 1, 0, 1, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 1, 0, 1, 1, 1],
            [1, 1, 1, 1, 0, 1, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 1, 1, 1, 0, 1],
            [1, 0, 1, 1, 1, 1, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
        ],
        // Nivel 3
        [
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1],
            [1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1],
            [1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1],
            [1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1],
            [1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
            [1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 3, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
        ],
        //nivel 4
        [
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 2, 1],
            [1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1],
            [1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1],
            [1, 0, 1, 0, 1, 1, 0, 0, 0, 1, 0, 1],
            [1, 0, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1],
            [1, 0, 1, 0, 1, 0, 1, 1, 0, 0, 0, 1],
            [1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 1, 1],
            [1, 3, 1, 0, 0, 0, 1, 0, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
        ],
        //nivel 5
        [
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
            [1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1],
            [1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 1],
            [1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1],
            [1, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1],
            [1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
            [1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1],
            [1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1],
            [1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 1],
            [1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0, 0, 3, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
        ],
    ];

    
    const TAMANO_CELDA = 30; // 30x30 por celda
    const COLORES = {
        muro: '#333',
        camino: '#fff',
        jugador: '#3498db',
        meta: '#2ecc71'

    };

    
    let nivelActual = 0;
    let posJugador = { x: 0, y: 0 };
    let laberinto = [];


    const musicaFondo = new Audio('musica-fondo.mp3');
    
    musicaFondo.loop = true;
    
    let musicaIniciada = false;


    // --- Elementos del DOM cahtito
    const lienzo = document.getElementById('lienzo-laberinto');
    const ctx = lienzo.getContext('2d'); // "Contexto": la herramienta para dibujar en 2D
    const visorNivel = document.getElementById('nivel-actual');
    const visorMensaje = document.getElementById('mensaje');

    
    function cargarNivel() {
        laberinto = JSON.parse(JSON.stringify(niveles[nivelActual]));

        //actualiza el nivel
        visorNivel.textContent = `Nivel: ${nivelActual + 1}`;
        visorMensaje.textContent = 'Usa las flechas (↑ ↓ ← →) para moverte.';
        visorMensaje.classList.remove('mensaje-victoria');

        // Ajustar el tamaño del canvas al tamaño del laberinto
        const filas = laberinto.length;
        const columnas = laberinto[0].length;
        lienzo.width = columnas * TAMANO_CELDA;
        lienzo.height = filas * TAMANO_CELDA;

        //busca al jugador en el inicio
        for (let y = 0; y < filas; y++) {
            for (let x = 0; x < columnas; x++) {
                if (laberinto[y][x] === 2) {
                    posJugador = { x, y };
                    break;
                }
            }
        }

        
        dibujarLaberinto();
    }

   //cada mov se llama
    function dibujarLaberinto() {
        
        ctx.clearRect(0, 0, lienzo.width, lienzo.height);

        // 2. Recorrer el array del laberinto y dibujar cada celda
        for (let y = 0; y < laberinto.length; y++) {
            for (let x = 0; x < laberinto[y].length; x++) {
                const valorCelda = laberinto[y][x];
                const posX = x * TAMANO_CELDA;
                const posY = y * TAMANO_CELDA;

                // Dibujar el fondo 
                switch (valorCelda) {
                    case 1: 
                        ctx.fillStyle = COLORES.muro;
                        ctx.fillRect(posX, posY, TAMANO_CELDA, TAMANO_CELDA);
                        break;
                    case 3: 
                        ctx.fillStyle = COLORES.meta;
                        ctx.fillRect(posX, posY, TAMANO_CELDA, TAMANO_CELDA);
                        break;
                    case 0: 
                    case 2: 
                        ctx.fillStyle = COLORES.camino;
                        ctx.fillRect(posX, posY, TAMANO_CELDA, TAMANO_CELDA);
                        break;
                }

                
                if (valorCelda === 2) {
                    ctx.fillStyle = COLORES.jugador;
                    ctx.beginPath();
                    //chatito
                    ctx.arc(
                        posX + TAMANO_CELDA / 2, // centro X
                        posY + TAMANO_CELDA / 2, // centro Y
                        TAMANO_CELDA * 0.4,      // radio (40% de la celda)
                        0,                       // 0 grados
                        Math.PI * 2              // 360 grados
                    );
                    ctx.fill(); //rellena jugador
                }
            }
        }
    }

 
    function moverJugador(dx, dy) {
        if (nivelActual >= niveles.length) return; 

        const nuevaX = posJugador.x + dx;
        const nuevaY = posJugador.y + dy;

        // muros y limite
        if (nuevaY < 0 || nuevaY >= laberinto.length || 
            nuevaX < 0 || nuevaX >= laberinto[0].length ||
            laberinto[nuevaY][nuevaX] === 1) {
            return; // No se puede mover
        }

        
        if (laberinto[nuevaY][nuevaX] === 3) {
            ganarNivel();
            return;
        }

        //anterior vuelve a camino
        laberinto[posJugador.y][posJugador.x] = 0;
        
        //actualiza pos
        posJugador = { x: nuevaX, y: nuevaY };

        //donde esta se marca como 2
        laberinto[posJugador.y][posJugador.x] = 2;

        dibujarLaberinto();
    }

    function ganarNivel() {
        nivelActual++;
        if (nivelActual < niveles.length) {
            visorMensaje.textContent = `¡Nivel ${nivelActual} superado!`;
            setTimeout(cargarNivel, 1000); 
        } else {
            visorMensaje.textContent = '¡Felicidades! ¡Has ganado el juego!';
            visorMensaje.classList.add('mensaje-victoria');
        }
    }


    function manejarTeclaPresionada(e) {

        if (!musicaIniciada) {
            musicaFondo.play(); 
            musicaIniciada = true; 
        }
       
        switch (e.key) {
            case 'ArrowUp':
                moverJugador(0, -1);
                break;
            case 'ArrowDown':
                moverJugador(0, 1);
                break;
            case 'ArrowLeft':
                moverJugador(-1, 0);
                break;
            case 'ArrowRight':
                moverJugador(1, 0);
                break;
        }
    }


 
    function iniciarJuego() {
        nivelActual = 0;
        cargarNivel(); // empieza 0
        document.addEventListener('keydown', manejarTeclaPresionada);
    }

    iniciarJuego();
});





