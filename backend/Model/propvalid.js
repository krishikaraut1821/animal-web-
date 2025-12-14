import mongoose from 'mongoose';
import uv from 'mongoose-unique-validator';
const UserSchema = mongoose.Schema({
    User_Id:{
    type:Number,
           
  },
  price: {
    type: Number,
    required:[true,"Name is required"]
  
  },
  name: {
     type:String,
              require:true
  
  },
 
  pic: {
    type: String,
   required: [true,"image is require"]
 
  },
     date:{
      type:String
    },
    category: {
      type:String  
    }

});
     UserSchema.plugin(uv);

const PropSchemaModel = mongoose.model('Petcollection',UserSchema);

export default PropSchemaModel;


