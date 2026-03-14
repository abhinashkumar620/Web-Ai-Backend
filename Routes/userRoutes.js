import express from 'express'
import { getCurrentUser} from '../Controllers/userControllers.js'
import isAuth from '../middlewares/isAuth.js'


const router = express.Router()

router.get("/me", isAuth, getCurrentUser)
// router.get('/gen',generatedemo)


export default router 