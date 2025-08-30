const mongoose=require("mongoose")
const schema= mongoose.Schema;


const reviewSchema = new schema({
    comment:{
        type:String,
    },
    rating:{
        type:Number,
        max:5,
        min:1,
    },
    createdAt:{
        type:Date,
        default:Date.now(),
    }
})

const Review = mongoose.model("Review",reviewSchema)
module.exports=Review;