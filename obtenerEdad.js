function obtenerEdad() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(17);
        }, 2000);
    });
}

function verificarMayorDeEdad(edad) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (edad >= 18) {
                resolve("Eres mayor de edad");
            } else {
                reject("Eres menor de edad");
            }
        }, 2000);
    });
}


obtenerEdad()
    .then((edad) => {
        console.log("Edad obtenida:", edad);
        return verificarMayorDeEdad(edad);
    })
    .then((mensaje) => {
        console.log(mensaje);
    })
    .catch((error) => {
        console.log("Error:", error);
    });
