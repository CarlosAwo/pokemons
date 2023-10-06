const express = require('express')
const favicon = require('serve-favicon')
const bodyParser = require('body-parser')
const { Sequelize, DataTypes } = require('sequelize');
const PokemonModel = require('./src/models/pokemons');
let { pokemons } = require('./db')
const morgan = require('morgan')
const { generateNextPokemonId } = require('./db')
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
  let id = generateNextPokemonId(pokemons)
  let pokemonCreated = Object.assign({id: id}, req.body, {created: new Date()})
  pokemons.push(pokemonCreated)
  let message = `Pokemon ${pokemonCreated.name} created successfully`
  res.json( success(message, pokemonCreated) )
})

app.patch('/api/v1/pokemons/:id', function (req, res) {
  let id = req.params.id
  let pokemon = pokemons.find((pok) =>  pok.id == id )
  let pokemonUpdated = Object.assign({...pokemon}, req.body)
  pokemons = pokemons.map((pok) => {
    return pok.id == id ? pokemonUpdated : pok
  })
  let message = `Pokemon ${pokemonUpdated.name} updated successfully`
  res.json( success(message, pokemonUpdated) )
})

app.delete('/api/v1/pokemons/:id', function (req, res) {
  let pokemonDeleted = pokemons.find((pokemon) =>  pokemon.id == req.params.id )
  pokemons = pokemons.filter((pokemon) =>  pokemon.id != pokemonDeleted.id)
  let message = `le Pokemon ${pokemonDeleted.name} a bien ete supprime`
  res.json( success(message, pokemonDeleted) )
})

app.listen(PORT, () => {
  console.log(`Notre Application est bien demarre sur http://localhost:${PORT}`)
})

const sequelize = new Sequelize('pokedex', 'ruto', 'toru', {
  host: 'localhost',
  dialect:  "postgres",
  logging: false
});
const Pokemon = PokemonModel(sequelize, DataTypes)
sequelize.authenticate() 
  .then(() => {console.log("Connexion Etablie")})
  .catch((error) => {console.log(`Erreur: ${error}`)})

sequelize.sync({force: true})
  .then( ()=> {
    pokemons.forEach(pok => {
      Pokemon.create({
        name: pok.name,
        hp: pok.hp,
        cp: pok.cp,
        picture: pok.picture,
        types: pok.types.join()
      }).then((rsp)=>{console.log(`RESPONSE: ${JSON.stringify(rsp)}`)})  
    });

    console.log("La base de donnee a ete bien synchronise")
  })