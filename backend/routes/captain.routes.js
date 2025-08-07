import express from 'express'
import {body} from 'express-validator'
import { registerCaptain } from '../controllers/captain.controller.js';
const captainRouter = express.Router();

captainRouter.post('/register', [
    body('email').isEmail().withMessage('Invalid Email'),
    body('fullname.firstname').isLength({min:3}).withMessage('First name should be minimum 3 letters'),
    body('password').isLength({min:6}).withMessage('Password must be at least 6 characters'),
    body('vehicle.color').isLength({min:3}).withMessage('Color must be at least 3 characters long'),
    body('vehicle.plate').isLength({min:3}).withMessage('Plate must be at least 3 characters long'),
    body('vehicle.capacity').isInt({min:1}).withMessage('Capacity must be at least 1'),
    body('vehicle.vehicleType').isIn(['car', 'bike', 'auto', 'mini-bus']).withMessage('Invalid vehicle type')
],registerCaptain);


captainRouter.get('/', (req, res) => {
    res.send('Captain route is working');
});


export default captainRouter;