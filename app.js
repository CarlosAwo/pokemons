const express = require('express')
const app = express()
const PORT = 3000
app.get('/', function (req, res) {
  res.send('Hello World')
})

app.listen(PORT, ()=>{
  console.log(`Notre Application est demarre sur http://localhost:${PORT}`)
})