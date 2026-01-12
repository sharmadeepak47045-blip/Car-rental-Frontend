import { Routes, Route, useLocation } from "react-router-dom";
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

import { Toaster } from "react-hot-toast";
import Profile from "./pages/Profile";

const App = () => {
  const location = useLocation();
  const background = location.state?.background;

  return (
    <>
      <Header />
      <Toaster
        position="top-center"
      />


      <Routes location={background || location}>
        <Route
          path="/"
          element={
            <>
              <section id="home" className="scroll-mt-24">
                <Home />
              </section>

              <section id="cars" className="scroll-mt-24">
                <Car />
              </section>

              <CarBanner />

              <section id="experience" className="scroll-mt-24">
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

      </Routes>

      {background && (
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      )}

      <Footer />
    </>
  );
};

export default App;
