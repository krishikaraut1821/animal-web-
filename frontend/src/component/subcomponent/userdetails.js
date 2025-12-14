
import { useEffect, useState } from "react";
import axios from "axios";
import { api_url } from "./appurl";

function Userdetails() {
  const [data, setdata] = useState([]);

  useEffect(() => {
    axios.get(api_url + "/fetch").then((res) => {
      setdata(res.data.data); // data from backend
    });
  }, []);

  
  function deleteuser(email) {
  axios
    .delete(api_url + "/delete", { data: { email: email } }) // Send email in request body
    .then(() => {
      setdata(data.filter(user => user.Email !== email)); //  Remove from frontend list
    })
    .catch((err) => {
      console.error("Error deleting user:", err);
      alert("Error deleting user");
    });
}


  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">All User Details</h2>
      <table className="table table-bordered table-striped text-center">
        <thead className="table-dark">
          <tr>
            <th>S.no</th>
            <th>UserName</th>
            <th>Email</th>
            <th>Number</th>
            <th>Password</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
  {data.map((user, index) => (
    <tr key={user.UserId}>
      <td>{index + 1}</td> 
      <td>{user.UserName}</td>
      <td>{user.Email}</td>
      <td>{user.number}</td>
      <td>{user.Password}</td>
    
      <td>
  {user.Status !== "1" && (
    <button
      className="btn btn-danger"
      onClick={() => deleteuser(user.Email)} //  pass Email
    >
      Delete
    </button>
  )}
</td>

    </tr>
  ))}
</tbody>

      </table>
    </div>
  );
}

export default Userdetails;
