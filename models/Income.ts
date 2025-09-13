import mongoose from "mongoose";

export interface IncomeInterface  
{
    amount:Number,
    type:string,
    category:string,
    date:Date,
    paymentMethod:string,
    receipt:string,
    description:string,
    userId:string,
    _id?:mongoose.Types.ObjectId,
    created_at?:mongoose.Types.ObjectId,
    
}

const incomeSchema = new mongoose.Schema<IncomeInterface>({
    amount:{
        type:Number,
        required:true,

    },
    type:{
        type:String,
        required:true,

    },
    category:{
        type:String,
        required:true,
    },
    paymentMethod:{
        type:String,
        required:true,
    },
    date:{
        type:Date,
        required:true,
    },
    receipt:{
        type:String
    },
    description:{
        type:String
    },
    userId:{
        type:String,
        required:true
    }
},{timestamps:true})

const Income = mongoose.models?.Income || mongoose.model("Income",incomeSchema);
export default Income