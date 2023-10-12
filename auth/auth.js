let privateKey = require('./private_key');
const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const authorizationHeader = req.headers.authorization

  if (!authorizationHeader){
    message = 'Please you must provide bearer authentication token in request header'
    return res.status(401).json({ message })
  }

  const token = authorizationHeader.split(' ')[1]

  var decodedToken = jwt.verify(token, privateKey, (error, decodedToken)=>{
    if (error){
      message = 'Invalid Bearer Token'
      return res.status(401).json({ message })
    }
    message = 'uthentication token in request header'
    return res.status(200).json({ message: req.body.userId })
  });


}