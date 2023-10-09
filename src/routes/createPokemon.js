const { Pokemon } = require("../db/sequelize")

module.exports = (app) => {
  app.post("/api/v1/pokemons/", (req, res) => {
    Pokemon.create(req.body)
    .then((pokemon) => {
      message = `Nous avons cree ${pokemon.name} `
      res.json({ message, data: pokemon })
    })
    .catch((error)=>{
      message = `Nous n'avons pas pus cree ce pokemon, ressayer Plus tard.`
      res.status(500).json({ message })
    })
  })
}