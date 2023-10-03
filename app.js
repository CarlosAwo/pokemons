const express = require('express')
const pokemons = require('./db')
const app = express()
const PORT = 3000

app.get('/', function (req, res) {
  res.send('Hello World !!')
})

app.get('/api/v1/pokemons/:id', function (req, res) {
  let pokemon = pokemons.find((pokemon) =>  pokemon.id == req.params.id )

  res.send(`You requested the pokemon: ${pokemon.name}`)
})

app.get('/api/v1/pokemons/', function (req, res) {
  res.send(`Actual Pokemons are count to: ${pokemons.length}`)
})

app.listen(PORT, ()=>{
  console.log(`Notre Application est bien demarre sur http://localhost:${PORT}`)
})