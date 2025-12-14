import '../Model/conn.js';

import Proper from '../Model/propvalid.js'
import url from 'url';

import path from 'path';
import rs from 'randomstring'


export var save = async (req,res)=>{
       try {
           var image = req.files.File1
           var imgname=rs.generate()+"-"+Date.now()+"-"+image.name;
      
          
            let data =  await Proper.find();
            let l;
            if (data.length==0) {
              l=1;
            } else {
              l =  data.length+1;
            }
            
      
             var __dirname  =  url.fileURLToPath(new URL('.', import.meta.url));
      
             console.log(__dirname);
      
            //  var uploadpath = path.join(__dirname,"../../public/assets/upload",image.name);
             var uploadpath = path.join(__dirname, "../../public/assets/upload", imgname);  // ✅ use renamed image

             
            console.log(uploadpath)
              image.mv(uploadpath);
              

             let detail = {...req.body , pic: imgname ,User_Id:l , date:Date() };
             await  Proper.create(detail); 
      
              res.status(200).json({"status":true});
          
        } catch (error) {
            res.status(500).json({"status":false});
        }
            
            
             
      }
//       export const fetch = async (req, res) => {
//   try {
//     const data = await Proper.find();
//     res.json({ status: true, data });
//   } catch (err) {
//     res.status(500).json({ status: false, error: err.message });
//   }
// };
// Controller/Logicprop.js


// export var fetchData = async (req, res) => {
//   try {
//     const data = await Proper.find();
//     res.status(200).json({ status: true, data });
//   } catch (err) {
//     res.status(500).json({ status: false, message: err.message });
//   }
// };
export const fetchData = async (req, res) => {
  try {
    const { category } = req.query;

    let query = {};
    if (category) {
      query.category = category.toLowerCase(); // assuming saved in lowercase
    }

    const data = await Proper.find(query); // Proper is your model
    res.status(200).json({ status: true, data });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
};

   
       
