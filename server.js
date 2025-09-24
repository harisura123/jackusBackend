const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const MongooseStudent = require('./models/Student')
const app = express()
app.use(express.json())
app.use(cors())

mongoose.connect('mongodb://127.0.0.1:27017/userslist')

app.listen(3002, () => {
    console.log('server is running')
})

app.post('/users', (req,res) => {
    MongooseStudent.create(req.body)
    .then(students => res.json(students))
    .catch(err => res.json(err))
})

app.get('/', (req, res) => {
    MongooseStudent.find({})
    .then(users  => res.json(users))
    .catch (err => res.json(err))
})

app.get('/getUser/:id', (req,res) => {
    const id = req.params.id
    MongooseStudent.findById({_id: id})
    .then(users => res.json(users))
    .catch(err => res.json(err))
})

app.put('/update/:id', (req,res) => {
    const id = req.params.id
    MongooseStudent.findByIdAndUpdate({_id: id}, 
    {first: req.body.first, last: req.body.last, email: req.body.email, department: req.body.department})
    .then(users => res.json(users))
    .catch(err => res.json(err))
})

app.delete('/userdelete/:id', (req,res) => {
    const id = req.params.id
    MongooseStudent.findByIdAndDelete({_id: id})
    .then(users => res.json(users))
    .catch(err => res.json(err))
})

