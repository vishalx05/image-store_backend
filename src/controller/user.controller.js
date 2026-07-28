const User=require("../model/user.model.js")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
const registerUser=async(req,res)=>{
    try{
        const {username,password,email}=req.body;

        const user=await User.findOne({
            $or:[
                {username},
                {email}
            ]
        })
        if(user){
            return res.status(409).json({
                message:"Username or Email already Exist"
            })
        }
        const hash=await bcrypt.hash(password,10);
        const newUser=await User.create({
            username,
            email,
            password:hash
        })
        res.json({newUser})
    }
    catch(err){
        console.log(err)

    }
}

const loginUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const user = await User.findOne({
            $or: [
                { username },
                { email }
            ]
        });

        if (!user) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        const isValidPassword = await bcrypt.compare(password, user.password);

        if (!isValidPassword) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

       res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: "/"
        });

       return res.status(200).json({
            success: true,
            message: "Login successful",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (err) {
        console.error(err);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

const logoutUser=async(req,res)=>{
    res.clearCookie("token")
    return res.status(200).json({
        message: "User Logged out successfully"
    })
}
module.exports={registerUser,loginUser,logoutUser}