import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Women from "../pages/Women";
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <Routes>
        <Route path="/women" element={<Women />}>
          <Route path="Grooming" element={<h2>Grooming</h2>} />
          <Route path="Shirt" element={<h2>Shirt</h2>} />
          <Route path="Trouser" element={<h2>Trouser</h2>} />
          <Route path="Jewellery" element={<h2>Jewellery</h2>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
