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
        </Route>
        <Route path="/ngo" element={<NgoLayout />}>
  <Route index element={<NgoDashboard />} />
</Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
