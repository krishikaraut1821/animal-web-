
// import { useState } from 'react';
// import axios from 'axios';
// import { api_url } from './appurl';


// function Registration() {
//   const [name, setName] = useState('');
//    const [email, setEmail] = useState('');
//    const [number,setNumber] = useState('');
//     const [password, setPassword] = useState('');
//     const [message, setMessage] = useState("");

//         var data1 = { 'UserName': name, 'Email': email, 'Password': password, 'number': number };


//     function handle(e) {

//         // e.preventDefault(); // stop form reload
//         // console.log(data);

//         axios.post(api_url+"/register",data1).then((res)=>{
//         console.log(res);
//         setMessage("✅ Registered Successfully!");
//     }).catch((err)=>{
//         console.log(err);
//         setMessage("❌ Registration failed. Please try again.");
//     });
//     }
//   return (
//    <>
//    <section id="register" style={{background: "url('images/background-img.png')",repeat:" no-repeat"}}>
//     <div className="container ">
//       <div className="row my-5 py-5">
//         <div className="offset-md-3 col-md-6 my-5 ">
//           <h2 className="display-3 fw-normal text-center"> Register here to Get 20% Off on <span class="text-primary">first Purchase</span>
//           </h2>
//           <form>
//             <div className="mb-3">
//               <input type="Name"value={name} onChange={(e) => setName(e.target.value)} className="form-control form-control-lg"  id="Name"
//                 placeholder="Enter Your Name"/>
//             </div>
//             <div className="mb-3">
//               <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}className="form-control form-control-lg"  id="email"
//                 placeholder="Enter Your Email Address"/>
//             </div>
//             <div className="mb-3">
//               <input type="number" value={number} onChange={(e) => setNumber(e.target.value)}className="form-control form-control-lg" id="number"
//                 placeholder="Enter Your number"/>
//             </div>
//             <div className="mb-3">
//               <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}className="form-control form-control-lg"  id="password1"
//                 placeholder="Create Password"/>
//             </div>
            

//             <div className="d-grid gap-2">
//               <button type="button" value={name} onClick={handle} className="btn btn-dark btn-lg rounded-1">Register it now</button>
               
//             </div>
            
//           </form>
//         </div>
//       </div>
//     </div>
    
//   </section>
// </>
//   )}

//   export default Registration;
import { useState } from 'react';
import axios from 'axios';
import { api_url } from './appurl';

function Registration() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [number, setNumber] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(''); // ✅ message state

  const data1 = {
    UserName: name,
    Email: email,
    Password: password,
    number: number,
  };

  function handle(e) {
    axios
      .post(api_url + '/register', data1)
      .then((res) => {
        console.log(res);
        setMessage('✅ Registered Successfully!');

        // Clear inputs
        setName('');
        setEmail('');
        setNumber('');
        setPassword('');
      })
      .catch((err) => {
        console.log(err);
        setMessage('❌ Registration failed. Please try again.');
      });
  }

  return (
    <>
      <section id="register" style={{ background: "url('images/background-img.png') no-repeat" }}>
        <div className="container">
          <div className="row my-5 py-5">
            <div className="offset-md-3 col-md-6 my-5">
              <h2 className="display-3 fw-normal text-center">
                Register here to Get 20% Off on <span className="text-primary">first Purchase</span>
              </h2>

              {/* ✅ Show message here */}
              {message && (
                <div className="alert alert-info text-center fw-bold mt-3">
                  {message}
                </div>
              )}

              <form>
                <div className="mb-3">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="form-control form-control-lg"
                    placeholder="Enter Your Name"
                  />
                </div>
                {/* <div className="mb-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="form-control form-control-lg"
                    placeholder="Enter Your Email Address"
                  />
                </div> */}
                <div className="mb-3">
                <input
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="form-control form-control-lg"
  placeholder="Enter Your Email Address"
  autoCapitalize="none"
  spellCheck="false"
  style={{ textTransform: 'none' }} 
/>
</div>
                
                <div className="mb-3">
                  <input
                    type="number"
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                    className="form-control form-control-lg"
                    placeholder="Enter Your Number"
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="form-control form-control-lg"
                    placeholder="Create Password"
                  />
                </div>
                <div className="d-grid gap-2">
                  <button type="button" onClick={handle} className="btn btn-dark btn-lg rounded-1">
                    Register it now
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

export default Registration;
