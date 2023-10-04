const express = require('express')
const favicon = require('serve-favicon')
const morgan = require('morgan')
const pokemons = require('./db')
const { success } = require('./helpers')
const app = express()
const PORT = 3000

app
  .use(morgan('dev'))
  .use(favicon( __dirname + '/public/favicons/16x16.png'))

app.get('/', function (req, res) {
  res.send('Hello World !!')
})

app.get('/api/v1/pokemons/:id', function (req, res) {
  let pokemon = pokemons.find((pokemon) =>  pokemon.id == req.params.id )
  let message = "le Pokemon recherche a bien ete trouve"
  res.json( success(message, pokemon) )
})

app.get('/api/v1/pokemons/', function (req, res) {
  let message = "La liste des Pokemons a bien ete recupere"
  res.json( success(message, pokemons) )
})

app.listen(PORT, ()=>{
  console.log(`Notre Application est bien demarre sur http://localhost:${PORT}`)
})