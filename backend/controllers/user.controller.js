import  userModel  from "../models/user.model.js";
import {validationResult} from 'express-validator'
import {createUser} from '../services/user.service.js'
const register = async (req,res,next)=>{
    const error = validationResult(req);
    if(!error.isEmpty()){
        return res.status(400).json({errors:erros.array()});
    }

    const { fullname,email,password} = req.body;
    const existingUser = await userModel.findOne({email:email});
    if(existingUser){
        return res.status(201).json({existingUser})
    }
    const hashedPassword = await userModel.hashPassword(password);

    const user = await createUser({
        firstname:fullname.firstname,
        lastname:fullname.lastname,
        email,
        password:hashedPassword
    })

    const token = user.generateAuthToken();
    res.status(201).json({token,user})
}

export {
    register
}