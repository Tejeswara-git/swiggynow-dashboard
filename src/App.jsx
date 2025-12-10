import React from "react";
import Contentpage from "./Pages/Contentpage";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import Login from "./Components/Login";
import Register from "./Components/Register";
import AddFirm from "./Components/AddFirm";
import Addproducts from "./Components/Addproducts";
import Welcome from "./Components/Welcome";
import Error from "./Components/Error";

const App = () => {
  return (
    <div>
      <Contentpage />

      {/* <Routes>
        <Route path="/*" element={<Error />} />
      </Routes> */}
    </div>
  );
};

export default App;
