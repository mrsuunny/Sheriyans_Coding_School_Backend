// ............. Task 1 ................ //

// const express = require('express')

// const app = express()

// app.get('/', (req, res) => {
//     res.send('Hello G! Ki Haal Chaal ny')
// })

// app.get('/about', (req, res) => {
//     res.send('G Mai Theek. Tusi Sunao')
// })

// app.listen(5000)

// ............... Task 2 ............... //

const app = require('./src/app')

app.listen(3000, () => {
	console.log('app is listening at 3000')
})
