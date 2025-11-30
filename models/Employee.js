const mongoose=require('mongoose');

const employeeSchema={
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    role:{
        type:String,
        required:true
    },
    department:{
        type:String,
        required:true
    },
    salary:{
        type:Number,
        required:true
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
};

const Employee=new mongoose.model('Employee',employeeSchema);
module.exports=Employee;