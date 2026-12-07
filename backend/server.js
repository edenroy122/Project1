require('dotenv').config()
const app = require('./src/app')
const connectDB = require('./src/db/db')


const PORT = process.env.PORT || 5000

const server = app.listen(PORT, () => {
    console.log("Server Connected At PORT ", PORT)
})

server.on('error',(err)=>{
    console.log("Server Connection Failed")
    console.log(err.message)
})


connectDB()