import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

// Layouts
import MainLayout from '../Routes/MainLayout' // You'll create this below
import AdminLayout from '../Components/Admin/AdminLayout'

// Public Pages
import Home from '../Pages/Home'
import LoginPage from '../Pages/LoginPage'
import SignUpPage from '../Pages/SignUpPage'
import FindTalentPage from '../Pages/FindTalentPage'
import UserRegister from "../Pages/UserRegister"
import TalentRegistration from '../Pages/TalentRegistration'


import MyBookingsPage from '../Components/user/MyBooking/MyBookingsPage'
import TalentDashboard from '../Components/Talent/TalentDashboard'
import BookingRequestsPage from '../Components/Talent/BoolingRequest.jsx/BookingRequestsPage'
import TalentProfilePageUserSide from '../Pages/TalentProfilePageUserSide'
import EditProfilePage from '../Components/Talent/EditProfile/EditProfilePage'
import ReviewsPage from '../Components/Talent/Review/ReviewsPage'
import UserProfilePage from "../Pages/UserProfilePage";

import AdminDashboard from '../Components/Admin/AdminDashboard'
import BookingsManagement from '../Components/Admin/BookingsManagement'
import CategoryManagement from '../Components/Admin/CategoryManagement'
import UserManagement from '../Components/Admin/UserManagement'
import TalentManagement from '../Components/Admin/TalentManagement'
// import SettingsManagement from '../Components/Admin/SettingsManagement'
import TalentProfileTalentSide from '../Components/Talent/TalentProfile/TalentProfileTalentSide'

import UserProtectedRoute from "../Routes/UserProtectedRoute";
import TalentProtectedRoute from "../Routes/TalentProtectedRoute";
import AdminProtectedRoute from './AdminProtectedRoute'
import AddAdmin from '../Components/Admin/AddAdmin'
import ReviewTalentPage from '../Pages/AllReviewGivenByUser'

const AppRoutes = () => {
  const router = createBrowserRouter([
    // --- 🔐 AUTH ROUTES (No Navbar, No Footer) ---
    // These are now at the top level so they don't inherit MainLayout styles
    { path: "/login", element: <LoginPage /> },
    { path: "/signup", element: <SignUpPage /> },
    { path: "/user-registration", element: <UserRegister /> },
    { path: "/talent-registration", element: <TalentRegistration /> },


    // --- 🌍 PUBLIC & USER ROUTES (With Navbar/Footer) ---
    {
      path: "/",
      element: <MainLayout />,
      children: [
        { index: true, element: <Home /> },
        { path: "find-talent", element: <FindTalentPage /> },
        { path: "/talent/:id", element: <TalentProfilePageUserSide /> },
        {
          path: "my-booking",
          element: (
            <UserProtectedRoute>
              <MyBookingsPage />
            </UserProtectedRoute>
          ),
        },
        {
          path: "my-profile",
          element: (
            <UserProtectedRoute>
              <UserProfilePage />
            </UserProtectedRoute>
          ),
        },
        { path: "reviewtalent", 
          element: (
          <UserProtectedRoute>
              <ReviewTalentPage /> 
            </UserProtectedRoute>),
        }
      ]
    },

    // --- 🎭 <T></T>ALENT DASHBOARD ROUTES ---
    {
      path: "/",
      element: <MainLayout />,
      children: [
        { index: true, element: <Home /> },
        {
          path: "dashboard",
          element: (
            <TalentProtectedRoute>
              <TalentDashboard />
            </TalentProtectedRoute>
          ),
        },
        {
          path: "bookings",
          element: (
            <TalentProtectedRoute>
              <BookingRequestsPage />
            </TalentProtectedRoute>
          ),
        },
        {
          path: "profile",
          element: (
            <TalentProtectedRoute>
              <TalentProfileTalentSide />
            </TalentProtectedRoute>
          ),
        },
        {
          path: "edit-profile",
          element: (
            <TalentProtectedRoute>
              <EditProfilePage />
            </TalentProtectedRoute>
          ),
        },
        {
          path: "reviews",
          element: (
            <TalentProtectedRoute>
              <ReviewsPage />
            </TalentProtectedRoute>
          ),
        },
      ]
    },

    // --- ⚙️ ADMIN PANEL ROUTES (AdminLayout) ---
    {
      path: "/admin",
      element: <AdminProtectedRoute>
        <AdminLayout />
      </AdminProtectedRoute>, 
      children: [
        { index: true, element: <AdminDashboard /> },
        { path: "bookings", element: <BookingsManagement /> },
        { path: "users", element: <UserManagement /> },
        { path: "talents", element: <TalentManagement /> },
        { path: "addAdmin", element: <AddAdmin /> },
        // { path: "categories", element: <CategoryManagement /> },
      ]
    }
  ])

  return <RouterProvider router={router} />
}

export default AppRoutes