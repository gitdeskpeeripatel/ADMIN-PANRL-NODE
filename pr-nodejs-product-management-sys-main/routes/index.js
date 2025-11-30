const Router = require('express')
const router = Router()
const passport = require('../middleware/passport')
const pagesClt = require('../controllers/pagescontrollers')
const authClt = require('../controllers/authcontrollers')
const productClt = require('../controllers/productcontrollers')
const categoryClt = require('../controllers/categorycontrollers')
const imageUploads = require('../middleware/imageUploads')

// =========== admin panel pages =========== //
router.get('/loginPage', pagesClt.loginPage)
router.get('/registerPage', pagesClt.registerPage)

router.post('/register', authClt.signUpProcess)
router.post('/loginPage', passport.authenticate('local', {
    successRedirect: '/',
    failureRedirect : '/loginPage'
}))

router.get('/',passport.userAuth, pagesClt.dashboardPage)
router.get('/logout', passport.logout)

router.get('/formPage',passport.userAuth, pagesClt.formPage)
router.get('/tablePage',passport.userAuth, pagesClt.tablePage)
router.get('/addCategoryPage',passport.userAuth, pagesClt.addCategoryPage)
router.get('/viewCategoryPage',passport.userAuth, pagesClt.viewCategoryPage)
router.get('/addSubCategoryPage',passport.userAuth, pagesClt.addSubCategoryPage)
router.get('/viewSubCategoryPage',passport.userAuth, pagesClt.viewSubCategoryPage)

// ========= product opertions ========= //
router.post('/formPage',passport.userAuth, imageUploads, productClt.AddProduct)
router.get('/deleteProduct/:id', passport.userAuth, productClt.deleteProduct)

// ========= category operation ========== //

router.post('/addCategory',passport.userAuth, categoryClt.addCategory)
router.get('/deleteCategory/:id',passport.userAuth, categoryClt.deleteCategory)

router.post('/addSubCategory',passport.userAuth, categoryClt.addSubCategory)
router.get('/deleteSubCategory/:id',passport.userAuth, categoryClt.deleteSubCategory)

module.exports = router