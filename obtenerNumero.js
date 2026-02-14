function obtenerNumero() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(10);
        }, 2000);
    });
}

function multiplicarPorDos(numero) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(numero * 2);
        }, 2000);
    });
}


obtenerNumero()
    .then((numero) => {
        console.log("Número obtenido:", numero);
        return multiplicarPorDos(numero);
    })
    .then((resultado) => {
        console.log("Resultado final:", resultado);
    })
    .catch((error) => {
        console.log("Error:", error);
    });
