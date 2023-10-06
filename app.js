const express = require('express')
const favicon = require('serve-favicon')
const bodyParser = require('body-parser')
const morgan = require('morgan')
const { success } = require('./helpers')
const sequelize = require("./src/db/sequelize")
const app = express()
const PORT = 3000



app
  .use(morgan('dev'))
  .use(favicon( __dirname + '/public/favicons/16x16.png'))
  .use(bodyParser.json())
  .use(bodyParser.urlencoded({ extended: false }))
  
sequelize.initDb()

app.get('/', function (req, res) {
  res.send(`Hello The World !!!`)
})

require("./src/routes/findAllPokemons")(app)
require("./src/routes/createPokemon")(app)
require("./src/routes/findPokemonByPk")(app)
require("./src/routes/updatePokemon")(app)
require("./src/routes/deletePokemon")(app)



app.listen(PORT, () => {
  console.log(`Notre Application est bien demarre sur http://localhost:${PORT}`)
})


