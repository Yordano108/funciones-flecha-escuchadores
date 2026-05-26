const PALABRA = document.getElementById("palabra");
const RESULTADO = document.getElementById("resultado");
const BTN_ANALIZAR = document.getElementById("btn-analizar");

const analizarPalabra = () => {
    let pb = PALABRA.value;

    let palabra = pb.toUpperCase();
    let n = palabra.length;
    let inicial = palabra[0];

    const condicionH = inicial === "H" && n === 9;
    const condicionP = inicial === "P" && n === 5;

    if (condicionH || condicionP) {
        RESULTADO.innerText = `¡"${pb}" es hermosa!`;
    } else {
        RESULTADO.innerText = `"${pb}" no es bonita`;
    }
};

BTN_ANALIZAR.addEventListener("click", analizarPalabra);
