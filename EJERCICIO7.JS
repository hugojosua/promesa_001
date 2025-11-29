const baseurl = "https://pokeapi.co/api/v2/pokemon/"


async function makecall(url){
    try {
        const response = await fetch (url)

        const status = response.status
        if (status != 200){
            throw new Error ('Error en la llamada ${status}')
        }    
        return response.json()
         
    } catch (error) {
        console.log (error.messange)
    }
}

async function verpokemon(nombrepokemon){
    const respuesta = await makecall (baseurl + nombrepokemon)

    console.log (respuesta)
}
verpokemon ("pikachu")