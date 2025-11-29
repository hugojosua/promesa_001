function verificaredad(edad) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (edad >= 18) {
                resolve("Permitido");
            } else {
                reject("Eres muy joven");
            }
        }, 3000); 
    });
}

console.log("prueba");

verificaredad(18)
    .then(mensaje => console.log(mensaje)) 
    .catch(error => console.log(`ERROR MANEJO: ${error}`)); 

verificaredad(15)
    .then(mensaje => console.log(mensaje)) 
    .catch(error => console.log(`ERROR MANEJO: ${error}`)); 
