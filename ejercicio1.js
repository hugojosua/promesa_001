function esperarnsegundos() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("2 segundos");
        }, 2000); 
    });
}

esperarnsegundos()
    .then(mensajito => {
        console.log(mensajito); 
    });

console.log("ya termine"); 
