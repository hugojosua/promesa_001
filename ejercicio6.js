function obtenerdatos() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({
                mensaje: "datos obtenidos",
                timestamp: Date.now()
            });
        }, 2000);
    });
}           

function obtenerdatoserroneos() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({
                mensaje: "datos obtenidos erroneos",
                timestamp: Date.now()
            });
        }, 2000);
    });
}

async function procesardatos() {
    const datos = await obtenerdatos();
    console.log(`Mensaje: ${datos.mensaje}`);

    try {
        const datosErroneos = await obtenerdatoserroneos();
        console.log(`Mensaje: ${datosErroneos.mensaje}`);
    } catch (error) {
        console.log("Error al obtener los datos: " + error);
    }   

    console.log("Proceso finalizado");
}

procesardatos();
