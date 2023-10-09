const { Pokemon } = require("../db/sequelize")
const { ValidationError } = require("sequelize")

module.exports = (app) => {
  app.put("/api/v1/pokemons/:id", (req, res) => {
    const id = req.params.id

    Pokemon.update(req.body, { where: {id: id}  })
    .then( ([a, b]) => {
      Pokemon.findByPk(id)
      .then((pokemon) => {
        if (pokemon == null){
          message = `Nous n'avons pas pu trouve ce pokemon`
          return res.status(404).json({ message })
        }
        message = `Nous avons bien Modifie ${pokemon.name} `
        res.json({ message, data: pokemon })
      })
      .catch((error)=>{
        if ( error instanceof ValidationError){
          return res.status(422).json({ message: error.message, data: error })
        }
        message = `Nous n'avons pas pus modifie ce pokemon, ressayer Plus tard.`
        res.status(500).json({ message })
      })
    })
    .catch((error)=>{
      if ( error instanceof ValidationError){
        return res.status(422).json({ message: error.message, data: error })
      }
      message = `Nous n'avons pas pus modifie ce pokemon, ressayer Plus tard.`
      res.status(500).json({ message })
    })
  })
}