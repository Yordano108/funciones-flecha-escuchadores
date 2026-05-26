const NUMERO = document.getElementById("numero");
const RESULTADO = document.getElementById("resultado");
const BTN_CONVERTIR = document.getElementById("btn-convertir");

const NUMEROS_LETRAS = [
    "Cero",
    "Uno",
    "Dos",
    "Tres",
    "Cuatro",
    "Cinco",
    "Seis",
    "Siete",
    "Ocho",
    "Nueve",
    "Diez",
];

const convertir = () => {
    let valor = parseInt(NUMERO.value);

    if (isNaN(valor) || valor < 0 || valor > 10) {
        RESULTADO.innerText = `Introduce un número del 0 al 10`;
        return;
    }

    const equivalente = NUMEROS_LETRAS[valor];

    RESULTADO.innerText = `El número es el ${equivalente}`;
};

BTN_CONVERTIR.addEventListener("click", convertir);
