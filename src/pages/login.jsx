import AuthForm from "../components/AuthForm";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const API = import.meta.env.VITE_API_BASE_URL;
  const navigate = useNavigate();
  const { login } = useContext(AuthContext); //  ADD

  const handleLogin = async (data) => {
    try {
      const res = await axios.post(`${API}/login`, {
        email: data.email,
        password: data.password
      });

      if (res.data?.success) {
        toast.success("Login successful!", { duration: 2000 });

        const userObj = res.data.user || {};
        const userData = {
          token: res.data.token || "",
          name: userObj.name || "",
          email: userObj.email || "",
          profileImage: userObj.profileImage || ""
        };

        login(userData); 

        setTimeout(() => navigate("/", { replace: true }), 1500);
      } else {
        toast.error(res.data?.message || "Login failed");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };
  const handleClose = () => {
    navigate("/", { replace: true });
  };


  return <AuthForm type="login" onSubmit={handleLogin} handleClose={handleClose} />;
};

export default Login;
