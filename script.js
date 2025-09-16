

// Fake API Pokemon
const pokemons = [
  { nome: "Bulbasaur", tipo: "planta", nivel: 5 },
  { nome: "Charmander", tipo: "fogo", nivel: 8 },
  { nome: "Squirtle", tipo: "agua", nivel: 7 },
  { nome: "Pikachu", tipo: "eletrico", nivel: 25 }
];

// Pegar o ID da div da lista de pokemons
const lista = document.getElementById("lista-pokemon")

pokemons.forEach(poke => {
  const card = document.createElement("div")

  card.classList.add("card")

  const tipoPokemon = poke.tipo

  card.classList.add(tipoPokemon)


  card.innerHTML = `
    <h2>${poke.nome}</h2>
    <p>tipo: ${poke.tipo}</p>
    <p>level: ${poke.nivel}</p>
  `

  lista.appendChild(card)


})
