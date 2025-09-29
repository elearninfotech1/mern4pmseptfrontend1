import React from "react";
import { NavLink } from "react-router-dom";
import adminStyles from "./adminstyles.module.css";
const AdminSidebar = () => {
  return (
    <ul className={adminStyles.adminSidebar}>
      <li>
        <NavLink to="">Add Service</NavLink>
      </li>
      <li>
        <NavLink to="deleteservice">Delete&Edit Service</NavLink>
      </li>
      <li>
        <NavLink to="addsubservice">Add Sub Service</NavLink>
      </li>
      <li>
        <NavLink to="deletesubservice">Delete&Edit Sub Service</NavLink>
      </li>
      <li>
        <NavLink to="addserviceprovider">Add Service Provider</NavLink>
      </li>
      <li>
        <NavLink to="deleteserviceprovider">
          Delete&Edit Service Provider
        </NavLink>
      </li>
      <li>
        <NavLink to="addoffers">Add Offers</NavLink>
      </li>
      <li>
        <NavLink to="deleteoffers">Delete&Edit Offers</NavLink>
      </li>
      <li>
        <NavLink to="bookservicedata">Book Service Data</NavLink>
      </li>
    </ul>
  );
};

export default AdminSidebar;
