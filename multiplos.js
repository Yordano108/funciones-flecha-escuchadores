const DIVIDENDO = document.getElementById("dividendo");
const DIVISOR = document.getElementById("divisor");
const RESULTADO = document.getElementById("resultado");
const BTN_CALCULAR = document.getElementById("btn-calcular");

const calcular = () => {
    const dividendo = parseInt(DIVIDENDO.value);
    const divisor = parseInt(DIVISOR.value);

    if (divisor < 2 || divisor > 7) {
        RESULTADO.innerText = `El divisor tiene que estar entre 2 y 7`;
    } else if (isNaN(dividendo) || isNaN(divisor)) {
        RESULTADO.innerText = `Por favor, introduce ambos números`;
    } else if (dividendo % divisor === 0) {
        RESULTADO.innerText = `${dividendo} es múltiplo de ${divisor}`;
    } else {
        const resto = dividendo % divisor;
        RESULTADO.innerText = `No, ${dividendo} no es múltiplo de ${divisor} (sobra ${resto})`;
    }
};

BTN_CALCULAR.addEventListener("click", calcular);
