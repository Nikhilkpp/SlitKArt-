import mongoose from "mongoose";

const userSchema= new mongoose.Schema({
    firstName:{
        type:String
    },
    lastName:{
        type:String
    },
    email:{
        type:String,
        required:true,

    },
    password:{
        type:String,
    },
    role:{
        type:String,
        default:'user',
        enum:[user,seller,admin]
    },
    address:[{
        firstLine:{
            type:String,
        },
        postalCode:{
            type:Number,
        },
        city:{
            type:String
        },
        state:{
            type:String
        }
    }],
    avatar:{
        type:String
    }
    

    
},{timestamps:true})

const UserModel= mongoose.model('user',userSchema);

export default UserModel;
