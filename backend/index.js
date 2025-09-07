import express from 'express'
import cors from 'cors'

const app = express();


// import routes
import historyRoutes from "./historyRoutes.js"

// middleware 

app.use(express.json());
app.use(cors());



// Example route
app.use('/', historyRoutes)
app.get('/',(req, res) => {
    res.send('Hello from express')
})

app


app.listen(5000, () => {
    console.log('server is listening to port 5000')
})