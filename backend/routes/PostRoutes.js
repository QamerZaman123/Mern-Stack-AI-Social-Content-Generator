import express from "express"
import {test,generateInstaPost, GenerateAllPosts,createSheet} from "../controllers/PostController.js"


const router = express.Router()

// router.get('/test',test)
router.post('/instagram',generateInstaPost)
router.post('/all', GenerateAllPosts)
router.post('/sheet', createSheet)

export default router