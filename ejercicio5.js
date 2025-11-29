function obtenerusuario() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("usuario obtenido");
        }, 10000); // 10 segundos de espera
    });
}

function obtenerpost() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("post obtenido");
        }, 2000); // 2 segundos de espera
    });
}

function obtenercomentario() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("comentario obtenido");
        }, 3000); // 3 segundos de espera
    });
}

// Usando Promise.all para esperar todos los datos
Promise.all([obtenerusuario(), obtenerpost(), obtenercomentario()])
    .then(finalresult => {
        console.log(`Todos los datos obtenidos: ${finalresult[0]}, ${finalresult[1]}, ${finalresult[2]}`);
    })
    .catch(error => {
        console.log("Error al obtener los datos: ", error);
    });

// Usando Promise.race para obtener el primer dato que llega
Promise.race([obtenerusuario(), obtenerpost(), obtenercomentario()])
    .then(primerresultado => {
        console.log(`El primer dato obtenido es: ${primerresultado}`);
    })
    .catch(error => {
        console.log("Error en la carrera: ", error);
    });
