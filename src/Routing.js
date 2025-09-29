import React from "react";
import { Route, Routes } from "react-router-dom";
import MainPage from "./InnerPages/MainPage";
import AboutUs from "./InnerPages/AboutUs";
import Services from "./InnerPages/Services";
import BookServices from "./InnerPages/BookServices";
import Offers from "./InnerPages/Offers";
import ContactUs from "./InnerPages/ContactUs";
import NoPage from "./InnerPages/NoPage";
import Admin from "./Admin/Admin";
import Register from "./Admin/Register";
import AdminDashboard from "./Admin/AdminDashboard";
import AddService from "./Admin/AddService";
import DeleteService from "./Admin/DeleteService";
import EditService from "./Admin/EditService";
import AddSubService from "./Admin/AddSubService";
import SubServices from "./InnerPages/SubServices";
import ServiceProvider from "./InnerPages/ServiceProvider";
import AddServiceProvider from "./Admin/AddServiceProvider";
import DeleteServiceData from "./Admin/DeleteServiceData";
const Routing = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/services" element={<Services />} />
        <Route path="/subservice/:sid/:sname" element={<SubServices />} />
        <Route
          path="/providerdata/:sname/:subsname"
          element={<ServiceProvider />}
        />
        <Route path="/bookservice" element={<BookServices />} />
        <Route
          path="/bookservice/:sname1/:subsname1/:sprovider1"
          element={<BookServices />}
        />
        <Route path="/offers" element={<Offers />} />
        <Route path="/contactus" element={<ContactUs />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admindashboard" element={<AdminDashboard />}>
          <Route path="" element={<AddService />} />
          <Route path="deleteservice" element={<DeleteService />} />
          <Route path="addsubservice" element={<AddSubService />} />
          <Route path="addserviceprovider" element={<AddServiceProvider />} />
          <Route path="bookservicedata" element={<DeleteServiceData />} />
        </Route>
        <Route path="/editservice/:sid" element={<EditService />} />
        <Route path="*" element={<NoPage />} />
      </Routes>
    </>
  );
};

export default Routing;
