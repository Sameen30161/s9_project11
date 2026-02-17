import React, { useState, useEffect } from "react";

const Registration = () => {
  const [status, setStatus] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [retypePassword, setRetypePassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const btnSubmitClick = () => {
    alert("SUCCESSFULLY SUBMITTED");
  };

  const btnResetClick = () => {
    setUsername("");
    setPassword("");
    setRetypePassword("");
    setPasswordError("");
    setStatus(true);
  };

  // ✅ Validation Logic
  useEffect(() => {
    if (
      username.length >= 8 &&
      password !== "" &&
      password === retypePassword
    ) {
      setPasswordError("");
      setStatus(false); // Activate button
    } else {
      if (retypePassword !== "" && password !== retypePassword) {
        setPasswordError("Passwords do not match");
      } else {
        setPasswordError("");
      }
      setStatus(true); // Disable button
    }
  }, [username, password, retypePassword]);

  return (
    <>
      <style>{`
        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: linear-gradient(135deg, #667eea, #764ba2);
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
        }

        .container {
          background: white;
          padding: 40px;
          border-radius: 20px;
          box-shadow: 0 15px 30px rgba(0,0,0,0.2);
          width: 350px;
          text-align: center;
          transition: 0.3s;
        }

        h5 {
          font-size: 24px;
          margin-bottom: 20px;
          color: #333;
        }

        input {
          width: 100%;
          padding: 12px;
          margin: 10px 0;
          border-radius: 8px;
          border: 2px solid #ccc;
          outline: none;
          transition: 0.3s;
          font-size: 14px;
        }

        input:focus {
          border-color: #667eea;
          box-shadow: 0 0 8px rgba(102,126,234,0.4);
        }

        .valid {
          border-color: green !important;
        }

        .invalid {
          border-color: red !important;
        }

        button {
          padding: 10px 18px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          font-weight: bold;
          margin-top: 15px;
          margin-right: 10px;
          transition: 0.3s;
        }

        .submit-btn {
          background-color: #667eea;
          color: white;
        }

        .submit-btn:hover {
          background-color: #5a67d8;
        }

        .submit-btn:disabled {
          background-color: #bbb;
          cursor: not-allowed;
          opacity: 0.7;
        }

        .reset-btn {
          background-color: #f56565;
          color: white;
        }

        .reset-btn:hover {
          background-color: #e53e3e;
        }

        .error-text {
          color: red;
          font-size: 13px;
        }

        .status-text {
          margin-top: 15px;
          font-weight: bold;
        }
      `}</style>

      <div className="container">
        <h5>Registration</h5>

        <input
          type="text"
          placeholder="Enter username (min 8 characters)"
          value={username}
          className={username.length >= 8 ? "valid" : ""}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="Retype password"
          value={retypePassword}
          className={
            retypePassword === ""
              ? ""
              : password === retypePassword
              ? "valid"
              : "invalid"
          }
          onChange={(e) => setRetypePassword(e.target.value)}
        />

        <div className="error-text">{passwordError}</div>

        <input type="email" placeholder="Enter email id" />

        <button
          className="submit-btn"
          disabled={status}
          onClick={btnSubmitClick}
        >
          Submit
        </button>

        <button className="reset-btn" onClick={btnResetClick}>
          Reset
        </button>

        <div className="status-text">
          {status ? "Form Invalid " : "Form Valid ✅"}
        </div>
      </div>
    </>
  );
};

export default Registration;
