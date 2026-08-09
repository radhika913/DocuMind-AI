import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import healthRoutes from './routes/healthRoutes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.use('/api', healthRoutes)

app.listen(PORT, () => {
  console.log(`DocuMind AI server running on port ${PORT}`)
})
