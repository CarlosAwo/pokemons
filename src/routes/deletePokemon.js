const { Pokemon } = require("../db/sequelize")

module.exports = (app) => {
  app.delete("/api/v1/pokemons/:id", (req, res) => {
    const id = req.params.id
    Pokemon.findByPk(id)
    .then((pokemon) => {
      if (pokemon == null){
        message = `Nous n'avons pas pu trouve ce pokemon`
        return res.status(404).json({ message })
      }

      const pokemonDeleted = pokemon
      Pokemon.destroy({ where: {id: pokemon.id }})
      .then( () => {
        message = `Nous avons supprime ${pokemonDeleted.name} `
        res.json({ message, data: pokemonDeleted })
      })
      .catch((error)=>{
        message = `Nous n'avons pas pus supprime ce pokemon, ressayer Plus tard.`
        res.status(500).json({ message })
      })
    })
    .catch((error)=>{
      message = `Nous n'avons pas pus supprime ce pokemon, ressayer Plus tard.`
      res.status(500).json({ message })
    })
  })
}