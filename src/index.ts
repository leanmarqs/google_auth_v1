import express from 'express'

import { SERVER_PORT } from './config/dotenv.js'
import { corsMiddleware } from './middlewares/cors.js'
import authRoutes from './routes/auth.routes.js'
import helloWorldRoutes from './routes/helloworld.routes.js'
import protectedRoutes from './routes/protected.routes.js'

const app = express()

app.use(express.json())
app.use(corsMiddleware)

app.use(helloWorldRoutes)
app.use(authRoutes)
app.use(protectedRoutes)

app.listen(SERVER_PORT, () => {
  console.log(`Server running on http://localhost:${SERVER_PORT}`)
})
