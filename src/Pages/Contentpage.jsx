import AddFirm from "../Components/AddFirm";
import Login from "../Components/Login";
import Register from "../Components/Register";
import Navbar from "./Navbar";
import SIdebar from "./SIdebar";
import Addproducts from "../Components/Addproducts";
import { useState } from "react";
import Allproducts from "../Components/Allproducts";
import { useEffect } from "react";

const Contentpage = () => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [showregister, setshowregister] = useState(false);
  const [showlogin, setshowlogin] = useState(false);
  const [showaddfirm, setshowaddfirm] = useState(false);
  const [showaddproduct, setshowaddproduct] = useState(false);

  const [showallproducts, setshowallproducts] = useState(false);
  const [showlogout, setshowlogout] = useState(false);
  const firmname = localStorage.getItem("firmname");
  useEffect(() => {
    if (token) {
      setshowlogout(true);
    } else {
      setshowlogout(false);
    }
  }, [token]);

  // useEffect(() => {
  //   const firmname = localStorage.getItem("firmname");
  //   if (firmname) {
  //     setshowfirmtitle(false);

  //   }
  // }, []);

  const showlogouthandle = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("firmid");
    localStorage.removeItem("firmname");
    setToken(null);
    setshowlogin(true);
    setshowaddfirm(false);
    setshowaddproduct(false);
    setshowallproducts(false);
  };

  const showregisterhandle = () => {
    setshowregister(true);
    setshowlogin(false);
    setshowaddfirm(false);
    setshowaddproduct(false);

    setshowallproducts(false);
  };
  const showloginhandle = () => {
    setshowregister(false);
    setshowlogin(true);
    setshowaddfirm(false);
    setshowaddproduct(false);

    setshowallproducts(false);
  };
  const showaddfirmhandle = () => {
    setshowregister(false);
    setshowlogin(false);
    setshowaddfirm(true);
    setshowaddproduct(false);

    setshowallproducts(false);
  };
  const showaddproducthandle = () => {
    setshowregister(false);
    setshowlogin(false);
    setshowaddfirm(false);
    setshowaddproduct(true);

    setshowallproducts(false);
  };
  const showwelcomehandle = () => {
    setshowregister(false);
    setshowlogin(false);
    setshowaddfirm(false);
    setshowaddproduct(false);

    setshowallproducts(false);
  };

  const showallproductshandle = () => {
    setshowregister(false);
    setshowlogin(false);
    setshowaddfirm(false);
    setshowaddproduct(false);

    setshowallproducts(true);
  };
  return (
    <div>
      <Navbar
        showloginhandle={showloginhandle}
        showregisterhandle={showregisterhandle}
        showwelcomehandle={showwelcomehandle}
        showlogout={showlogout}
        showlogouthandle={showlogouthandle}
        showfirmtitle={firmname}
      />
      <div className="collection-form">
        <SIdebar
          showaddfirmhandle={showaddfirmhandle}
          showaddproducthandle={showaddproducthandle}
          showallproductshandle={showallproductshandle}
        />
        {showregister && <Register />}
        {showaddfirm && <AddFirm />}
        {showaddproduct && <Addproducts />}

        {showallproducts && <Allproducts />}
        {showlogin && <Login />}
      </div>
    </div>
  );
};

export default Contentpage;
