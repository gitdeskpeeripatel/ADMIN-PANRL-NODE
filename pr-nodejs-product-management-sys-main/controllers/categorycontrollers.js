const CategoryData = require("../model/categorySchema");
const SubCategoryData = require("../model/subcategroySchema");

exports.addCategory = async (req,res)=>{

    try {
        
        await CategoryData.create(req.body)
        console.log(req.body);
        return res.redirect(req.get('Referrer') || '/')

    } catch (error) {
        console.log(error.message);
        return res.redirect(req.get('Referrer') || '/')
    }

}

exports.deleteCategory = async(req,res)=>{

    try {
        
        const {id} = req.params
        await CategoryData.findByIdAndDelete(id)
        return res.redirect(req.get('Referrer') || '/')

    } catch (error) {
        
        console.log(error.message);
        return res.redirect(req.get('Referrer') || '/')

    }

}

exports.addSubCategory = async (req,res)=>{

    try {
        
        await SubCategoryData.create(req.body)
        console.log(req.body);
        return res.redirect(req.get('Referrer') || '/')

    } catch (error) {
        console.log(error.message);
        return res.redirect(req.get('Referrer') || '/')
    }

}

exports.deleteSubCategory = async(req,res)=>{

    try {
        
        const {id} = req.params
        await SubCategoryData.findByIdAndDelete(id)
        return res.redirect(req.get('Referrer') || '/')

    } catch (error) {
        
        console.log(error.message);
        return res.redirect(req.get('Referrer') || '/')

    }

}