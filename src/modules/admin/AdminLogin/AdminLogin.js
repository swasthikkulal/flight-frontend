// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const AdminLogin = () => {
//   const [adminId, setAdminId] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();
//   async function loginUser(event) {


//     event.preventDefault();
//     const response = await fetch("http://localhost:6500/adminlogin", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         adminId,
//         password,
//       }),
//     });

//     const data = await response.json();

//     if (data.admin) {
//       localStorage.setItem("token", data.admin);
//       alert("Login successful");
//       navigate("/dashboard", {
//         state: {
//           adminId: adminId,
//         },
//       });

//     }

//   }

//   return (
//     <div className="container" >
//       <div className="row mt-5">
//         <div className="col d-flex justify-content-center mt-5">
//           <div>
//             <h5 classNamr="text-center">Admin login</h5>
//             <form onSubmit={loginUser} className="form-group">
//               <input
//                 value={adminId}
//                 onChange={(e) => setAdminId(e.target.value)}
//                 type="text"
//                 placeholder="Admin ID"
//                 class="form-control mt-5"
//               />
//               <br />
//               <input
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 type="password"
//                 placeholder="Password"
//                 class="form-control"
//               />
//               <br />
//               <input type="submit" value="Login" className="btn btn-success" />
//             </form>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminLogin;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";

const AdminLogin = () => {
  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function loginUser(event) {
    event.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:6500/adminlogin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          adminId,
          password,
        }),
      });

      const data = await response.json();

      if (data.admin) {
        localStorage.setItem("token", data.admin);
        // Success animation
        document.body.classList.add('login-success');
        setTimeout(() => {
          navigate("/dashboard", {
            state: { adminId: adminId },
          });
        }, 800);
      } else {
        setError("Invalid Admin ID or Password");
      }
    } catch (err) {
      setError("Server connection failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="admin-login-wrapper">
      {/* Animated Background */}
      <div className="admin-bg">
        <div className="bg-overlay"></div>
        <div className="floating-icons">
          <i className="fas fa-plane"></i>
          <i className="fas fa-users"></i>
          <i className="fas fa-chart-line"></i>
          <i className="fas fa-ticket-alt"></i>
        </div>
      </div>

      <div className="admin-login-container">
        {/* Header */}
        <div className="login-header">
          <div className="admin-logo">
            <i className="fas fa-user-shield"></i>
          </div>
          <h1 className="login-title">Admin Portal</h1>
          <p className="login-subtitle">Flight Booking Management System</p>
        </div>

        {/* Login Form */}
        <div className="login-card">
          <form onSubmit={loginUser} className="login-form">
            {error && (
              <div className="alert alert-danger alert-dismissible fade show" role="alert">
                <i className="fas fa-exclamation-triangle me-2"></i>
                {error}
              </div>
            )}

            <div className="form-group mb-4">
              <label className="form-label">
                <i className="fas fa-id-badge me-2"></i>Admin ID
              </label>
              <div className="input-group">
                <span className="input-icon-left">
                  <i className="fas fa-user"></i>
                </span>
                <input
                  value={adminId}
                  onChange={(e) => setAdminId(e.target.value)}
                  type="text"
                  placeholder="Enter your Admin ID"
                  className="form-control admin-input"
                  disabled={isLoading}
                  required
                />
              </div>
            </div>

            <div className="form-group mb-4">
              <label className="form-label">
                <i className="fas fa-lock me-2"></i>Password
              </label>
              <div className="input-group">
                <span className="input-icon-left">
                  <i className="fas fa-lock"></i>
                </span>
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  placeholder="Enter your password"
                  className="form-control admin-input"
                  disabled={isLoading}
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="btn-login btn-lg w-100"
              disabled={isLoading || !adminId || !password}
            >
              {isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                  Signing In...
                </>
              ) : (
                <>
                  <i className="fas fa-sign-in-alt me-2"></i>
                  Access Dashboard
                </>
              )}
            </button>
          </form>

          {/* Features */}
          <div className="admin-features mt-4">
            <div className="feature-item">
              <i className="fas fa-plane-departure text-primary"></i>
              <span>Flight Management</span>
            </div>
            <div className="feature-item">
              <i className="fas fa-users text-success"></i>
              <span>Passenger Control</span>
            </div>
            <div className="feature-item">
              <i className="fas fa-chart-bar text-warning"></i>
              <span>Analytics Dashboard</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="login-footer">
          <p>&copy; 2026 Avian Airlines Admin Portal</p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;

