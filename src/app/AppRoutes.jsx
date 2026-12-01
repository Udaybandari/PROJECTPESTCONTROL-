import { Routes, Route } from "react-router-dom";

import Navbar from "../Components/Navbar";

import { Outlet } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Services from "../pages/Services";
import Process from "../pages/Process";
import Gallery from "../pages/Gallery";
import Contact from "../pages/Contact";
import Footer from "../Components/Footer";
import ScrollTop from "../Components/ScrollTop"
import AllServices from "../pages/AllServices";
const MainLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
   <Footer/>
    </>
  );
};
const AppRoutes = () => {
  return (
    <>
   <ScrollTop/>
 <Routes>
 
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="/allservices" element={ <AllServices/>} />
        {/* <Route path="services/:id" element={<ServiceDetails />} /> */}
        <Route path="process" element={<Process />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
    </>
  );
};

export default AppRoutes;