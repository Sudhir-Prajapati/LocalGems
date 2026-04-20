import React from 'react';
import { Outlet } from 'react-router-dom';
import UserNavbar from '../Components/UserNavbar';
import Footer from '../Components/Footer';
import ScrollToTop from '../Components/ScrollToTop';
import { useAuth } from "../context/AuthContext";

const MainLayout = () => {
  const { loading, user } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-white">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600 font-semibold">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC]">

      <ScrollToTop />

      <UserNavbar/>

      <main className="content-wrapper pt-[74px]">
        <Outlet />
      </main>

      <Footer role={user?.role}/>

    </div>
  );
};

export default MainLayout;