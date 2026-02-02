import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./components/details/home";
import Car from "./components/details/Car";
import CarBanner from "./components/details/CarBanner";
import Experience from "./components/details/Experience";
import Subscribe from "./components/details/Subscribe";

import AllCars from "./pages/AllCars";
import Login from "./pages/login";
import Register from "./pages/register";
import Profile from "./pages/Profile";

import Dashboard from "./pages/owner/Dashboard";
import AddCar from "./pages/owner/AddCar";
import AdminLayout from "./components/AdminLayout";

import { Toaster } from "react-hot-toast";

const App = () => {
  const location = useLocation();
  const background = location.state?.background;
  const { user } = useContext(AuthContext);

  const isAdminRoute = location.pathname.startsWith("/admin");

  const AdminRoute = ({ children }) => {
    if (!user) return <Navigate to="/login" replace />;
    if (user.role !== "admin") return <Navigate to="/" replace />;
    return children;
  };

  return (
    <>
      {!isAdminRoute && <Header />}

      <Toaster position="top-center" />

      <Routes location={background || location}>
        <Route
          path="/"
          element={
            <>
              <section id="home">
                <Home />
              </section>
              <section id="cars">
                <Car />
              </section>
              <CarBanner />
              <section id="experience">
                <Experience />
              </section>
              <Subscribe />
            </>
          }
        />

        <Route path="/car" element={<AllCars />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />

        {/* ================= ADMIN ROUTE ================= */}
       
      </Routes>





 <Routes>
  <Route
    path="/admin"
    element={
      <AdminRoute>
        <AdminLayout />
      </AdminRoute>
    }
  >
    <Route path="dashboard" element={<Dashboard />} />
    <Route path="cars" element={<AddCar />} />
  </Route>
</Routes>






      {background && (
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      )}

      {!isAdminRoute && <Footer />}
    </>
  );
};

export default App;
