const passport = require('passport')
const LocalStrategy = require('passport-local').Strategy
const bcrypt = require('bcrypt')
const UserData = require('../model/userSchema')

// ============== passport local =============== //

passport.use(

    new LocalStrategy({usernameField: 'email'}, async (email,password, done)=>{

        try {
            
            const user = await UserData.findOne({email})
            if(!user) return done(null, false, {message: "User not found"})

            const isValid = await bcrypt.compare(password, user.password)
            if(!isValid) return done(null, false, {message: "password is invalid"})

            return done(null, user)

        } catch (error) {
            return done(error.message)

        }

    })

)

// ============== serialize user =============== //

passport.serializeUser((user, done)=>done(null, user.id))

// =============== deserialize user =============== //

passport.deserializeUser(async(id, done)=>{

    try {
        
        const user = await UserData.findById(id)
        return done(null, user)

    } catch (error) {
        return done(error.message)
        
    }

})

// ============== user auth ================ //

passport.userAuth = (req,res,next)=>{

    if(req.isAuthenticated()){
        res.locals.user = req.user
        return next()
    }

    res.redirect('/loginPage')

}

// ============== user logout ============== //

passport.logout = (req,res,next)=>{
    req.logout((error)=>{

        if(error){
           console.log('error found');
           return res.redirect(req.get('Referrer') || '/')
           
        }

        res.redirect('/loginPage')

    })
}

module.exports = passport