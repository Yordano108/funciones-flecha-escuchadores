const PLATO = document.getElementById("plato");
const VEGETARIANO = document.getElementById("vegetariano");
const GLUTEN = document.getElementById("gluten");
const LACTOSA = document.getElementById("lactosa");
const RESULTADO = document.getElementById("resultado");
const BTN_VERIFICAR = document.getElementById("btn-verificar");

const verificarPedido = () => {
    let platoSeleccionado = PLATO.value;
    let esVegetariano = VEGETARIANO.checked;
    let tieneGluten = GLUTEN.checked;
    let tieneLactosa = LACTOSA.checked;

    if (platoSeleccionado === `carne` && esVegetariano) {
        RESULTADO.innerText = `Usted no puede comer este plato.`;
    } else if (platoSeleccionado === `pasta` && tieneGluten) {
        RESULTADO.innerText = `Usted no puede comer este plato.`;
    } else if (platoSeleccionado === `risotto` && tieneLactosa) {
        RESULTADO.innerText = `Usted no puede comer este plato.`;
    } else {
        RESULTADO.innerText = `Perfecto, pedido correcto.`;
    }
};

BTN_VERIFICAR.addEventListener("click", verificarPedido);
