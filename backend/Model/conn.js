import mongoose from 'mongoose';
const UniqueRL="mongodb://localhost:27017/Pet-shop";
mongoose.connect(UniqueRL);
console.log("DB connected");
   