const express = require('express')

const app = express();

app.get('/', function(req, res){
    res.send('Hello World')
})

app.get('/alien', function(req,res){
    const id = req.query.id
    res.send("Welcome back alien "+ id)
})

app.get('/alien/:id', function(req,res){
    const id = req.params.id
    res.send("Hey Jeslin "+ id)
})

app.listen(9000, function(req, res){
    console.log('server started at 9000')
})