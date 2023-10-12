const { User } = require("../db/sequelize")
const bcrypt = require('bcrypt');
let privateKey = require('../../auth/private_key');
const jwt = require('jsonwebtoken');

module.exports = (app) => {
  app.post("/api/v1/login", (req, res) => {
    const name = req.body.name
    const password = req.body.password
    User.findOne({ where: {name: name} })
    .then((user) => {
      if ( user == null ){
        message = `Nous n'avons pas pu trouve cet utilisateur`
        return res.status(404).json({ message })
      }
      bcrypt.compare(password, user.password)
      .then((isPasswordValid) => {
        if ( !isPasswordValid ){
          message = `Mot de Passe Incorrecte`
          return res.status(401).json({ message })
        }
        token = jwt.sign({ userId: user.id }, privateKey, { expiresIn: "24h" });

        message = `Bienvenue ${ user.name } `

        var decoded = jwt.verify(token, privateKey);
        console.log(decoded) // bar
        console.log(decoded) // bar
        console.log(decoded) // bar
        console.log(decoded) // bar

        res.header('Authorization', `Bearer ${token}`)

        res.json({ message, data: user, token })
      })
      .catch((error)=>{
        message = `Nous n'avons pas pus vous connecter, Ressayer Plus tard.`
        res.status(500).json({ message, data: error.stack })
      })

    })
    .catch((error)=>{
      message = `Nous n'avons pas pus vous connecter, Ressayer Plus tard.`
      res.status(500).json({ message, data: error.stack })
    })
  })
}