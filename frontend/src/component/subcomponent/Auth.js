
// import { useNavigate, useLocation } from 'react-router-dom';
// import { useEffect } from 'react';

// function Auth() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const path = location.pathname;

//   useEffect(() => {
//     const token = localStorage.getItem("Token");
//     const status = localStorage.getItem("Status");

//     // Not logged in? Block sensitive routes
//     if ((path === "/userdetails" || path === "/blog" || path === "/upload" || path === "/clothes"|| path === "/food"||path === "/edit"||path === "/updatepassword") && !token) {
//       navigate("/login");
//     }

//     // Only allow admin to access /userdetails
//     if (path === "/userdetails" && status !== "1") {
//       navigate("/");
//     }
//   }, [path]);

//   return null;
// }

// export default Auth;


import { useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

function Auth() {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;

  useEffect(() => {
    const token = localStorage.getItem("Token");
    const status = localStorage.getItem("Status"); // "1" for admin, "0" or null for user

    //  Block all protected routes if not logged in
    if (
      ["/userdetails", "/blog", "/upload", "/clothes", "/food", "/edit", "/updatepassword"].includes(path) &&
      !token
    ) {
      navigate("/login");
    }

    // Block normal users from accessing /userdetails
    if (path === "/userdetails" && status !== "1") {
      navigate("/");
    }

    // Block normal users from accessing /upload
    if (path === "/upload" && status !== "1") {
      navigate("/");
    }
  }, [path]);

  return null;
}

export default Auth;
