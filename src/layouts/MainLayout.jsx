import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/common/Sidebar';
import Footer from '../components/common/Footer';
import AOS from 'aos';

const MainLayout = () => {
  useEffect(() => {
    AOS.init({ duration: 500, once: true });
  }, []);

  return (
    <div className="d-flex">
      <Sidebar />
      <div id="page-content-wrapper" className="w-100 d-flex flex-column min-vh-100">
        <div className="container-fluid flex-grow-1" id="main-content">
          <Outlet />
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default MainLayout;