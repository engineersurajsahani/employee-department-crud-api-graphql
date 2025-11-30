const mongoose=require('mongoose');

mongoose.connect('mongodb+srv://grandtable68_db_user:elevatecoders@cluster0.udvgvoe.mongodb.net/?appName=Cluster0');

const db=mongoose.connection;

db.on('connected',()=>{
    console.log('MongoDB is connected successfully');
});

db.on('error',(error)=>{
    console.log('Something went wrong while connecting to MongoDB',error);
});

module.exports=db;