import { useState, useEffect } from 'react';
import axios from 'axios';
import { api_url } from './appurl';

function UpdatePassword() {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [storedPassword, setStoredPassword] = useState('');
  const [email, setEmail] = useState('');
  const [output, setOutput] = useState('');

  useEffect(() => {
    const loggedInEmail = localStorage.getItem("Email");
    setEmail(loggedInEmail);

    // Get current password from DB
    axios.get(api_url + "/find", {
      params: { Email: loggedInEmail }
    })
    .then((res) => {
      const user = res.data[0];
      setStoredPassword(user.Password);
    })
    .catch((err) => {
      console.log("Error fetching password:", err);
    });
  }, []);

  function handlePasswordUpdate() {
    // Step 1: Check if old password matches DB
    if (oldPassword !== storedPassword) {
      setOutput("❌ Old password does not match.");
      return;
    }

    // Step 2: Check if new passwords match
    if (newPassword !== confirmPassword) {
      setOutput("❌ New passwords do not match.");
      return;
    }

    // Step 3: Update password
    const data = {
      condition: { Email: email },
      dtp: { Password: newPassword }
    };

    axios.patch(api_url + "/update", data)
      .then((res) => {
        setOutput("✅ Password updated successfully!");
        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('');
      })
      .catch((err) => {
        console.log(err);
        setOutput("❌ Error updating password.");
      });
  }

  return (
    <>
      <section id="update-password" style={{ background: "url('images/background-img.png') no-repeat" }}>
        <div className="container">
          <div className="row my-5 py-5">
            <div className="offset-md-3 col-md-6 my-5">
              <h2 className="display-4 fw-normal text-center">
                Update <span className="text-primary">Password</span>
              </h2>

              {output && (
                <p className="text-center fw-bold" style={{ color: output.includes("✅") ? "green" : "red" }}>
                  {output}
                </p>
              )}

              <form>
                <div className="mb-3">
                  <input
                    type="password"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    className="form-control form-control-lg"
                    placeholder="Enter old password"
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="form-control form-control-lg"
                    placeholder="Enter new password"
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="form-control form-control-lg"
                    placeholder="Confirm new password"
                  />
                </div>

                <div className="d-grid gap-2">
                  <button
                    type="button"
                    onClick={handlePasswordUpdate}
                    className="btn btn-dark btn-lg rounded-1"
                  >
                    Update Password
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

export default UpdatePassword;
