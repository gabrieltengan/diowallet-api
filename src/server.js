import express, { json } from 'express'
import autRouter from './routes/authRoutes.js'
import transactionRouter from './routes/transactionRoutes.js'
import { connectDb } from './config/database.js'


const app = express()

connectDb()
app.use(json())
app.use(autRouter)
app.use(transactionRouter)

const port = process.env.PORT
app.listen(port, () => console.log(`Server listening in port ${port}`))