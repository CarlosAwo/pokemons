const { Sequelize, DataTypes } = require('sequelize');
const PokemonModel = require('../models/pokemons');
const UserModel = require('../models/users');
let { pokemons } = require('./mock-pockemon')
const bcrypt = require('bcrypt');
const saltRounds = 10
let DEFAULT_USER = {
  name: 'pikachu',
  password: 'pikachu'
}
let sequelize = null
if (process.env.NODE_ENV == 'production') {
  sequelize = new Sequelize(
    'postgres://pokedex_mjf8_user:PjnPAOiERb5rNFD1Js0KaTLvvp2FjaZD@dpg-ckjv69ukpues73ccjf0g-a.oregon-postgres.render.com/pokedex_mjf8', // Use the DATABASE_URL environment variable for the connection URL
    {
      dialect: 'postgres',
      logging: false,
      ssl: true
    }
  );
}
else if(process.env.NODE_ENV == 'development' ) {
  sequelize = new Sequelize(
    process.env.DATABASE_NAME, 
    process.env.DATABASE_USER_NAME, 
    process.env.DATABASE_USER_PASSWORD, 
    {
      host: process.env.DATABASE_URL,
      dialect:  "postgres",
      logging: false
    }
  );

}
sequelize.authenticate() 
  .then(() => {console.log("Connexion Etablie")})
  .catch((error) => {console.log(`Erreur: ${error}`)})

const Pokemon = PokemonModel(sequelize, DataTypes)
const User = UserModel(sequelize, DataTypes)

const initDb = () => {
  return sequelize.sync({force: true})
    .then( ()=> {
      pokemons.forEach(pok => {
        Pokemon.create({
          name: pok.name,
          hp: pok.hp,
          cp: pok.cp,
          picture: pok.picture,
          types: pok.types
        }).then((rsp)=>{/*console.log(`RESPONSE: ${JSON.stringify(rsp)}`)*/})  
      });

      bcrypt.hash(DEFAULT_USER.password, saltRounds)
      .then( (hashedPassword) => {
        DEFAULT_USER.password = hashedPassword
        User.create(DEFAULT_USER)
        .then( (rsp)=>{console.log(`RESPONSE: ${JSON.stringify(rsp)}`)})
      })
  
      console.log("La base de donnee a ete bien synchronise")
    })
}

module.exports = {
  initDb, Pokemon, User
}