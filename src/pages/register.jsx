import AuthForm from "../components/AuthForm";
import axios from "axios";
import {  useNavigate } from "react-router-dom";


const Register = () => {
  const API = import.meta.env.VITE_API_BASE_URL;
    const navigate = useNavigate();


  const handleRegister = async (data) => {
    try {
      const res = await axios.post(`${API}/signup`, data);
      console.log("Register success:", res.data);
       if(res.data.success){
        handleClose()

      }
      
    } catch (error) {
      console.error(
        "Register error:",
        error.response?.data || error.message
      );
    }
  };
  const handleClose = () => {
    navigate("/", { replace: true });
  };

  return <AuthForm type="register" onSubmit={handleRegister}handleClose={handleClose}/>;
};

export default Register;
