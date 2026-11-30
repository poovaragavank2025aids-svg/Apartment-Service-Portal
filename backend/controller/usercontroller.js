const user = require("../models/user")

const registerUser = async(req,res) =>{
    try{
        const {adminname,email,password,apartmentname,totalblocks,totalflats} = req.body

        if(!adminname || !email || !password || !apartmentname ||!totalblocks ||totalflats){
            return res.ststus(400).json({
                success: false,
                message: "all fields are required"
            })
        }

 
        const existinguser = await User.findOne({email})
        console.log(existinguser)
        if(existinguser){
            return res.status(409).json({
                success: false,
                message: "user already exists",
                data: email
            })
        }


        const data = new User({
            adminname,
            email,
            password,
            apartmentname,
            totalblocks,totalflats
            
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){
        res.status(500).json({
            success: false,
            message: "Registraiton failed",
            data: error
        })
    }
}



const loginUser = async(req,res) => {
    try{
        const {email, password} = req.body;

    const user = await User.findOne({email})
    if(!user){
        return res.status(400).json({
            success: false,
            message: "no user id found"
        })
    }
    if(user.password !== password){
        return res.status(400).json({
            success: false,
            message: "password is wrong"
        })
    }

    res.status(200).json({
        success: true,
        message: "login success",
        user: {
            id: user.id,
            adminname: user.adminname,
            password: user.password,
            email: user.email,
            apartmentname: user.apartmentname,
            totalblocks: user.totalblocks,
            totalflats: user.totalflats
            
        }
    })
    } catch(error){
        res.status(500).json({
            success:false,
            message: error
        })
    }
}


module.exports = {registerUser, loginUser}