// import jwt from 'jsonwebtoken';
// import rs from 'randomstring'
// import "../Model/conn.js";
// import valid from "../Model/val.js"; 
// import send from './mailer.js';



// export var login=async(req,res)=>{
//     // console.log(req.body);

    
//     var obj =  await valid.find(req.body);
//     console.log(obj);
 
//     if (obj.length==0) {
//       res.status(500).json({"Token":"error"});

    
//     } else {
//       const payload = {"subject":obj[0].Email}
//      const key = rs.generate();
//      const token = jwt.sign(payload,key);

//       res.status(200).json({"Token":token,"details":obj[0]});
//       res.send("login sucessfully")
//     }
    
    
// }
// export const updatePassword = async (req, res) => {
//   try {
//     const { email, oldPassword, newPassword, confirmPassword } = req.body;

//     if (!email || !oldPassword || !newPassword || !confirmPassword) {
//       return res.status(400).json({ status: false, message: "All fields required" });
//     }

//     if (newPassword !== confirmPassword) {
//       return res.status(400).json({ status: false, message: "Passwords do not match" });
//     }

//     const user = await valid.findOne({ Email: email });

//     if (!user) {
//       return res.status(404).json({ status: false, message: "User not found" });
//     }

//     if (user.Password !== oldPassword) {
//       return res.status(401).json({ status: false, message: "Old password is incorrect" });
//     }

//     await valid.updateOne({ Email: email }, { $set: { Password: newPassword } });

//     res.status(200).json({ status: true, message: "Password updated successfully" });
//   } catch (error) {
//     console.error("Server error in updatePassword:", error);
//     res.status(500).json({ status: false, message: "Server error" });
//   }
// };

// // export var save=async(req,res)=>{

// // // res.send("<h1>Save api called</h1>");

// // console.log(req.body);
// // console.log("hii")

// // let data= await valid.find();
// // let l;
// // if(data.length==0){
// //     l=1;
// // }else{
// //     l=data.length+1;
// // }
// // let details={...req.body,UserId:l,date_time:Date()};
// // await valid.create(details);
// // res.send("<h1>Data Successfully added to database</h1>");
// // }
// export var save = async (req, res) => {
//   console.log("Register API hit with:", req.body);

//   let data = await valid.find();
//   let l = data.length === 0 ? 1 : data.length + 1;
//   let details = { ...req.body, UserId: l, date_time: Date() };

//   try {
//     await valid.create(details);
// send(details.Email,details.Password);

//     res.send("<h1>Data Successfully added to database</h1>");
//   } catch (err) {
//     console.error("❌ Registration Error:", err.message);
//     res.status(500).send("<h1>Registration Failed</h1>");
//   }
// };


//  export var fetch = async (req,res)=>{
    
//       var obj =  await valid.find(req.query);

//        res.json({"data":obj});
// }
//  export var upgrade = async (req, res) => {
//   try {
//     const condition = req.body.condition; // ✅ Use as-is
//     const updateData = req.body.dtp;      // ✅ Use as-is

//     console.log("Update condition:", condition);
//     console.log("Update values:", updateData);

//     const result = await valid.updateOne(condition, { $set: updateData });

//     if (result.matchedCount === 0) {
//       res.status(404).send("<h1>No matching user found</h1>");
//     } else {
//       res.send("<h1>Data updated successfully</h1>");
//     } navigate('/blog');
//   } catch (error) {
//     console.error("Update error:", error);
//     res.status(500).send("<h1>Error updating user</h1>");
//   }
// };


// // export var remove = async (req, res) => {
// //   try {
// //     const emailToDelete = req.body.email; // must match field in schema (Email with capital E)
// //     const result = await valid.deleteOne({ Email: emailToDelete }); // case-sensitive match

// //     if (result.deletedCount === 0) {
// //       res.status(404).send("<h1>No matching user found to delete</h1>");
// //     } else {
// //       res.send("<h1>User deleted successfully</h1>");
// //     }
// //   } catch (err) {
// //     console.log(err);
// //     res.status(500).send("<h1>Error deleting user</h1>");
// //   }
// // };
// export var remove = async (req, res) => {
//   try {
//     const emailToDelete = req.body.email; // ✅ get email from body

//     if (!emailToDelete) {
//       return res.status(400).send("<h1>Email is required</h1>");
//     }

//     const result = await valid.deleteOne({ Email: emailToDelete });

//     if (result.deletedCount === 0) {
//       res.status(404).send("<h1>No matching user found to delete</h1>");
//     } else {
//       res.send("<h1>User deleted successfully</h1>");
//     }
//   } catch (err) {
//     console.log("Delete error:", err);
//     res.status(500).send("<h1>Error deleting user</h1>");
//   }
// };


// export var find1 = async (req,res)=>{ 

     
//       try {
//          var obj =  await valid.find(req.query);
//          res.status(200).send(obj);
//       } catch (error) {
//           res.status(500).json({"status":false});
//       }
      
// }
import jwt from 'jsonwebtoken'; // Used to generate JWT tokens for authentication
import rs from 'randomstring'; // Used to generate a random string as secret key
import "../Model/conn.js"; // DB connection file is being imported here
import valid from "../Model/val.js"; // The Mongoose schema/model for user data
import send from './mailer.js'; // Mailer function to send registration confirmation emails

// ========== LOGIN FUNCTION ==========
export var login = async (req, res) => {
  // Find user based on provided credentials
  var obj = await valid.find(req.body); 
  console.log(obj); // Log what was found

  if (obj.length == 0) {
    // If no matching user found
    res.status(500).json({ "Token": "error" });
  } else {
    // If user found, generate token
    const payload = { "subject": obj[0].Email }; // Email is used as payload
    const key = rs.generate(); // Generate random secret key
    const token = jwt.sign(payload, key); // Sign the token with secret key

    res.status(200).json({ "Token": token, "details": obj[0] }); // Send token and user details
    // res.send("login successfully"); // ❌ Redundant. Cannot send two responses in same call
  }
};

// ========== UPDATE PASSWORD FUNCTION ==========
export const updatePassword = async (req, res) => {
  try {
    const { email, oldPassword, newPassword, confirmPassword } = req.body; // Destructure input

    // Check if all fields are provided
    if (!email || !oldPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({ status: false, message: "All fields required" });
    }

    // Confirm that both new passwords match
    if (newPassword !== confirmPassword) {
      return res.status(400).json({ status: false, message: "Passwords do not match" });
    }

    // Find user by email
    const user = await valid.findOne({ Email: email });

    if (!user) {
      return res.status(404).json({ status: false, message: "User not found" });
    }

    // Check old password is correct
    if (user.Password !== oldPassword) {
      return res.status(401).json({ status: false, message: "Old password is incorrect" });
    }

    // Update password in DB
    await valid.updateOne({ Email: email }, { $set: { Password: newPassword } });
    res.status(200).json({ status: true, message: "Password updated successfully" });
  } catch (error) {
    console.error("Server error in updatePassword:", error);
    res.status(500).json({ status: false, message: "Server error" });
  }
};

// ========== SAVE/REGISTER FUNCTION ==========
export var save = async (req, res) => {
  console.log("Register API hit with:", req.body); // Debugging log

  let data = await valid.find(); // Fetch all records
  let l = data.length === 0 ? 1 : data.length + 1; // Assign UserId
  let details = { ...req.body, UserId: l, date_time: Date() }; // Compose full user object

  try {
    await valid.create(details); // Save user in DB
    send(details.Email, details.Password); // Send confirmation email
    res.send("<h1>Data Successfully added to database</h1>");
  } catch (err) {
    console.error("❌ Registration Error:", err.message);
    res.status(500).send("<h1>Registration Failed</h1>");
  }
};

// ========== FETCH USERS ==========
export var fetch = async (req, res) => {
  var obj = await valid.find(req.query); // Query DB using params if provided
  res.json({ "data": obj }); // Return found users
};

// ========== UPDATE FUNCTION ==========
export var upgrade = async (req, res) => {
  try {
    const condition = req.body.condition; // Which record to update
    const updateData = req.body.dtp; // What to update

    console.log("Update condition:", condition);
    console.log("Update values:", updateData);

    const result = await valid.updateOne(condition, { $set: updateData }); // Update operation

    if (result.matchedCount === 0) {
      res.status(404).send("<h1>No matching user found</h1>");
    } else {
      res.send("<h1>Data updated successfully</h1>");
    }
    navigate('/blog'); // ❌ Error: `navigate` is a frontend function, not usable in backend
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).send("<h1>Error updating user</h1>");
  }
};

// ========== DELETE FUNCTION ==========
export var remove = async (req, res) => {
  try {
    const emailToDelete = req.body.email; // Extract email

    if (!emailToDelete) {
      return res.status(400).send("<h1>Email is required</h1>");
    }

    const result = await valid.deleteOne({ Email: emailToDelete }); // Perform delete

    if (result.deletedCount === 0) {
      res.status(404).send("<h1>No matching user found to delete</h1>");
    } else {
      res.send("<h1>User deleted successfully</h1>");
    }
  } catch (err) {
    console.log("Delete error:", err);
    res.status(500).send("<h1>Error deleting user</h1>");
  }
};

// ========== FIND SPECIFIC USER ==========
export var find1 = async (req, res) => {
  try {
    var obj = await valid.find(req.query); // Use query to find specific user(s)
    res.status(200).send(obj); // Send found result
  } catch (error) {
    res.status(500).json({ "status": false }); // Handle error
  }
};








