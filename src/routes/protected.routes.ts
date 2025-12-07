import { Router } from 'express'
import type { Request, Response } from 'express'

import { authMiddleware } from '../middlewares/auth.js'

const router = Router()

router.get('/secret', authMiddleware, (req: Request, res: Response) => {
  res.json({
    message: 'Secret area accessed!',
    user: req.user,
  })
})

export default router
