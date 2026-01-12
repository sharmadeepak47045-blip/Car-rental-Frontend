import AuthForm from "../components/AuthForm";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Login = () => {
  const API = import.meta.env.VITE_API_BASE_URL;
  const navigate = useNavigate();

 const handleLogin = async (data) => {
  try {
    // send only email & password
    const loginData = {
      email: data.email,
      password: data.password
    };

    console.log("Sending login data:", loginData);

    const res = await axios.post(`${API}/login`, loginData);
if (res.data?.success) {
  toast.success("Login successful!", { duration: 2000 });

  const userObj = res.data.user || {}; 
  const userData = {
    token: res.data.token || "",
    name: userObj.name || res.data.name || "",
    email: userObj.email || res.data.email || "",
  };

  console.log("Saving to localStorage:", userData); // debug

  localStorage.setItem("user", JSON.stringify(userData));

  setTimeout(() => handleClose(), 1500);
} else {
  toast.error(res.data?.message || "Login failed", { duration: 2000 });
}


  } catch (error) {
    console.error("Login error full:", error);
    console.error("Error response:", error.response);

    toast.error(
      error.response?.data?.message || error.message || "Something went wrong",
      { duration: 2000 }
    );
  }
};

 
  const handleClose = () => {
    navigate("/", { replace: true });
  };

  return <AuthForm type="login" onSubmit={handleLogin} handleClose={handleClose} />;
};

export default Login;
