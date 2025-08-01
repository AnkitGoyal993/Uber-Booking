import express from 'express'
import {body} from 'express-validator'
import { registerUser,loginUser } from '../controllers/user.controller.js';
const userRouter = express.Router();


userRouter.post('/register',[
    body('email').isEmail().withMessage('Invalid Email'),
    body('fullname.firstname').isLength({min:3}).withMessage('Fist name should be minimum 3 letters'),
    body('password').isLength({min:6}).withMessage('password must be length of 6')
],
registerUser
)

userRouter.post('/login',[
    body('email').isEmail().withMessage('Invalid Email'),
    body('password').isLength({min:6}).withMessage('password must be length of 6')],
    loginUser
)
export default userRouter;