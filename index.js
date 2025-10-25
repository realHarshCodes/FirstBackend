require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000

app.get('/' , (req,res) => {
  res.send('hello world')
})

app.get('/youtube' , (req,res) => {
  res.send('harshdotcom')
})

app.get('/login' , (req,res) => {
  res.send('<h1> Please Login at harsh.com')
})

app.get('/coffee' , (req,res) => {
  res.send('<h2> Please Register at harsh.com')
})

app.listen(process.env.PORT , () => {
  console.log(`App listening on port ${port}`);
  
})