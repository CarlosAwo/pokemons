const express = require('express')
const favicon = require('serve-favicon')
const bodyParser = require('body-parser')
const morgan = require('morgan')
const { addPokemon, pokemons, generateNextPokemonId } = require('./db')
const { success } = require('./helpers')
const app = express()
const PORT = 3000

app
  .use(morgan('dev'))
  .use(favicon( __dirname + '/public/favicons/16x16.png'))
  .use(bodyParser.json())
  .use(bodyParser.urlencoded({ extended: false }))
   
app.get('/', function (req, res) {
  res.send(`Hello The World !!!`)
})

app.get('/api/v1/pokemons/:id', function (req, res) {
  let pokemon = pokemons.find((pokemon) =>  pokemon.id == req.params.id )
  let message = "le Pokemon recherche a bien ete trouve"
  res.json( success(message, pokemon) )
})

app.get('/api/v1/pokemons/', function (req, res) {
  let message = `La liste des Pokemons a bien ete recupere = ${pokemons.length}`
  res.json( success(message, pokemons) )
})

app.post('/api/v1/pokemons/', function (req, res) {
  let pokemon = addPokemon(req.body)
  let message = `Pokemon ${pokemon.name} created successfully`
  res.json( success(message, pokemon) )
})

app.listen(PORT, () => {
  console.log(`Notre Application est bien demarre sur http://localhost:${PORT}`)
})