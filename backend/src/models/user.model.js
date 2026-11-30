import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        trim:true,
        require:true
    },
    price:{
        type:Number,
        require:[true,'price is require'],
        min:[ 6,'price must be 6 character']
    },
    photo:{
        type:String
    },
    isStock:{
        type:Boolean,
        default:true
    }

},

{
    timestamps:true
}



)