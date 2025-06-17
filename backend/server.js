import { serialize } from 'v8'
import app from './app.js'
import http from 'http'

const port = process.env.PORT || 3000;
const server = http.createServer(app)

// app.listen(3000,(req,res)=>{
//     console.log("Server working perfectly")
// })

server.listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
})