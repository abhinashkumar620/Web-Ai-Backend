import express from 'express'
import { config } from 'dotenv'
import Database from './Config/db.js'
import authRouter from './Routes/authRoutes.js'
import cookieParser from 'cookie-parser'
import userRouter from './Routes/userRoutes.js'
import websiteRouter from './Routes/websiteRoutes.js'
import cors from 'cors'

config()

const app = express()
const port = process.env.PORT || 5000
app.use(express.json())  // ✅ YE IMPORTANT HAI
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(cors({
    origin: true,
    credentials: true,
}))

app.use('/api/auth', authRouter)
app.use('/api/user', userRouter)
app.use('/api/website', websiteRouter)


Database()
app.listen(port, () => {
    console.log(`Server is Start Port:--${port}`);

})


