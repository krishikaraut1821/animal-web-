import { useState, useEffect } from 'react';
import axios from 'axios';
import { api_url } from './appurl';

function Edit() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [number, setNumber] = useState('');

  const [output, setOutput] = useState('');

  useEffect(() => {
    const loggedInEmail = localStorage.getItem("Email");

    axios.get(api_url + "/find", {
      params: { Email: loggedInEmail }
    })
    .then((res) => {
      const user = res.data[0];
      setName(user.UserName);
      setEmail(user.Email);
      setNumber(user.number);
     
    })
    .catch((err) => {
      console.log("Error fetching user data:", err);
    });
  }, []);

  function handleUpdate() {
    const data = {
      condition: { Email: email },
      dtp: { UserName: name, number: number }
    };

    axios.patch(api_url + "/update", data)
      .then((res) => {
        setOutput("✅ Profile updated successfully!");
      })
      .catch((err) => {
        console.log(err);
        setOutput("❌ Error updating profile.");
      });
  }

  return (
    <>
      <section id="register" style={{ background: "url('images/background-img.png') no-repeat" }}>
        <div className="container">
          <div className="row my-5 py-5">
            <div className="offset-md-3 col-md-6 my-5">
              <h2 className="display-3 fw-normal text-center">
                Update <span className="text-primary">Profile</span>
              </h2>

              {output && (
                <p className="text-center fw-bold" style={{ color: 'green' }}>
                  {output}
                </p>
              )}

              <form>
                <div className="mb-3">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="form-control form-control-lg"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="text"
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                    className="form-control form-control-lg"
                    placeholder="Enter your number"
                  />
                </div>

                {/* <div className="mb-3">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="form-control form-control-lg"
                    placeholder="Enter your password"
                  />
                </div> */}

                <div className="d-grid gap-2">
                  <button
                    type="button"
                    onClick={handleUpdate}
                    className="btn btn-dark btn-lg rounded-1"
                  >
                    Update Profile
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

export default Edit;
