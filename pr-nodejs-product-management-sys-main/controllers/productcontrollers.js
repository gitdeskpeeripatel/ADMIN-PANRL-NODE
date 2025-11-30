const ProductData = require("../model/productSchema")

exports.AddProduct = async (req,res)=>{

    try {
        
        const product = {
            ...req.body,
            sku: 'SKU' + Date.now(),
            batchNumber: 'Batch' + Math.floor(Math.random() * 100),
            modelNumber: 'Model' + Date.now(),
            images: req.files ? req.files.map(file => `/uploads/${file.filename}`) : []

        }
        await ProductData.create(product)
        console.log('Product Create: ',product);
        return res.redirect(req.get('Referrer') || '/')
        

    } catch (error) {
        console.log(error.message);
        return res.redirect(req.get('Referrer') || '/')
    }

}

exports.getAllProducts = async (req,res)=>{

    try {
        
        await ProductData.find({})

    } catch (error) {
        console.log(error.message);
        return res.redirect(req.get('Referrer') || '/')
        
    }

}

exports.deleteProduct = async(req,res)=>{

    try {
        
        const { id } = req.params
        await ProductData.findByIdAndDelete(id)
        console.log("deleted successfully");
        return res.redirect(req.get('Referrer') || '/');

    } catch (error) {
        console.log(error.message);
        return res.redirect(req.get('Referrer') || '/');

    }

}