const express = require('express')
const app = express()

// get the port from env variable
const PORT = process.env.PORT || 5001

app.use(express.static('dist'))

app.get('/health', (req, res) => {
  res.send('ok')
})

app.get('/check', (req, res) => {
  res.send('hello there')
})

const start = async () => {
  await app.listen(PORT)

  // eslint-disable-next-line no-console
  console.log(`server started on port ${PORT}`)
}

start()
