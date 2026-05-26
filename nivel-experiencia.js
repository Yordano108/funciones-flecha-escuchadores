const INPUT_NOMBRE = document.getElementById("nombre");
const INPUT_ANIOS = document.getElementById("anios");
const RESULTADO = document.getElementById("resultado");
const BTN_CALCULAR = document.getElementById("btn-calcular");

const calcular = () => {
    const nombre = INPUT_NOMBRE.value;
    const anios = parseInt(INPUT_ANIOS.value);

    if (nombre.trim() === "" || isNaN(anios)) {
        RESULTADO.innerText = "Por favor, completa ambos campos correctamente.";
        return;
    }

    let nivel = "";

    if (anios < 2) {
        nivel = "Principiante";
    } else if (anios >= 2 && anios <= 4) {
        nivel = "Intermedio";
    } else if (anios > 4 && anios <= 7) {
        nivel = "Avanzado";
    } else if (anios > 7 && anios <= 10) {
        nivel = "Experto";
    } else {
        nivel = "Gurú";
    }

    RESULTADO.innerText = `Hola ${nombre}, tu nivel es: ${nivel}`;
};

BTN_CALCULAR.addEventListener("click", calcular);
