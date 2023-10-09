module.exports = (app) => {
  app.use( (req, res) => {
    let message = 'Impossible de trouver La resource demande, Vous pouvez essaye une autre Url.'
    res.status(404).json({message})
  })
}