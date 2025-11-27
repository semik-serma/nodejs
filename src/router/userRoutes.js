import express from 'express'
import { register } from '../controller/userController.js'


const route=express.Router()
route.post('/user',register)


export default route