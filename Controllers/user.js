import { User } from "../Models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"; // this line's new, previous line was 'import jwt from "jsonwebtoken";'

// user register
export const register = async (req, res) => {
    const { name, email, password } = req.body

    let user = await User.findOne({ email });

    if (user) return res.json({ message: "User already exists", success: false });



    const hashPassword = await bcrypt.hash(password, 10);

    user = await User.create({
        name, 
        email, 
        password: hashPassword
    });

    res.json({ message: "Registered Successfully", success: true, user });
};


// user login
export const login = async (req, res) => {
    const{email, password} = req.body;


    let user = await User.findOne({email});

    if(!user) return res.json({message:"User does not exist", success:false});

    // to check for password by comparing with hashed password
    const validPass = await bcrypt.compare(password, user.password);

    if(!validPass) return res.json({message: "Invalid Password", success:false});

    // if yes user exists then make token
    
    const token = jwt.sign({userId:user._id}, process.env.JWT, {
        expiresIn:'1d'
    });

res.json({message:`WELCOME! ${user.name} Login Successfull`, token, success:true});

};
