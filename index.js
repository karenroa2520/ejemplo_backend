import express from 'express'
const app = express()
const port = 3000  // ← solo agrega esta línea

// mensaje de bienvenida
app.get('/', (req, res) => {
  res.send('<h1>Bienvenido al sistema ADSO</h1>')
})

// aprendices con los usuarios
app.get('/aprendices', (req, res) => {
  res.json([
    { name: "Michelle", age: 18,},
    { name: "Julian", age: 40, },
    { name: "Darcy", age: 23, }
  ])
})

// programas
app.get('/programas', (req, res) => {
  res.send('<h1>Aquí están los programas de formación disponibles, como adso la mejor carrera :D</h1>')
})

app.listen(3000, () => {
  console.log(`Example app listening on port ${port}`) 
})