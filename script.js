const btnBuscar =document.getWlwmwntByid('btnBuscar');
const campoBusca = document.getElementById ('campoBusca');
const resultadoArea = document.getElementById('resultado');
const msgErro =document.getElementById('mdgErro');

function realizarBusca (){

    const nome = campoBusca.Value.tolowercase().trim();
    if (nome === ""){
        alert("por favor, digite um nome, seu merme!");
        return;
    }


    const url = `https://pokeapi.co/api/v2/pokemon${nome}`;

    fetch(url)
         .then(response =>{
             if(!response =>.ok){
                 throw new Error ('pokemon inexistente');

        }
        return response.json(); 
        })
        .then(data =>{
            msgErro.classList.add('d-nome')
        })


        document.getElementById('pokemon').textContent =date.name;
        document.getElementById('pokeid').textContent =date.id;
        document.getElementById('pokeAltura') textContent =data.height;
        document.getElementById('pokepeso').textContent = data.weight;
         document.getElementById('pokeTipo').textContent = date.types(0).type.name;
         document.getElementById('pokeImg').Src = data.prites.front_default;
        
        
}