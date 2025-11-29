function dividir(a, b){
    return new Promise((resolve, reject) =>{
        setTimeout(() => {
            if (b =0){
                reject("no se puede dividir")

            }
        }, 2000);
    })
}

dividir(100, 5)
.then(resultado => {
    console.log('1 rael resultado es ${resultado}')
    return dividir(4, 0)
})
.then(resultado => {
    console.log('2da el resultado es ${resultado}')
    return dividir(4, 2)
})