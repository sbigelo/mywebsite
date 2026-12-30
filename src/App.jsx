import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LawnCare from './LawnCare';
import Home from './Home/index.jsx';

const App = () => {

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lawncare" element={<LawnCare />} />
      </Routes>
    </>
  );
};

export default App;
