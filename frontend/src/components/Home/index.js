import {useEffect} from "react";
import Cookies from "js-cookie";
import {useNavigate} from "react-router-dom"
import "./index.css";

const Home = () => {
    const navigate=useNavigate()


  const handleLogout = () => {
    Cookies.remove("token"); // clear JWT cookie
    window.location.href = "/login"; // redirect to login
  };

 useEffect(() => {
    const token = Cookies.get("token");
    if (!token) {
      navigate("/login"); // redirect if not logged in
    }
  }, [navigate]);

  return (
    <div className="home-container">
      <div className="home-box">
        <h2>Welcome!</h2>
        <p>You are now logged in.</p>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
};

export default Home;
