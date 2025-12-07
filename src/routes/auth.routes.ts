import { Router } from 'express'
import type { Request, Response } from 'express'

import { generateToken } from '../services/jwt.service.js'

const router = Router()

router.post('/login', (req: Request, res: Response) => {
  const { username } = req.body

  if (!username) {
    return res.status(400).json({ error: 'username required.' })
  }

  const token = generateToken({ username })

  return res.json({ token })
})

export default router
