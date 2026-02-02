import AuthForm from "../components/AuthForm";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const API = import.meta.env.VITE_API_BASE_URL;
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleLogin = async ({ email, password }) => {
    try {
      const { data } = await axios.post(`${API}/login`, { email, password });

      if (!data?.success) {
        return toast.error(data?.message || "Login failed");
      }

      toast.success("Login successful!");

      const { token, user = {} } = data;

      login({
        token,
        name: user.name,
        email: user.email,
        role: user.role,
      });

      const redirectPath =
        user.role === "admin" ? "/admin/dashboard" : "/";

      navigate(redirectPath, { replace: true });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  const handleClose = () => navigate("/");

  return (
    <AuthForm
      type="login"
      onSubmit={handleLogin}
      handleClose={handleClose}
    />
  );
};

export default Login;
