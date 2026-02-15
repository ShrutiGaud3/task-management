
const User = require('../models/userModel')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')




// Email validation function
const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}



const registerUser = async(req, res)=>{
    const {name , email , password} = req.body
    console.log(req.body);
    

    if(!name || !email || !password ){
        res.status(404)
        throw new Error('Please fill all details')
    }

    if(password.length < 8){
        res.status(400)
        throw new Error('Password length must be 8 character long')
    }

      // Email format validation
    if(!validateEmail(email)){
        res.status(400)
        throw new Error('Invalid email format')
    }
    // check if user already exist 

    const emailExist = await User.findOne({email : email})
    
    if(emailExist){
        res.status(400)
        throw new Error("User already exist")
    }


    // hash password 

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password , salt) 

    // create user 

    const user = await User.create({
        name ,
        email,
        password : hashedPassword
    })

    if(!user){
        res.status(400)
        throw new Error("user not created")
    }

    res.status(201).json({
        name : user.name ,
        email : user.email,
        token : generateToken(user._id)
        
        
    })



}

const loginUser = async(req , res)=>{
    const {email , password} = req.body

    if(!email || !password){
        res.status(404)
        throw new Error("Please fill all details")
    }

    // find user exist 

    const user = await User.findOne({email : email})

    if(user && await bcrypt.compare(password , user.password)){
        res.status(200).json({
            _id : user._id,
            name : user.name,
            email : user.email,
            token : generateToken(user._id)

        })
    }else{
        res.status(400)
        throw new Error("Invalid Credentials")
    }
}


const generateToken = (id)=>{
    return jwt.sign({id} , process.env.JWT_SECRET , {expiresIn : '30d'})
}

const privateController = (req, res) => {
    res.json(req.user)
}

const authController = {registerUser , loginUser , privateController}
module.exports = authController