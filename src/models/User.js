import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    cashValue:{
        type: Number,
        required: true
    },
    numberOfSharesOwned:{
        type: Number,
        required: true,
        default: 0
    }
})

export default mongoose.model("User",userSchema)