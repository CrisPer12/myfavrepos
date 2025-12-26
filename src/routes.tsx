import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Pages
import Home from './pages/home';
import Repository from './pages/repository';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/repository/:owner/:repo" element={<Repository />} />
      </Routes>
    </BrowserRouter>
  );
}
