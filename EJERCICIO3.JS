function paso1() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("paso1");
            resolve(5);
        }, 3000); 
    });
}

function paso2(numero) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const resultado = numero + 4;
            console.log(`sumando 4 al numero ${numero}, resultado = ${resultado}`);
            resolve(resultado);
        }, 20000); 
    });
}

function paso3(numero) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const resultado = numero * 2;
            console.log(`multiplicando por 2 al numero ${numero}, resultado = ${resultado}`);
            resolve(resultado);
        }, 20000); 
    });
}


paso1()
    .then(numero => {
        return paso2(numero);
    })
    .then(numerosumado4 => {
        return paso3(numerosumado4);
    })
    .then(numeromultiplicado3 => {
        console.log(`Resultado final: ${numeromultiplicado3}`);
    })
    .catch(error => {
        console.log("Ocurrió un error:", error);
    });
