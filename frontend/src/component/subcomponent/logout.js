import { Navigate } from 'react-router-dom'

function Logout() {
 
    localStorage.removeItem('Token');
     localStorage.removeItem('Name');
      localStorage.removeItem('PIN');
       localStorage.removeItem('email');
        localStorage.removeItem('user_id');


  return (
    <>      
     
      <Navigate to="/login"/>

    </>  
   
  );
}

export default Logout;
