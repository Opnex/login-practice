// import React from "react";
// import "./Auth.css";

// const Dashboard = () => {
//   const logout = () => {
//     localStorage.removeItem("token");
//     window.location.reload();
//   };

//   return (
//     <div className="auth-container">
//       <div className="auth-card">
//         <h2> Welcome to Your Dashboard</h2>
//         <p>You’re successfully logged in.</p>
//         <button onClick={logout}>Logout</button>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;









import React from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

const Dashboard = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2> Welcome to Your Dashboard</h2>
        <p>You’re successfully logged in.</p>

        <button onClick={() => navigate("/expenses")} style={{ marginBottom: "10px" }}>
          Go to Expense Tracker
        </button>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
};

export default Dashboard;
