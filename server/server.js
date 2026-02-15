const express = require('express')
const connectDB = require('./config/dbConfig')
require('dotenv').config()
const authRoute =  require("./routes/authRoute")
const cors = require('cors')
const taskRoute = require("./routes/taskRoute")
const errorHandler = require('./middleware/errorHandler')

const app = express()

const PORT = process.env.PORT || 5000

connectDB()
app.use(express.json())
app.use(express.urlencoded({extended : true}))
app.use(cors())

app.get("/" , (req ,res) => {
    res.status(200)
    res.json({
        msg : "WELCOME TO CRUD API 1.0"
    })
  

})



// auth 

app.use("/api/auth" , authRoute)

app.use("/api/tasks" , taskRoute )


app.use(errorHandler)
app.listen(PORT , (() =>
     console.log(`Server is running at port : ${PORT}` ))
)

