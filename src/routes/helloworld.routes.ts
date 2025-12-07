import { Router, type Request, type Response } from 'express'

const router = Router()

router.get('/helloworld', (req: Request, res: Response) => {
  res.status(200).send('Hello Weirdo!')
})

export default router
