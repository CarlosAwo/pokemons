module.exports = (app) => {
  app.use((err, req, res, next) => {
    console.error(err.stack)
    let message = 'Internal Server Error'
    res.status(500).send({ message , data: err.stack})
  })
}