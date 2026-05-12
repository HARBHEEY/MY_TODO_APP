const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const router = require('./routes/todoRoutes')
const live_url = "mongodb+srv://dev_Abby:abs_global01@cluster0.uhvxdvw.mongodb.net/UserDB?appName=Cluster0"
const local_url = 'mongodb://localhost:27017/userDB'

mongoose.connect(live_url)
.then(() => console.log('Connected to MongoDB'))
.catch((err) => console.error('Error connecting to MongoDB:', err));

const app = express()
const port = 3000;

app.use(cors())
app.use(express.json())

app.use('/todos', router)
app.get('/', (req, res) =>{
    res.send('Hello World!')
})

app.listen(port, () =>{
    console.log(`Server is running on port ${port}`)
})