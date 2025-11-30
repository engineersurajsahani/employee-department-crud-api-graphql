const mongoose=require('mongoose');

const departmentSchema={
    name:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
};

const Department=new mongoose.model('Department',departmentSchema);
module.exports=Department;