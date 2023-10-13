const express = require('express')
const favicon = require('serve-favicon')
require('dotenv').config()
const bodyParser = require('body-parser')
const { success } = require('./helpers')
const sequelize = require("./src/db/sequelize")
const app = express()
const PORT = 3000

if (process.env.NODE_ENV === 'development') {
  const morgan = require('morgan');
  app.use(morgan('dev'));
}

app
  .use(morgan('dev'))
  .use(favicon( __dirname + '/public/favicons/16x16.png'))
  .use(bodyParser.json())
  .use(bodyParser.urlencoded({ extended: false }))
  
sequelize.initDb()

app.get('/', function (req, res) {
  res.json({
    var1: process.env.PRIVATE_KEY,
    var6: process.env.NODE_ENV,
    var2: process.env.DATABASE_URL,
    var3: process.env.DATABASE_NAME,
    var4: process.env.DATABASE_USER_NAME,
    var5: process.env.DATABASE_USER_PASSWORD
  })
})

// Nos Points de Terminaisons
require("./src/routes/login")(app)
require("./src/routes/findAllPokemons")(app)
require("./src/routes/createPokemon")(app)
require("./src/routes/findPokemonByPk")(app)
require("./src/routes/updatePokemon")(app)
require("./src/routes/deletePokemon")(app)

// La gestion d'erreurs internal server Error
require("./src/routes/internalServerError")(app)
// La gestion d'erreurs 404
require("./src/routes/notFound")(app)

app.listen(PORT, () => {
  console.log(`Notre Application est bien demarre sur http://localhost:${PORT}`)
})


