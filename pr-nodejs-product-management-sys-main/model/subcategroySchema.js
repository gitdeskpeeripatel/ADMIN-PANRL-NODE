const mongoose = require('mongoose')

const subCategorySchema = new mongoose.Schema({

    productSubCategory: {
        type: String,
        require:true,
        unique: true
    }

}, {
    timestamps:true
})

const SubCategoryData = mongoose.model('SubCategroyData', subCategorySchema)
module.exports = SubCategoryData 