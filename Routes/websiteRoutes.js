import express from 'express'
import { ChangesCode, generateWebsite, getAll, getWebsiteById } from '../Controllers/websiteController.js'
import isAuth from '../middlewares/isAuth.js'


const router = express.Router()

router.post("/generate", isAuth, generateWebsite)
router.get("/get-by-id/:id", isAuth, getWebsiteById)
router.get("/get-all", isAuth, getAll)
router.post("/update/:id", isAuth, ChangesCode)

export default router

