const { Pokemon } = require("../db/sequelize")
const auth = require('../../auth/auth')

module.exports = (app) => {
  app.get("/api/v1/pokemons", auth, (req, res) => {
    Pokemon.findAll()
    .then((pokemons) => {
      message = `Nous avons trouve ${pokemons.length} pokemons`
      res.json({ message, data: pokemons})
    })
    .catch((error)=>{
      message = `Nous n'avons pas pus recuperer la liste des pokemons, ressayer Plus tard.`
      res.status(500).json({ message })
    })
  })
}