const bcrypt = require('bcrypt')
const UserData = require('../model/userSchema')

// ============== sign up process ============ //

exports.signUpProcess = async (req,res)=>{

    try {
        
        const {password, confirmPassword} = req.body

        if(password === confirmPassword){

            req.body.password = await bcrypt.hash(req.body.password, 10)
            await UserData.create(req.body)
            console.log("User Created",req.body);
            return res.redirect('/loginPage')           

        }else{
            console.log("password and confirm password are not confirm");
            return res.redirect(req.get('Referrer') || '/')
            
        }

    } catch (error) {
        console.log(error.message);
        return res.redirect(req.get('Referrer') || '/')
        
    }

}

