
// import { useState } from 'react';
// import axios from 'axios';

// // import {api_url} from './appurl.js'
// import { useNavigate } from 'react-router-dom'
// import { api_url } from './appurl.js';


// function Login() {
     
//     var navigate = useNavigate();

//     const [password,setpassword]=useState("")
//      const [email,setemail]=useState("")
//       const [output,setoutput]=useState()
   
     
//   var krish = {"Email":email,"Password":password}; 
   
    
//     function handle() {
//   axios.post(api_url + "/login", krish).then((res) => {
//     let x = res.data.details;

//     // Save all required data
//     localStorage.setItem("Token", res.data.Token);
//     localStorage.setItem("Name", x.UserName);
//     localStorage.setItem("Email", x.Email);
//     localStorage.setItem("user_id", x.UserId);
//     localStorage.setItem("Password", x.Password);
//     localStorage.setItem("Status", String(x.Status)); // ✅ force to string

//     setpassword("");
//     setemail("");

//     // ✅ Redirect based on role
//     if (String(x.Status) === "1") {
//       navigate("/userdetails");  // admin
//     } else {
//       navigate("/blog");         // normal user
//     }
//   }).catch((err) => {
//     setoutput("Invalid password or email");
//     console.log(err);
//   });
// }


//   return (
//    <>
//    <section id="register" style={{ background: "url('images/background-img.png') no-repeat" }}>

//     <div className="container ">
//       <div className="row my-5 py-5">
//         <div className="offset-md-3 col-md-6 my-5 ">
//           <h2 className="display-3 fw-normal text-center"> Login here To Get 20% Off on <span className="text-primary">first Purchase{output}</span>
//           </h2>
//           <form>
            
//             <div className="mb-3">
//               <input type="Email" value={email} onChange={(e) => setemail(e.target.value)} className="form-control-lg" id="email"
//                 placeholder="Enter Your Email Address"/>
//             </div>
           
//             <div className="mb-3">
//               <input type="Password" value={password} onChange={(e) => setpassword(e.target.value)}className="form-control-lg"  id="password1"
//                 placeholder="Enter Password"/>
//             </div> 
            

//             <div className="d-grid gap-2">
//               <button type="button" onClick={handle} className="btn btn-dark btn-lg rounded-1">Login it now</button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   </section>
// </>
//   )
// }


//   export default Login;
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { api_url } from './appurl.js';

function Login() {
  const navigate = useNavigate();

  const [password, setpassword] = useState('');
  const [email, setemail] = useState('');
  const [output, setoutput] = useState('');
  const [successMsg, setSuccessMsg] = useState(''); 

  var krish = { "Email": email, "Password": password };

  function handle() {
    axios.post(api_url + "/login", krish).then((res) => {
      let x = res.data.details;

      localStorage.setItem("Token", res.data.Token);
      localStorage.setItem("Name", x.UserName);
      localStorage.setItem("Email", x.Email);
      localStorage.setItem("user_id", x.UserId);
      localStorage.setItem("Password", x.Password);
      localStorage.setItem("Status", String(x.Status));

      setpassword('');
      setemail('');

      setSuccessMsg("Login Successful 🎉"); //  Show success message

      setTimeout(() => {
        if (String(x.Status) === "1") {
          navigate("/");
        } else {
          navigate("/blog");
        }
      }, 1500); // wait before redirect
    }).catch((err) => {
      setoutput("Invalid password or email");
      console.log(err);
    });
  }

  return (
    <>
      <section id="register" style={{ background: "url('images/background-img.png') no-repeat" }}>
        <div className="container ">
          <div className="row my-5 py-5">
            <div className="offset-md-3 col-md-6 my-5 ">
              <h2 className="display-5 fw-normal text-center">
                Login here To Get 20% Off on <span className="text-primary">first Purchase</span>
              </h2>
              {output && <p className="text-danger text-center">{output}</p>}
{successMsg && (
  <p style={{ color: 'green', fontWeight: 'bold', textAlign: 'center' }}>
    {successMsg}
  </p>
)}
              <form>
                <div className="mb-3">
                  <input type="Email" value={email} onChange={(e) => setemail(e.target.value)} className="form-control-lg form-control" placeholder="Enter Your Email Address" />
                </div>
                <div className="mb-3">
                  <input type="Password" value={password} onChange={(e) => setpassword(e.target.value)} className="form-control-lg form-control" placeholder="Enter Password" />
                </div>
                <div className="d-grid gap-2">
                  <button type="button" onClick={handle} className="btn btn-dark btn-lg rounded-1">Login it now</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Login;
