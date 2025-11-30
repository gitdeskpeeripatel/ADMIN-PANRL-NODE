const mongoose = require('mongoose')

const categorySchema = new mongoose.Schema({

    productCategory: {
        type: String,
        require:true,
        unique: true
    }

}, {
    timestamps:true
})

const CategoryData = mongoose.model('CategroyData', categorySchema)
module.exports = CategoryData