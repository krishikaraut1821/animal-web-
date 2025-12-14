// import { useState } from 'react';
// import { cat_url } from './appurl.js';
// import axios from 'axios';
// // import{cat_url} from './appurl.js'

// import { useNavigate } from 'react-router-dom'
// function Upload() {
// const [name,setname]=useState()
//  const [price,setprice]=useState()
//   const [file,setfile]=useState()

//    const [output,setoutput]=useState()

//    function filehandle(e){   
//          setfile(e.target.files[0])
//    }

 
//   function handle() {

//   try{
//       var fom = new FormData();

//        fom.append('name', name);

//        fom.append('price',price);

//        fom.append('File1',file);
       
//       const config={'content-type':'multipart/form-data'}
    

//     axios.post(cat_url+"/Upload",fom,config)
//     console.log(`name:${name} File1:${file}`)
//   }catch(err){
//     console.log(err);
//   }
    
//  }

 
//   return (
//    <>
//    <section id="register" style={{background: "url('images/background-img.png')",repeat:" no-repeat"}}>
//     <div className="container ">
//       <div className="row my-5 py-5">
//         <div className="offset-md-3 col-md-6 my-5 ">
//           <h2 className="display-3 fw-normal text-center"> Upload your product !!</h2>
//           <h3>{output} </h3>
//           <form>
//             <div className="mb-3">

//               <input type="Name"  value={name}  onChange={(e) => setname(e.target.value)} className="form-control form-control-lg"  id="Name"
//                 placeholder="product name"/>
//             </div>
//             <div className="mb-3">
//               <input type="number" value={price}  onChange={(e) => setprice(e.target.value)}className="form-control form-control-lg"  id="price"
//                 placeholder="your price"/>
//             </div>
//             <div className="mb-3">
//               <input type="file"  onChange = {filehandle}  className="form-control form-control-lg" id="file"
//                 placeholder="upload your"/>
//                 <div className="d-grid gap-2">
//               <button type="button"  onClick={handle} className="btn btn-dark btn-lg rounded-1">upload</button>
               
//             </div>
//             </div>
            

           
            
//           </form>
//         </div>
//       </div>
//     </div>
    
//   </section>
//    </>
//   );
// }
//   export default Upload;
import { useState } from 'react';
import { cat_url } from './appurl.js';
import axios from 'axios';

function Upload() {
  const [name, setname] = useState("");
  const [price, setprice] = useState("");
  const [file, setfile] = useState(null);
  const [category, setcategory] = useState(""); // ✅ new
  const [output, setoutput] = useState("");

  function filehandle(e) {
    setfile(e.target.files[0]);
  }

  function handle() {
    try {
      var fom = new FormData();
      fom.append('name', name);
      fom.append('price', price);
      fom.append('File1', file);
      fom.append('category', category); // ✅ include category

      const config = { 'content-type': 'multipart/form-data' };

      axios.post(cat_url + "/Upload", fom, config).then((res) => {
        if (res.data.status) {
          setoutput("Product uploaded successfully ✅");
          setname("");
          setprice("");
          setfile(null);
          setcategory(""); // ✅ reset
        } else {
          setoutput("Upload failed ❌");
        }
      });

    } catch (err) {
      console.log(err);
      setoutput("Error uploading ❌");
    }
  }

  return (
    <>
      <section id="register" style={{ background: "url('images/background-img.png')", repeat: "no-repeat" }}>
        <div className="container">
          <div className="row my-5 py-5">
            <div className="offset-md-3 col-md-6 my-5">
              <h2 className="display-3 fw-normal text-center">Upload your product !!</h2>
              <h3>{output}</h3>
              <form>
                <div className="mb-3">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setname(e.target.value)}
                    className="form-control form-control-lg"
                    placeholder="Product Name"
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setprice(e.target.value)}
                    className="form-control form-control-lg"
                    placeholder="Your Price"
                  />
                </div>

                {/* ✅ Category Dropdown */}
                <div className="mb-3">
                  <select
                    className="form-control form-control-lg"
                    value={category}
                    onChange={(e) => setcategory(e.target.value)}
                  >
                    <option value="">Select Category</option>
                    <option value="food">food</option>
                    <option value="clothes">Clothes</option>
                  </select>
                </div>

                <div className="mb-3">
                  <input
                    type="file"
                    onChange={filehandle}
                    className="form-control form-control-lg"
                  />
                </div>

                <div className="d-grid gap-2">
                  <button type="button" onClick={handle} className="btn btn-dark btn-lg rounded-1">
                    Upload
                  </button>
                </div>

              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Upload;
