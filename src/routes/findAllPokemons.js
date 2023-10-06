const { Pokemon } = require("../db/sequelize")

module.exports = (app) => {
  app.get("/api/v1/pokemons", (req, res) => {
    Pokemon.findAll().then((pokemons) => {
      message = `Nous avons trouve ${pokemons.length} pokemons`
      res.json({ message, data: pokemons})
    }) 
  })
}