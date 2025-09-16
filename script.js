const pokemons = [
  { nome: "Bulbasaur", tipo: "Planta", nivel: 5 },
  { nome: "Charmander", tipo: "Fogo", nivel: 8 },
  { nome: "Squirtle", tipo: "Água", nivel: 7 },
  { nome: "Pikachu", tipo: "Elétrico", nivel: 25 }
];

const lista = document.getElementById("lista-pokemon");

pokemons.forEach(poke => {
  const card = document.createElement("div");
  card.classList.add("card");

  // Normaliza o tipo para classe CSS (sem acentos e minúsculo)
  const tipoClasse = poke.tipo.normalize("NFD")
                               .replace(/[\u0300-\u036f]/g, "")
                               .toLowerCase();
  card.classList.add(tipoClasse);

  card.innerHTML = `
    <h2>${poke.nome}</h2>
    <p>Tipo: ${poke.tipo}</p>
    <p>Nível: ${poke.nivel}</p>
  `;
  lista.appendChild(card);
});
