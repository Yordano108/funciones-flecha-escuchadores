const ELECCION = document.getElementById("eleccion");
const RESULTADO = document.getElementById("resultado");
const BTN_JUGAR = document.getElementById("btn-jugar");

const jugar = () => {
    let usuario = parseInt(ELECCION.value);

    if (usuario < 1 || usuario > 3 || isNaN(usuario)) {
        RESULTADO.innerText = "Entiendo que no quieres jugar. Adiós";
    } else {
        const ordenador = Math.floor(Math.random() * 3) + 1;

        let opciones = {
            1: "piedra",
            2: "papel",
            3: "tijera",
        };

        const textoUsuario = opciones[usuario];
        const textoOrdenador = opciones[ordenador];

        let mensajeFinal = `Yo ${textoOrdenador} y tú ${textoUsuario}. `;

        if (usuario === ordenador) {
            mensajeFinal += "¡Es un empate!";
        } else if (
            (usuario === 1 && ordenador === 3) ||
            (usuario === 2 && ordenador === 1) ||
            (usuario === 3 && ordenador === 2)
        ) {
            mensajeFinal += "¡Has ganado!";
        } else {
            mensajeFinal += "¡He ganado!";
        }
        RESULTADO.innerText = mensajeFinal;
    }
};

BTN_JUGAR.addEventListener("click", jugar);
