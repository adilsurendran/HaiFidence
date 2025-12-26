import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminLayout from "./components/admin/AdminLayout";
import AdminHome from "./components/admin/AdminHome";
import NgoRegister from "./components/admin/NGO/NgoRegister";
import ViewNgos from './components/admin/NGO/ViewNgos';
import EditNgo from './components/admin/NGO/EditNgo';
import Login from './components/Login';
import DonorRegister from './components/DonorRegister';
import PatientRegister from './components/PatientRegister';
import NgoDashboard from './components/NGO/NgoDashboard';
import NgoLayout from './components/NGO/NgoLayout';
import ViewPatient from './components/admin/Patient/ViewPatient';
import ViewDonor from './components/admin/Donor/ViewDonor';
import CreateAwareness from './components/admin/CreateAwareness';
import ViewAwareness from './components/admin/ViewAwareness';
import AwarenessFeed from './components/NGO/AwarenessFeed';
import AdminNotifications from './components/admin/AdminNotifications';
import NgoNotifications from './components/NGO/NgoNotifications';
import NgoCampaigns from './components/NGO/NgoCampaigns';


function App() {

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login></Login>}/>
        <Route path='/donor/register' element={<DonorRegister/>}/>
        <Route path='/patient/register' element={<PatientRegister/>}/>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminHome />} />
          <Route path="ngo-register" element={<NgoRegister />} />
            <Route path="ngos" element={<ViewNgos />} />
            <Route path="ngos/edit/:id" element={<EditNgo />} />
            <Route path="patients" element={<ViewPatient />} />
            <Route path="donors" element={<ViewDonor />} />
            <Route path="create/awareness" element={<CreateAwareness />} />
            <Route path="get/awareness" element={<ViewAwareness />} />
            <Route path="notifications" element={<AdminNotifications />} />
        </Route>
        <Route path="/ngo" element={<NgoLayout />}>
  <Route index element={<NgoDashboard />} />
  <Route path='posts' element={<AwarenessFeed />} />
  <Route path='notifications' element={<NgoNotifications />} />
  <Route path='campaigns' element={<NgoCampaigns />} />
</Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
