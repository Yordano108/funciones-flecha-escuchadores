const NUM1 = document.getElementById("num1");
const NUM2 = document.getElementById("num2");
const RESULTADO = document.getElementById("resultado");
const BTN_COMPARAR = document.getElementById("btn-comparar");

const comparar = () => {
    const n1 = parseInt(NUM1.value);
    const n2 = parseInt(NUM2.value);

    if (n1 > n2) {
        RESULTADO.innerText = `El número mayor es: ${n1}`;
    } else if (n2 > n1) {
        RESULTADO.innerText = `El número mayor es: ${n2}`;
    } else {
        RESULTADO.innerText = `¡Ambos números son iguales!`;
    }
};

BTN_COMPARAR.addEventListener("click", comparar);
