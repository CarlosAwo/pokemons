const { Pokemon } = require("../db/sequelize")

module.exports = (app) => {
  app.get("/api/v1/pokemons/:id", (req, res) => {
    const id = req.params.id
    Pokemon.findByPk(id).then((pokemon) => {
      message = `Nous avons trouve ${pokemon.name} `
      res.json({ message, data: pokemon })
    })
  })
}