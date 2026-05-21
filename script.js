// document.getElementById("btnAdicionar")
// document.querySelector("#btnAdicionar")

const btn = document.querySelector("#btnAdicionar");
const input = document.querySelector("#inputTexto");
const resultado = document.querySelector("#resultado");
const listaFilmes = document.querySelector("#listaFilmes");
// const protege a variável

//criando Array no JS
let filmes = ["As branquelas" , "Interstellar" , "Star Wars"]
console.log(filmes[1])

filmes[2] = "Harry Potter" // Atualiza uma array

filmes.push("Carros 3") // Adiciona no fim do array
filmes.unshift("Mulan") // Adiciona no começo do array

//CREATE do CRUD
btn.addEventListener("click", function clicar () { //clicar () está vazio, porque não tem parâmetro
    // alert("Clicou!");

    let texto = input.value; 
    // resultado.textContent     //textContent = texto sem formatação 
    // resultado.innerHTML = `<b>${texto}</b>`//innerHTML = HTML dentro 

    filmes.push(texto);
    input.value = "" //limpa o campo após clicar em adicionar
    // console.log(filmes)

    renderizar()
})

// READ do CRUD
function renderizar() {

    listaFilmes.innerHTML = "" 

    filmes.forEach(function pegarFilmes (elementoAtual, indice){ //forEach cria um loop
        let itemLista = document.createElement ("li")
        itemLista.textContent = elementoAtual
    // elementoAtual = conteúdo de cada posição ad array
        listaFilmes.append(itemLista); // append vai adicionar 1 item dentro dalistaFilmes

        let btnEditar = document.createElement("button")
        btnEditar.textContent = "Editar"
        btnEditar.addEventListener ("click", function clicar(){
            alert("Editou");
        })
        listaFilmes.append(btnEditar)
    })
        
}
renderizar() //chamando a função 'function renderizar()'

// O React carrega pedaços de um site 



