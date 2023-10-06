const { Pokemon } = require("../db/sequelize")

module.exports = (app) => {
  app.delete("/api/v1/pokemons/:id", (req, res) => {
    const id = req.params.id
    Pokemon.findByPk(id).then((pokemon) => {
      const pokemonDeleted = pokemon
      Pokemon.destroy({ where: {id: pokemon.id }})
      .then( () => {
        message = `Nous avons supprime ${pokemonDeleted.name} `
        res.json({ message, data: pokemonDeleted })
      })
    })
  })
}