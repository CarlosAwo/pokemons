const { Pokemon } = require("../db/sequelize")

module.exports = (app) => {
  app.put("/api/v1/pokemons/:id", (req, res) => {
    const id = req.params.id

    Pokemon.update(req.body, { where: {id: id}  })
    .then( ([a, b]) => {
      Pokemon.findByPk(id).then((pokemon) => {
        message = `Nous avons bien Modifie ${pokemon.name} `
        res.json({ message, data: pokemon })
      })
    })
  })
}