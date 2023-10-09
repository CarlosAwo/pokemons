const { Pokemon } = require("../db/sequelize")

module.exports = (app) => {
  app.get("/api/v1/pokemons/:id", (req, res) => {
    const id = req.params.id
    Pokemon.findByPk(id)
    .then((pokemon) => {
      if (pokemon == null){
        message = `Nous n'avons pas pu trouve ce pokemon`
        return res.status(404).json({ message })
      }
      message = `Nous avons trouve ${pokemon.name} `
      res.json({ message, data: pokemon })
    })
    .catch((error)=>{
      message = `Nous n'avons pas pus trouve ce pokemon, ressayer Plus tard.`
      res.status(500).json({ message })
    })
  })
}