import mongoose from 'mongoose'
import uv from 'mongoose-unique-validator';

const UserSchema=mongoose.Schema(
    {
        UserId:{
            type:Number,
            required:true
        },
        UserName:{
             type:String,
              required:true
        },
        Email:{
            type:String,
            unique: true,
             required:true
        },
        Password:{
            type:String,
             required:true
        },
        
        number:{
            type:Number,
             required:true
        },
        
        date_time:{
            type:String
        },
//         Role: {                    // ✅ NEW FIELD ADDED
//             type: String,
//             default: "user"          // ✅ Default role is "user"
//   }
        
    }
);

UserSchema.plugin(uv);
const UserSchemaModel=mongoose.model("Login",UserSchema);
export default UserSchemaModel;
