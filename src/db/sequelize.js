const { Sequelize, DataTypes } = require('sequelize');
const PokemonModel = require('../models/pokemons');
let { pokemons } = require('./mock-pockemon')

const sequelize = new Sequelize('pokedex', 'ruto', 'toru', {
  host: 'localhost',
  dialect:  "postgres",
  logging: false
});

sequelize.authenticate() 
  .then(() => {console.log("Connexion Etablie")})
  .catch((error) => {console.log(`Erreur: ${error}`)})

const Pokemon = PokemonModel(sequelize, DataTypes)

const initDb = () => {
  return sequelize.sync({force: true})
    .then( ()=> {
      pokemons.forEach(pok => {
        Pokemon.create({
          name: pok.name,
          hp: pok.hp,
          cp: pok.cp,
          picture: pok.picture,
          types: pok.types.join()
        }).then((rsp)=>{/*console.log(`RESPONSE: ${JSON.stringify(rsp)}`)*/})  
      });
  
      console.log("La base de donnee a ete bien synchronise")
    })
}

module.exports = {
  initDb, Pokemon
}