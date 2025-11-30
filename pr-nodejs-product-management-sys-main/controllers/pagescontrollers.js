const CategoryData = require("../model/categorySchema")
const ProductData = require("../model/productSchema")
const SubCategoryData = require("../model/subcategroySchema")

exports.dashboardPage = (req,res)=>{
    return res.render('index')
}

exports.loginPage = (req,res)=>{
    return res.render('./pages/login')
}

exports.registerPage = (req,res)=>{
    return res.render('./pages/register')
}

exports.formPage = (req,res)=>{
    return res.render('./pages/formPage')
}

exports.tablePage = async (req,res)=>{

    const product = await ProductData.find({})
    return res.render('./pages/tablePage', {product})
}

exports.addCategoryPage = (req,res)=>{
    return res.render('./pages/addCategory')
}

exports.viewCategoryPage = async (req,res)=>{

    const category = await CategoryData.find({})
    return res.render('./pages/viewCategory', {category})
}

exports.addSubCategoryPage = (req,res)=>{
    return res.render('./pages/subCategory')
}

exports.viewSubCategoryPage = async (req,res)=>{

    const subCategory = await SubCategoryData.find({})
    return res.render('./pages/viewSubCategory', {subCategory})
}