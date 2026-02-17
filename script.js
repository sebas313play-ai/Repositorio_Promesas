
const usuarios = [
    { id: 1, nombre: "Juan Pérez", email: "juan@gmail.com" },
    { id: 2, nombre: "Ana Gómez", email: "ana@gmail.com" },
    { id: 3, nombre: "Carlos Ruiz", email: "carlos@gmail.com" },
    { id: 4, nombre: "Juan Sebastian", email: "juansebastian@gmail.com" },
    { id: 5, nombre: "Sofia Restrepo", email: "sofiarestrepo@gmail.com" },
];



function buscarUsuario(id) {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            const usuario = usuarios.find(user => user.id === id);

            if (usuario) {
                resolve(usuario);
            } else {
                reject("Usuario no encontrado");
            }

        }, 2000);
    });

}



const input = document.getElementById("userId");
const boton = document.getElementById("searchBtn");
const resultado = document.getElementById("result");



boton.addEventListener("click", () => {

    const id = Number(input.value);

    if (!id) {
        resultado.innerHTML = "<p class='error'>Por favor ingresa un ID válido</p>";
        return;
    }


    resultado.innerHTML = "<p class='loading'>Cargando usuario...</p>";


    buscarUsuario(id)
        .then(usuario => {

            resultado.innerHTML = `
                <div class="success">
                    <h3>Usuario encontrado ✅</h3>
                    <p><strong>ID:</strong> ${usuario.id}</p>
                    <p><strong>Nombre:</strong> ${usuario.nombre}</p>
                    <p><strong>Email:</strong> ${usuario.email}</p>
                </div>
            `;
        })
        .catch(error => {

            resultado.innerHTML = `<p class='error'>${error}</p>`;

        })
        .finally(() => {

            console.log("Búsqueda finalizada");

        });

});
